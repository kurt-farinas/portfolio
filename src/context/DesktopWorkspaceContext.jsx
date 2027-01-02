import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ModalContext } from './ModalContext';
import { featuredProjectIds } from '../data/projectData';

export const DESKTOP_APPS = [
  { id: 'classic', label: 'Professional', glyph: 'K', description: 'Projects, experience and résumé on plain pages' },
  { id: 'about', label: 'About', glyph: 'K', description: 'Profile and background' },
  { id: 'projects', label: 'Projects', glyph: '▧', description: `${featuredProjectIds.length} projects and case studies` },
  { id: 'experience', label: 'Experience', glyph: '◷', description: 'Career and education' },
  { id: 'stack', label: 'Stack', glyph: '⌘', description: 'Selected technologies' },
  { id: 'recognition', label: 'Recognition', glyph: '✳', description: 'Honors and certifications' },
  { id: 'after-hours', label: 'After Hours', glyph: '▣', description: 'Personal photo collection' },
  { id: 'gear', label: 'Gear & Collections', glyph: '◈', description: 'Desk gear and fragrances' },
  { id: 'resume', label: 'Résumé', glyph: '▤', description: 'Preview and download résumé' },
  { id: 'contact', label: 'Contact', glyph: '↗', description: 'Message composer and profile links' },
  { id: 'kurtordle', label: 'KurtOrdle', glyph: 'W', description: 'Five-letter portfolio mini-game' },
  { id: 'bugsweeper', label: 'Bugsweeper', glyph: 'S', description: 'Find the bugs without stepping on one' },
  { id: 'bughunter', label: 'BugHunter 3D', glyph: 'B', description: 'Fictional raycaster mini-game' },
  { id: 'my-computer', label: 'Achievements', glyph: '★', description: 'What you have found in Kurt-OS so far' },
  { id: 'terminal', label: 'Terminal', glyph: '>', description: 'Simulated portfolio commands' },
  { id: 'credits', label: 'Credits', glyph: 'i', description: 'What Kurt-OS is built with' }
];

// Games always open full-window so they are playable straight away.
const GAME_APPS = ['kurtordle', 'bugsweeper', 'bughunter'];
// Long reading apps open maximized on the desktop; Restore keeps each rectangle.
const READING_APPS = ['projects', 'experience', 'resume'];
// Short apps open as windows sized to their content (percent of the window area).
const APP_RECTS = {
  about: { x: 2, y: 3, width: 84, height: 92 },
  recognition: { x: 9, y: 6, width: 84, height: 88 },
  stack: { x: 15, y: 14, width: 78, height: 64 },
  contact: { x: 20, y: 2, width: 78, height: 94 },
  credits: { x: 28, y: 22, width: 48, height: 36 }
};

// Matches the <title> in index.html.
const PROFESSIONAL_HOME = '/professional';
const CLASSIC_PATHS = ['/classic', PROFESSIONAL_HOME];
const BASE_TITLE = 'Kurt Fariñas | Junior Full-Stack Developer';

const ROUTE_TO_APP = {
  '/projects': 'projects',
  '/after-hours': 'after-hours',
  '/gear': 'gear',
  '/downtime': 'gear',
  '/outside-the-ide': 'gear'
};

// Every history entry carries its side (`kfSide`), so Back and Forward return to the side a page was on. An entry
// without one (a fresh visit, a typed address) gets the side the visitor is on; the personal pages exist only on Creative.
function isProfessional({ pathname, state }, current) {
  if (CLASSIC_PATHS.includes(pathname)) return true;
  if (ROUTE_TO_APP[pathname] && pathname !== '/projects') return false;
  return state?.kfSide ? state.kfSide === 'professional' : current;
}

function appFromLocation(pathname, hash) {
  if (ROUTE_TO_APP[pathname]) return ROUTE_TO_APP[pathname];
  const anchor = (hash || '').replace(/^#/, '').split('&')[0];
  if (['my-computer', 'kurtordle', 'bugsweeper', 'bughunter', 'terminal', 'credits'].includes(anchor)) return anchor;
  if (anchor === 'timeline') return 'experience';
  if (anchor === 'skills') return 'stack';
  if (anchor === 'awards') return 'recognition';
  if (anchor === 'resume') return 'resume';
  if (anchor === 'contact') return 'contact';
  if (anchor === 'after-hours') return 'after-hours';
  if (anchor === 'gear') return 'gear';
  if (anchor === 'projects' || anchor.startsWith('pmpc-') || anchor === 'hris' || anchor === 'gym' || anchor === 'verve' || anchor === 'better-san-jose') return 'projects';
  // Only a bare "/" or #about means About; any other in-page anchor leaves the active window alone.
  return anchor === '' || anchor === 'about' ? 'about' : null;
}

function pathForApp(appId, currentPath) {
  const paths = {
    about: '/#about',
    'my-computer': '/#my-computer',
    projects: '/projects',
    experience: '/#timeline',
    stack: '/#skills',
    recognition: '/#awards',
    'after-hours': '/after-hours',
    gear: '/gear',
    resume: '/#resume',
    contact: '/#contact',
    kurtordle: '/#kurtordle',
    bugsweeper: '/#bugsweeper',
    bughunter: '/#bughunter',
    terminal: '/#terminal',
    credits: '/#credits'
  };
  const hash = window.location.hash;
  if (appId === 'projects' && currentPath === '/projects' && hash.startsWith('#')) return '/projects' + hash;
  return paths[appId] || '/';
}

function isLargeFine() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.innerWidth >= 1100 && window.matchMedia('(pointer: fine)').matches;
}

