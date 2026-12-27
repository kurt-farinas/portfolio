import React, { lazy, Suspense, useLayoutEffect, useRef } from 'react';
import Hero from '../sections/Hero';
import AboutSection from '../sections/AboutSection';
import TimelineSection from '../sections/TimelineSection';
import SkillsSection from '../sections/SkillsSection';
import AwardsSection from '../sections/AwardsSection';
import { ProjectsContent } from '../../pages/ProjectsPage';
import { AfterHoursContent } from '../../pages/AfterHoursPage';
import { GearContent } from '../../pages/OutsideTheIdePage';
import { useDesktopWorkspace } from '../../context/DesktopWorkspaceContext';
import { useModal } from '../../context/ModalContext';
import { portfolioProfile } from '../../data/portfolioFacts';
import PortfolioContactForm from './PortfolioContactForm';
// Games, Terminal and Credits load on first open so they stay out of the initial bundle.
const loadExtras = () => import('./RetroExtraApps');
const extra = name => lazy(() => loadExtras().then(module => ({ default: module[name] })));
const BugHunterApp = extra('BugHunterApp'), BugsweeperApp = extra('BugsweeperApp'), CreditsApp = extra('CreditsApp'), KurtOrdleApp = extra('KurtOrdleApp'), TerminalApp = extra('TerminalApp');
import { ACHIEVEMENTS, useRetroOS } from '../../context/RetroOSContext';
import MobileWorkbench from './MobileWorkbench';

// The id stays 'my-computer', its first name, so old links keep working.
function AchievementsApp() {
  const { achievements } = useRetroOS();
  return <section className="retro-extra-app"><h1 className="desktop-app-heading">Achievements</h1>
    <p><strong>{achievements.length} of {ACHIEVEMENTS.length} unlocked</strong></p>
    <p>Saved only for this browser session.</p>
    <ul className="retro-achievement-list">{ACHIEVEMENTS.map(item => { const done = achievements.includes(item.id); return <li key={item.id}><span aria-hidden="true">{done ? '✓' : '○'}</span><span><strong>{item.label}</strong> ({done ? 'unlocked' : 'locked'})<br />{item.hint}</span></li>; })}</ul>
  </section>;
}

function AboutApp() {
  return (
    <div className="desktop-about-app" id="about">
      <MobileWorkbench />
      <Hero />
      <AboutSection compact />
      <dl className="retro-profile-facts">
        <div><dt>Education</dt><dd>{portfolioProfile.education}<br />{portfolioProfile.educationDates}</dd></div>
        <div><dt>Current role</dt><dd>{portfolioProfile.employer}<br />Since {portfolioProfile.roleStarted}</dd></div>
      </dl>
    </div>
  );
}

function ResumeApp() {
  const { openResumeModal } = useModal();
  return (
    <section className="desktop-document-app">
      <div className="desktop-app-intro">
        <h1 className="desktop-app-heading">Résumé</h1>
        <div className="desktop-action-row">
          <button type="button" className="studio-action" onClick={openResumeModal}>Open accessible résumé preview</button>
          <a className="studio-action studio-action-outline" href="/resume.pdf" target="_blank" rel="noopener noreferrer">Open PDF in new tab</a>
          <a className="studio-action studio-action-outline" href="/resume.pdf" download="Kurt_Farinas_Resume.pdf">Download PDF</a>
        </div>
      </div>
      <div className="desktop-resume-preview"><iframe src="/resume.pdf#toolbar=1&navpanes=0" title="Kurt Fariñas résumé PDF preview" /></div>
      <p className="desktop-resume-help">If your browser does not show the preview, open the PDF in a new tab or download it.</p>
    </section>
  );
}

function ContactApp() {
  const { copyEmail } = useModal();
  return (
    <section className="desktop-contact-app">
      <h1 className="desktop-app-heading">Contact</h1>
      <PortfolioContactForm />
      <button type="button" className="studio-action studio-action-outline desktop-copy-email" onClick={copyEmail}>Copy email address</button>
      <div className="desktop-social-links">
        <a className="studio-action studio-action-outline" href={portfolioProfile.github} target="_blank" rel="noopener noreferrer">GitHub profile ↗</a>
        <a className="studio-action studio-action-outline" href={portfolioProfile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn profile ↗</a>
      </div>
    </section>
  );
}

function AppBody({ appId }) {
  switch (appId) {
    case 'about': return <AboutApp />;
    case 'projects': return <ProjectsContent compact />;
    case 'experience': return <TimelineSection />;
    case 'stack': return <SkillsSection />;
    case 'recognition': return <AwardsSection />;
    case 'after-hours': return <AfterHoursContent />;
    case 'gear': return <GearContent />;
    case 'resume': return <ResumeApp />;
    case 'contact': return <ContactApp />;
    case 'kurtordle': return <Suspense fallback={null}><KurtOrdleApp /></Suspense>;
    case 'bugsweeper': return <Suspense fallback={null}><BugsweeperApp /></Suspense>;
    case 'bughunter': return <Suspense fallback={null}><BugHunterApp /></Suspense>;
    case 'terminal': return <Suspense fallback={null}><TerminalApp /></Suspense>;
    case 'credits': return <Suspense fallback={null}><CreditsApp /></Suspense>;
    case 'my-computer': return <AchievementsApp />;
    default: return <AboutApp />;
  }
}

export default function DesktopAppContent({ appId }) {
  const { getScrollPosition, saveScrollPosition } = useDesktopWorkspace();
  const scrollerRef = useRef(null);

  useLayoutEffect(() => {
    if (scrollerRef.current) scrollerRef.current.scrollTop = getScrollPosition(appId);
  }, [appId, getScrollPosition]);

  return (
    <div
      ref={scrollerRef}
      className="desktop-app-scroll"
      data-app-scroll={appId}
      onScroll={event => saveScrollPosition(appId, event.currentTarget.scrollTop)}
      tabIndex={0}
      aria-label={appId + ' application content'}
    >
      <AppBody appId={appId} />
    </div>
  );
}
