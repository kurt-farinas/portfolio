import React, { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { ModalProvider, useModal } from './context/ModalContext';
import { DesktopWorkspaceProvider, useDesktopWorkspace } from './context/DesktopWorkspaceContext';
import { RetroOSProvider, useRetroOS } from './context/RetroOSContext';
import BootScreen from './components/desktop/BootScreen';

import CustomCursor from './components/common/CustomCursor';
import ProjectModal from './components/common/ProjectModal';
import ResumeModal from './components/common/ResumeModal';
import ScreenshotLightbox from './components/common/ScreenshotLightbox';
import CommandPalette from './components/common/CommandPalette';
import AskOverlay, { AskProvider } from './components/common/AskOverlay';
import ToastContainer from './components/common/ToastContainer';
import DesktopWorkspace from './components/desktop/DesktopWorkspace';
import useLean from './components/desktop/useLean';
import RoomPicture from './components/desktop/RoomPicture';
import { Analytics } from '@vercel/analytics/react';
import { portfolioProfile } from './data/portfolioFacts';

const LazyDeskScene = lazy(() => import('./components/desktop/DeskScene'));
const loadClassic = () => import('./pages/ClassicPortfolio');
const ClassicPortfolio = lazy(loadClassic);

class SceneErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error) {
    this.props.onFailure(error);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const LOADER_BLOCKS = 12;
// A Win98-style "copying files" dialog; blocks fill by stage and the next one blinks while it works.
// Small and in the corner while the room picture is behind it.
function DeskLoading({ stage, corner, onUse2D }) {
  const lit = stage === 'module' ? 4 : 9;
  return (
    <div className={'desk-loading' + (corner ? ' desk-loading-corner' : '')} data-loading-stage={stage}>
      <div className="desk-loading-dialog">
        <p className="desk-loading-title"><span className="desk-loading-mark" aria-hidden="true">KF</span>Kurt-OS Setup</p>
        <div className="desk-loading-body">
          <p role="status" aria-live="polite">{stage === 'module' ? 'Loading the 3D room…' : 'Preparing room photos and materials…'}</p>
          <div className="desk-loading-bar" aria-hidden="true">{Array.from({ length: LOADER_BLOCKS }, (_, index) => <i key={index} className={index < lit ? 'is-lit' : index === lit ? 'is-next' : undefined} />)}</div>
          <div className="desk-loading-actions">
            <button type="button" className="desktop-toolbar-button" onClick={onUse2D}>Use 2D desktop</button>
            <a className="desktop-toolbar-button" href="/resume.pdf" target="_blank" rel="noopener noreferrer">Open résumé PDF</a>
          </div>
        </div>
      </div>
    </div>
  );
}

const PICTURE_WAIT_MS = 1000;
const SWAP_MS = 250; // matches .room-picture.is-leaving in desktop.css
// This session persists between room/monitor views, and resets when the canvas remounts.
// Stages: module, assets, ready (the picture fades over the live room), live.
function RoomScene({ onUse2D, ...props }) {
  const { view, theme, reducedMotion } = props;
  const { roomReady } = useRetroOS();
  const [stage, setStage] = useState('module');
  // Starting the scene freezes the page, so the picture is painted first; a late or missing picture does not hold the room up.
  const [started, setStarted] = useState(false);
  const start = useCallback(() => setStarted(true), []);
  const startAfterPaint = useCallback(() => requestAnimationFrame(() => requestAnimationFrame(start)), [start]);
  useEffect(() => {
    const timer = setTimeout(start, view === 'desk' ? PICTURE_WAIT_MS : 0);
    return () => clearTimeout(timer);
  }, [view, start]);
  useLayoutEffect(() => {
    // Only once the picture is gone: a click made while the page was frozen arrives during the fade, and is one made before the room was ready.
    roomReady.current = stage === 'live';
    if (stage !== 'ready') return undefined;
    if (reducedMotion || view !== 'desk') { setStage('live'); return undefined; }
    const timer = setTimeout(() => setStage('live'), SWAP_MS);
    return () => clearTimeout(timer);
  }, [stage, reducedMotion, view, roomReady]);
  useEffect(() => () => { roomReady.current = false; }, [roomReady]);
  const onLoading = useCallback(() => setStage('assets'), []);
  const onReady = useCallback(() => setStage('ready'), []);
  return <>
    <Suspense fallback={null}>
      <SceneErrorBoundary onFailure={props.onSceneFailure}>
        {started && <LazyDeskScene {...props} onLoading={onLoading} onReady={onReady} />}
      </SceneErrorBoundary>
    </Suspense>
    {stage !== 'live' && view === 'desk' && <RoomPicture theme={theme} leaving={stage === 'ready'} onLoad={startAfterPaint} onError={start} />}
    {(stage === 'module' || stage === 'assets') && <DeskLoading stage={stage} corner={view === 'desk'} onUse2D={onUse2D} />}
  </>;
}

function ImmersivePortfolio() {
  const retro = useRetroOS();
  const { theme, toggleTheme } = useTheme();
  const {
    view, canUse3D, roomPicture, sceneFailed, reducedMotion, openApplication, focusMonitor, showDesk, expandDesktop, failScene, switchToLighterRoom
  } = useDesktopWorkspace();
  const { openResumeModal, toggleCommandPalette, contactModalOpen, closeContactModal, mobileMenuOpen, closeMobileMenu } = useModal();
  // Forward can return to a dialog only the Professional side draws; here it would lock the page unseen.
  useEffect(() => {
    if (contactModalOpen) closeContactModal();
    if (mobileMenuOpen) closeMobileMenu();
  }, [contactModalOpen, closeContactModal, mobileMenuOpen, closeMobileMenu]);
  const [sceneRetryKey, setSceneRetryKey] = useState(0);
  const [roomStruggling, setRoomStruggling] = useState(false);
  const onStruggling = useCallback(() => setRoomStruggling(true), []);
  // Fetch the Professional pages in the background after first paint so its button opens instantly.
  useEffect(() => { const timer = setTimeout(() => loadClassic().catch(() => {}), 3000); return () => clearTimeout(timer); }, []);
  const onSceneFailure = useCallback(() => {
    failScene();
    setSceneRetryKey(value => value + 1);
  }, [failScene]);

  const renderScene = canUse3D && !sceneFailed && (view === 'desk' || view === 'screen');
  const renderPicture = !renderScene && roomPicture && view === 'desk';
  const presentation = view === 'workspace' ? 'workspace' : 'expanded';
  // Leaned toward a thing in the 3D room; Back, Escape or an empty spot returns to the chair.
  const backByKey = useRef(false); // the Back button goes away with the focus in it: hand the focus to the name bar
  const { leaned, leanIn, sitUp } = useLean(renderScene && view === 'desk');
  useEffect(() => {
    if (!leaned) return undefined;
    // Capture runs before an open dialog closes itself, so the same Escape does not also go back.
    const back = event => { if (event.key === 'Escape' && !document.querySelector('[aria-modal="true"]')) { backByKey.current = Boolean(document.activeElement?.closest('.desk-back')); sitUp(); } };
    window.addEventListener('keydown', back, true);
    return () => window.removeEventListener('keydown', back, true);
  }, [leaned, sitUp]);

  return (
    <div className={'immersive-portfolio-shell theme-' + theme} data-view={view} onKeyDownCapture={event => {
      if (retro.bootOpen && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); event.stopPropagation(); return; }
      retro.pressKey(event);
    }}>
      <CustomCursor />
      {renderPicture && <RoomPicture theme={theme} onOpenApp={appId => openApplication(appId)} onOpenDesktop={expandDesktop} />}
      {(renderScene || renderPicture) && (
        <>
          {renderScene && <div className="desk-scene-stage" aria-label={view === 'desk' ? 'Interactive 3D desk. Click the monitor to open the desktop.' : 'Focused view of the portfolio desktop on the monitor.'}>
            <RoomScene
              key={sceneRetryKey}
              onUse2D={expandDesktop}
              view={view}
              leaned={leaned}
              onLean={value => {
                if (value) { leanIn(); return; }
                backByKey.current = Boolean(document.activeElement?.closest('.desk-back'));
                sitUp();
              }}
              theme={theme}
              reducedMotion={reducedMotion}
              onOpenDesktop={focusMonitor}
              onOpenApp={appId => openApplication(appId)}
              onOpenResume={openResumeModal}
              toggleTheme={toggleTheme}
              onBackToDesk={showDesk}
              onSceneFailure={onSceneFailure}
              onStruggling={onStruggling}
            />
          </div>}

          {view === 'desk' && (
            <main className="desk-welcome">
              {leaned ? <button type="button" className="desktop-toolbar-button desk-back" onClick={event => { backByKey.current = event.detail === 0; sitUp(); }}>Back</button> : <div className="desk-welcome-copy">
                <div><h1>{portfolioProfile.name}</h1><p>{portfolioProfile.role}</p></div>
                <div className="desk-welcome-actions">
                  {/* Keyboard route to the monitor; visible only on focus. */}
                  <button type="button" className="studio-action desk-skip-link" ref={node => { if (node && backByKey.current) { backByKey.current = false; node.focus(); } }} onClick={renderPicture ? expandDesktop : focusMonitor}>Open desktop</button>
                  <button type="button" className="studio-action" onClick={() => openApplication('classic')}>Professional view</button>
                  <button type="button" className="studio-action studio-action-outline" onClick={() => openApplication('projects')}>Projects</button>
                  <a className="desk-text-action" href="/resume.pdf" target="_blank" rel="noopener noreferrer">Résumé PDF <span aria-hidden="true">↗</span></a>
                </div>
                {roomStruggling && renderScene && <button type="button" className="desk-text-action desk-welcome-lighter" onClick={switchToLighterRoom}>Room running slowly? Use the lighter view</button>}
              </div>}
              <div className="desk-welcome-toolbar">
                <button type="button" className="desktop-toolbar-button desk-icon-button" onClick={toggleCommandPalette} aria-label="Search portfolio apps (Ctrl K)" title="Search  Ctrl K">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
                </button>
                <button type="button" className="desktop-toolbar-button desk-icon-button" onClick={toggleTheme} aria-label={'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' theme'} title={theme === 'dark' ? 'Light mode' : 'Dark mode'}>
                  {theme === 'dark'
                    ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></svg>
                    : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>}
                </button>
              </div>
              <p className="desk-scene-hint">{renderPicture ? 'Click an object to open its app' : 'Drag to look around · Click a thing to lean closer'}</p>
            </main>
          )}

        </>
      )}

      {!renderScene && !renderPicture && (
        <DesktopWorkspace
          presentation={presentation}
          theme={theme}
          toggleTheme={toggleTheme}
          openResumeModal={openResumeModal}
          onBackToDesk={showDesk}
        />
      )}

      <ProjectModal />
      <ResumeModal />
      <ScreenshotLightbox />
      <CommandPalette />
      <ToastContainer />
      <BootScreen />
      <Analytics />
    </div>
  );
}

function PortfolioView() {
  // The Ask prank is a personal extra, so it exists only on the Creative side.
  return useDesktopWorkspace().classicMode ? <Suspense fallback={null}><ClassicPortfolio /></Suspense> : <><ImmersivePortfolio /><AskOverlay /></>;
}

export function AppContent() {
  return (
    <DesktopWorkspaceProvider>
      <RetroOSProvider><AskProvider><PortfolioView /></AskProvider></RetroOSProvider>
    </DesktopWorkspaceProvider>
  );
}

export default function App() {
  return (
    // Drawn at once, not as a transition: a dialog opened and closed within one frame must not skip a history step (ModalContext.jsx).
    <BrowserRouter useTransitions={false}>
      <ThemeProvider>
        <ModalProvider>
          <AppContent />
        </ModalProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