function canUseWebGL() {
  if (!isLargeFine()) return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) || canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true });
    if (!gl) return false;
    const lose = gl.getExtension('WEBGL_lose_context');
    if (lose) lose.loseContext();
    return true;
  } catch {
    return false;
  }
}

export const DesktopWorkspaceContext = createContext(null);

const initialWindow = {
  appId: 'about',
  rect: APP_RECTS.about,
  minimized: false,
  maximized: false
};

export function DesktopWorkspaceProvider({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const goTo = useContext(ModalContext)?.goTo ?? navigate;
  // Classic mode is the Professional side: it swaps the OS for the plain portfolio pages. It follows the address, so Back can change it.
  const lastSide = useRef(null);
  if (lastSide.current === null) {
    try { lastSide.current = sessionStorage.getItem('kurt-os-classic') === 'true'; } catch { lastSide.current = false; }
  }
  const classicMode = isProfessional(location, lastSide.current);
  const [canUse3D, setCanUse3D] = useState(() => canUseWebGL());
  // Large screens without usable WebGL (or after a 3D crash) show the room as a still picture with clickable objects.
  const [roomPicture, setRoomPicture] = useState(() => isLargeFine() && !canUseWebGL());
  // The room's desktop starts empty; phones start on About. A link to an app opens only that app.
  const [windows, setWindows] = useState(() => canUse3D || roomPicture ? [] : [initialWindow]);
  const [activeAppId, setActiveAppId] = useState(() => canUse3D || roomPicture ? null : 'about');
  // A visitor whose room stays slow can switch to the picture for this visit.
  const preferPicture = useRef(false);
  const [view, setView] = useState(() => (canUse3D || roomPicture) && (classicMode || (location.pathname === '/' && !location.hash)) ? 'desk' : 'workspace');
  const [sceneFailed, setSceneFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const scrollPositions = useRef(new Map());
  const appStates = useRef(new Map());
  const enterClassic = useCallback(options => goTo(PROFESSIONAL_HOME, { ...options, state: { kfSide: 'professional' } }), [goTo]);
  const exitClassic = useCallback(() => {
    // Creative on the home URL means the room.
    if (canUse3D || roomPicture) setView('desk');
    goTo('/', { state: { kfSide: 'creative' } });
  }, [goTo, canUse3D, roomPicture]);
  useEffect(() => {
    if (classicMode) document.documentElement.dataset.mode = 'classic';
    else delete document.documentElement.dataset.mode;
    lastSide.current = classicMode;
    // The session flag mirrors the mode, so an address opened again in this tab keeps its side.
    try {
      if (classicMode) {
        sessionStorage.setItem('kurt-os-classic', 'true');
        sessionStorage.setItem('kurt-os-boot-seen', 'true'); // The boot screen asks for a side; this visitor has one.
      } else sessionStorage.removeItem('kurt-os-classic');
    } catch { /* Session storage is optional. */ }
  }, [classicMode]);
  useEffect(() => {
    const kfSide = classicMode ? 'professional' : 'creative';
    const pathname = classicMode && ['/', ...CLASSIC_PATHS].includes(location.pathname) ? PROFESSIONAL_HOME : location.pathname;
    if (pathname === location.pathname && location.state?.kfSide === kfSide) return;
    navigate({ pathname, search: location.search, hash: location.hash }, { replace: true, state: { ...location.state, kfSide } });
  }, [classicMode, location, navigate]);

  useEffect(() => {
    const appId = classicMode ? ROUTE_TO_APP[location.pathname] : activeAppId;
    const app = appId !== 'about' && DESKTOP_APPS.find(item => item.id === appId);
    document.title = app ? app.label + ' | Kurt Fariñas' : BASE_TITLE;
  }, [classicMode, location.pathname, activeAppId]);

  const openApplication = useCallback((appId, options = {}) => {
    if (appId === 'classic') { enterClassic(); return; }
    if (!DESKTOP_APPS.some(app => app.id === appId)) return;
    if (classicMode) {
      // The same sections, on the Professional pages; the Creative windows stay as they were left.
      const path = pathForApp(appId, location.pathname).replace(/^\/(?=#|$)/, PROFESSIONAL_HOME);
      if (path !== location.pathname + location.hash) goTo(path);
      return;
    }
    const maximize = GAME_APPS.includes(appId) || (READING_APPS.includes(appId) && canUse3D);
    // Reopening from the room or monitor maximizes again; the expanded desktop keeps a restored window as the visitor left it.
    const remaximize = maximize && (GAME_APPS.includes(appId) || view === 'desk' || view === 'screen');
    setWindows(current => {
      const found = current.find(windowItem => windowItem.appId === appId);
      if (found) return current.map(windowItem => windowItem.appId === appId ? { ...windowItem, minimized: false, maximized: remaximize || windowItem.maximized } : windowItem);
      const offset = current.length % 6;
      const windowItem = {
        appId,
        rect: APP_RECTS[appId] || { x: Math.min(8 + offset * 2, 18), y: Math.min(4 + offset * 2, 12), width: 78, height: 86 },
        minimized: false,
        maximized: maximize
      };
      return [...current, windowItem];
    });
    setActiveAppId(appId);
    setView(current => current === 'desk' ? 'screen' : current);
    if (options.writeHistory !== false) {
      const nextPath = options.path || pathForApp(appId, location.pathname);
      if (nextPath !== location.pathname + location.hash) goTo(nextPath, { state: { desktopApp: appId } });
    }
  }, [location.pathname, location.hash, goTo, enterClassic, classicMode, canUse3D, view]);

  // The home URL keeps the windows as they are on a first visit and when coming from Professional.
  const keepHome = useRef(true);
  useEffect(() => {
    const keep = keepHome.current;
    keepHome.current = classicMode;
    if (classicMode || (keep && location.pathname === '/' && !location.hash)) return;
    const nextApp = appFromLocation(location.pathname, location.hash);
    if (!nextApp) return;
    // Back to the home URL on a large screen shows the empty desktop; the apps stay in the taskbar.
    if (location.pathname === '/' && !location.hash && (canUse3D || roomPicture)) {
      setWindows(current => current.map(item => ({ ...item, minimized: true })));
      setActiveAppId(null);
      return;
    }
    setWindows(current => {
      const found = current.find(item => item.appId === nextApp);
      if (found) return current.map(item => item.appId === nextApp ? { ...item, minimized: false } : item);
      return [...current, { appId: nextApp, rect: APP_RECTS[nextApp] || { x: 10, y: 6, width: 78, height: 86 }, minimized: false, maximized: GAME_APPS.includes(nextApp) || (READING_APPS.includes(nextApp) && canUse3D) }];
    });
    setActiveAppId(nextApp);
    if (view === 'desk') setView('screen');
  }, [location.pathname, location.hash, classicMode]);

  const openWindowApps = windows.map(item => item.appId).join('|');
  useEffect(() => {
    const anchor = location.hash.replace(/^#/, '');
    // About is an app entry, not a biography anchor. Its scroller starts at zero
    // and restores its saved position without re-scrolling on window changes.
    if (!anchor || anchor === 'about') return undefined;
    const appId = appFromLocation(location.pathname, location.hash);
    if (!['about', 'projects', 'experience', 'stack', 'recognition'].includes(appId)) return undefined;
    let frame = 0;
    let attempts = 0;
    const focusAnchor = () => {
      const scrollRoot = document.querySelector('[data-app-scroll="' + appId + '"]');
      const byId = document.getElementById(anchor);
      const target = scrollRoot && byId && scrollRoot.contains(byId) ? byId : null;
      if (target) {
        target.scrollIntoView({ block: 'start', behavior: reducedMotion ? 'instant' : 'smooth' });
      } else if (attempts < 8) {
        attempts += 1;
        frame = window.requestAnimationFrame(focusAnchor);
      }
    };
    frame = window.requestAnimationFrame(focusAnchor);
    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.hash, activeAppId, openWindowApps, reducedMotion]);

  useEffect(() => {
    const largeQuery = window.matchMedia('(min-width: 1100px) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let wasAvailable = canUse3D, wasLarge = canUse3D || roomPicture;
    const updateDisplay = () => {
      const available = largeQuery.matches && !preferPicture.current && canUseWebGL();
      const picture = isLargeFine() && !available;
      setCanUse3D(available);
      setRoomPicture(picture);
      if (!available && !picture) setView('workspace');
      else if (!wasAvailable && !picture && ['/', ...CLASSIC_PATHS].includes(window.location.pathname) && !window.location.hash) setView('desk');
      // Phones hide the icons, so an empty desktop that shrinks to one starts on About, like any phone.
      if (wasLarge && !available && !picture) {
        setWindows(current => current.some(item => !item.minimized) ? current : [...current.filter(item => item.appId !== 'about'), initialWindow]);
        setActiveAppId(current => current || 'about');
      }
      wasAvailable = available;
      wasLarge = available || picture;
    };
    const updateMotion = () => setReducedMotion(motionQuery.matches);
    largeQuery.addEventListener('change', updateDisplay);
    motionQuery.addEventListener('change', updateMotion);
    window.addEventListener('resize', updateDisplay);
    return () => {
      largeQuery.removeEventListener('change', updateDisplay);
      motionQuery.removeEventListener('change', updateMotion);
      window.removeEventListener('resize', updateDisplay);
    };
  }, []);

  const focusMonitor = useCallback(() => setView(canUse3D ? 'screen' : roomPicture ? 'expanded' : 'workspace'), [canUse3D, roomPicture]);
  const showDesk = useCallback(() => setView((canUse3D && !sceneFailed) || roomPicture ? 'desk' : 'workspace'), [canUse3D, sceneFailed, roomPicture]);
  const expandDesktop = useCallback(() => setView('expanded'), []);
  const backToMonitor = useCallback(() => setView(canUse3D ? 'screen' : roomPicture ? 'desk' : 'workspace'), [canUse3D, roomPicture]);
  const switchToLighterRoom = useCallback(() => {
    preferPicture.current = true;
    setCanUse3D(false);
    setRoomPicture(true);
    setView('desk');
  }, []);
  const failScene = useCallback(() => {
    setSceneFailed(true);
    setCanUse3D(false);
    const picture = isLargeFine();
    setRoomPicture(picture);
    setView(picture ? 'desk' : 'workspace');
  }, []);

  const closeApplication = useCallback(appId => {
    setWindows(current => current.filter(item => item.appId !== appId));
    setActiveAppId(current => current === appId ? (windows.findLast(item => item.appId !== appId && !item.minimized)?.appId || null) : current);
  }, [windows]);
  const minimizeApplication = useCallback(appId => {
    setWindows(current => current.map(item => item.appId === appId ? { ...item, minimized: true } : item));
    setActiveAppId(current => current === appId ? (windows.findLast(item => item.appId !== appId && !item.minimized)?.appId || null) : current);
  }, [windows]);
  const restoreApplication = useCallback(appId => openApplication(appId), [openApplication]);
  const maximizeApplication = useCallback(appId => {
    setWindows(current => current.map(item => item.appId === appId ? { ...item, maximized: !item.maximized } : item));
    setActiveAppId(appId);
  }, []);
  const updateWindowRect = useCallback((appId, rect) => {
    setWindows(current => current.map(item => item.appId === appId ? { ...item, rect: { ...item.rect, ...rect } } : item));
  }, []);
  const saveScrollPosition = useCallback((appId, scrollTop) => scrollPositions.current.set(appId, scrollTop), []);
  const getScrollPosition = useCallback(appId => scrollPositions.current.get(appId) || 0, []);
  const getAppState = useCallback((key, fallback) => appStates.current.has(key) ? appStates.current.get(key) : fallback, []);
  const setAppState = useCallback((key, state) => appStates.current.set(key, state), []);

  const value = useMemo(() => ({
    apps: DESKTOP_APPS, windows, activeAppId, view, canUse3D, roomPicture, sceneFailed, reducedMotion, classicMode, enterClassic, exitClassic,
    openApplication, closeApplication, minimizeApplication, maximizeApplication, restoreApplication,
    updateWindowRect, setActiveAppId, focusMonitor, showDesk, expandDesktop, backToMonitor, failScene, switchToLighterRoom,
    saveScrollPosition, getScrollPosition, getAppState, setAppState
  }), [windows, activeAppId, view, canUse3D, roomPicture, sceneFailed, reducedMotion, classicMode, enterClassic, exitClassic, openApplication, closeApplication, minimizeApplication, maximizeApplication, restoreApplication, updateWindowRect, focusMonitor, showDesk, expandDesktop, backToMonitor, failScene, switchToLighterRoom, saveScrollPosition, getScrollPosition, getAppState, setAppState]);

  return <DesktopWorkspaceContext.Provider value={value}>{children}</DesktopWorkspaceContext.Provider>;
}

export function useDesktopWorkspace() {
  const context = useContext(DesktopWorkspaceContext);
  if (!context) throw new Error('useDesktopWorkspace must be used within DesktopWorkspaceProvider');
  return context;
}

export function useOptionalDesktopWorkspace() {
  return useContext(DesktopWorkspaceContext);
}
