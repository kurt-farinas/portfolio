import React, { useContext, useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import useDialogFocus from '../common/useDialogFocus';
import { useModal } from '../../context/ModalContext';
import { scrollBehavior } from '../../utils/motion';
import { DesktopWorkspaceContext } from '../../context/DesktopWorkspaceContext';
import { useRetroOS } from '../../context/RetroOSContext';
import { portfolioProfile } from '../../data/portfolioFacts';

// Errors stand next to their field; the sending itself is the Creative Contact window's (RetroOSContext).
const CONTACT_FIELDS = [
  { name: 'name', label: 'Your name', error: 'Enter your name.', autoComplete: 'name', maxLength: 120 },
  { name: 'email', label: 'Your email', error: 'Enter your full email address, like name@example.com.', type: 'email', autoComplete: 'email', maxLength: 254 },
  { name: 'message', label: 'Message', error: 'Write a message.', as: 'textarea', rows: 5, maxLength: 5000 }
];

function ContactDialog({ open, onClose }) {
  const dialogRef = useDialogFocus(open);
  const formRef = useRef(null);
  const { contactDraft, setContactDraft, contactStatus, sending, sendContact } = useRetroOS();
  const [wrong, setWrong] = useState([]);
  const changedAt = useRef(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && dialog && !dialog.open) { dialog.showModal(); changedAt.current = performance.now(); }
    if (!open && dialog?.open) dialog.close();
  }, [open]);

  const update = event => setContactDraft(current => ({ ...current, [event.target.name]: event.target.value }));
  const filledIn = () => {
    const fields = formRef.current.elements;
    const names = CONTACT_FIELDS.map(field => field.name).filter(name => !fields[name].value.trim() || !fields[name].validity.valid);
    setWrong(names);
    changedAt.current = performance.now();
    fields[names[0]]?.focus();
    return !names.length;
  };
  const send = event => {
    event.preventDefault();
    if (!sending && filledIn()) sendContact(event.currentTarget);
  };
  const openGmailDraft = () => {
    if (!filledIn()) return;
    const { name, email, message } = contactDraft;
    const gmailUrl = new URL('https://mail.google.com/mail/');
    gmailUrl.search = new URLSearchParams({ view: 'cm', fs: '1', to: portfolioProfile.email, su: `Portfolio inquiry from ${name}`, body: `Name: ${name}\nEmail: ${email}\n\n${message}` });
    window.open(gmailUrl.toString(), '_blank', 'noopener,noreferrer');
    onClose();
    // The form is gone now, so a double-click's second click would press whatever is behind it.
    const swallow = click => { if (click.detail > 1) { click.preventDefault(); click.stopPropagation(); } };
    window.addEventListener('click', swallow, true);
    window.setTimeout(() => window.removeEventListener('click', swallow, true), 600);
  };
  // The form opens, grows and shrinks under the pointer, so a double-click's second click would land outside it, or on another button.
  // A mouse numbers it 2, a touch screen can number every tap 1 (so the time counts too), the keyboard 0.
  const firstClickOnly = event => { if (event.detail > 1 || (event.detail === 1 && performance.now() - changedAt.current < 600)) { event.preventDefault(); event.stopPropagation(); } };
  const status = wrong.length ? { kind: '', message: '' } : contactStatus;

  return <dialog ref={dialogRef} className="studio-contact-dialog" aria-labelledby="contact-title" onClickCapture={firstClickOnly} onCancel={event => { event.preventDefault(); onClose(); }} onClose={onClose} onClick={event => { if (event.target === dialogRef.current) onClose(); }}>
    <form ref={formRef} className="studio-contact-card" noValidate onSubmit={send}>
      <button className="modal-close" type="button" aria-label="Close contact form" onClick={onClose}><NavIcon path="m6 6 12 12M6 18 18 6" /></button>
      <p className="modal-badge">Get in touch</p>
      <h2 className="modal-title" id="contact-title">Send me a message</h2>
      <p className="studio-contact-help">Your message goes straight to my inbox.</p>
      <input className="studio-contact-honeypot" type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {CONTACT_FIELDS.map(({ name, label, error, as: Field = 'input', ...field }) => {
        const isWrong = wrong.includes(name);
        return <div key={name} className="studio-contact-field">
          <label>{label}<Field name={name} required {...field} value={contactDraft[name]} onChange={update} readOnly={sending} aria-invalid={isWrong || undefined} aria-describedby={isWrong ? `contact-${name}-error` : undefined} /></label>
          {isWrong && <p className="studio-contact-error" id={`contact-${name}-error`}>{error}</p>}
        </div>;
      })}
      <p className={'studio-contact-status' + (status.kind && ' is-' + status.kind)} role="status">{status.message}</p>
      <div className="studio-contact-actions">
        <button className="studio-action studio-contact-send" type="submit" aria-disabled={sending || undefined}>{sending ? 'Sending…' : 'Send message'}</button>
        <button className="studio-action studio-action-outline" type="button" onClick={openGmailDraft}>Open in Gmail</button>
        <a className="studio-text-action" href={'mailto:' + portfolioProfile.email}>Email me directly</a>
      </div>
    </form>
  </dialog>;
}

const sections = [
  { id: 'hero', label: 'Home', icon: 'M3 10 12 3l9 7v10h-6v-7H9v7H3Z' },
  { id: 'projects', to: '/projects', label: 'Projects', icon: 'M3 5h7l2 3h9v12H3Z' },
  { id: 'timeline', label: 'Experience', icon: 'M3 8h18v12H3ZM8 8V4h8v4M3 13h18M10 13v3h4v-3' },
  { id: 'skills', label: 'Stack', icon: 'm8 5-6 7 6 7m8-14 6 7-6 7M14 3l-4 18' },
  { id: 'awards', label: 'Recognition', icon: 'M7 3h10v7a5 5 0 0 1-10 0ZM7 5H3v3a4 4 0 0 0 4 4M17 5h4v3a4 4 0 0 1-4 4M12 15v6M8 21h8' }
];
const isHome = pathname => pathname === '/' || pathname === '/professional';
const homeSectionIds = ['hero', 'projects', 'timeline', 'skills', 'awards'];

function NavIcon({ path }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path} /></svg>;
}

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('hero');
  const { contactModalOpen, openContactModal, closeContactModal, mobileMenuOpen, openMobileMenu, closeMobileMenu, goTo } = useModal();
  const nativeDialogRef = useRef(null);
  const drawerRef = useDialogFocus(mobileMenuOpen);
  const location = useLocation();
  const exitClassic = useContext(DesktopWorkspaceContext)?.exitClassic;

  useEffect(() => {
    const handleScroll = () => {
      if (!isHome(location.pathname)) return;
      const readingLine = window.innerHeight / 3;
      let current = 'hero';
      homeSectionIds.forEach(id => {
        const section = document.getElementById(id);
        if (section?.getBoundingClientRect().top <= readingLine) current = id;
      });
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = 'awards';
      setActiveSection(current);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const dialog = nativeDialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    const desktop = window.matchMedia('(min-width: 1100px)');
    const closeOnDesktop = event => { if (event.matches) closeMobileMenu(); };
    closeOnDesktop(desktop); // Forward can open it again on a screen that is wide by now.
    desktop.addEventListener('change', closeOnDesktop);
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener('change', closeOnDesktop);
    };
  }, [mobileMenuOpen, closeMobileMenu]);

  const handleNavClick = sectionId => {
    if (!isHome(location.pathname)) { goTo(`/professional#${sectionId}`); return; }
    const scroll = () => document.getElementById(sectionId)?.scrollIntoView({ behavior: scrollBehavior() });
    // Stepping back from the menu, the browser puts the page where it was in the next frame: scroll after that.
    if (mobileMenuOpen) closeMobileMenu(() => requestAnimationFrame(() => requestAnimationFrame(scroll)));
    else scroll();
  };
  // From the menu a link replaces the menu's step; to the page already open, only the menu closes.
  const closeMenuHere = (event, to) => {
    if (!mobileMenuOpen || location.pathname + location.hash !== to) return;
    event.preventDefault();
    closeMobileMenu();
  };
  const themeControl = <button type="button" className="studio-icon-button" onClick={toggleTheme} aria-label="Toggle Theme" title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}><NavIcon path={theme === 'dark' ? 'M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4M5.6 18.4 7 17m10-10 1.4-1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z' : 'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z'} /></button>;
  const navigation = <div className="studio-nav-links">
    {sections.map(section => section.to
      ? <Link key={section.to} to={section.to} aria-current={location.pathname === section.to ? 'page' : isHome(location.pathname) && activeSection === section.id ? 'location' : undefined} replace={mobileMenuOpen} onClick={event => closeMenuHere(event, section.to)}><NavIcon path={section.icon} />{section.label}</Link>
      : <button type="button" key={section.id} onClick={() => handleNavClick(section.id)} aria-current={isHome(location.pathname) && activeSection === section.id ? 'location' : undefined}><NavIcon path={section.icon} />{section.label}</button>)}
  </div>;
  const themeRow = <div className="studio-sidebar-theme"><span>{theme === 'dark' ? 'Dark' : 'Light'} appearance</span>{themeControl}</div>;
  const actions = <div className="studio-sidebar-actions">
    <button className="studio-action" type="button" onClick={openContactModal}>Contact me</button>
  </div>;

  // On the Professional side the top of the sidebar switches to Creative; the name stays in the profile intro.
  const backToOs = exitClassic && <button type="button" className="studio-logo studio-back-to-os" aria-label="Switch to Creative" onClick={() => { exitClassic(); closeMobileMenu(); }}><span><span className="studio-back-long">Switch to </span>Creative</span></button>;

  return <>
    <nav className="studio-navbar" aria-label="Main navigation">
      <div className="studio-nav-inner">
        {backToOs || <Link to="/professional" className="studio-logo" aria-label="Kurt Fariñas Home" onClick={() => {
          if (isHome(location.pathname)) window.scrollTo({ top: 0, behavior: scrollBehavior() });
        }}>Kurt Fariñas</Link>}
        <div className="studio-mobile-actions">{themeControl}<button type="button" className="studio-icon-button studio-menu-toggle" onClick={openMobileMenu} aria-label="Toggle navigation" aria-expanded={mobileMenuOpen} aria-controls="mobileMenu"><NavIcon path="M4 6h16M4 12h16M4 18h16" /></button></div>
      </div>
      <div className="studio-nav-desktop">{actions}<p className="studio-nav-label">Portfolio</p>{navigation}<div className="studio-sidebar-utilities">{themeRow}</div></div>
    </nav>
    {mobileMenuOpen && <dialog ref={nativeDialogRef} className="studio-drawer-backdrop" aria-label="Portfolio navigation" onCancel={event => { event.preventDefault(); closeMobileMenu(); }} onClose={() => closeMobileMenu()} onClick={event => { if (event.target === event.currentTarget) closeMobileMenu(); }}>
      <div ref={drawerRef} className="studio-mobile-menu" id="mobileMenu">
        <div className="studio-drawer-header">{backToOs || <strong>Kurt Fariñas</strong>}<button className="studio-icon-button" type="button" aria-label="Close navigation" onClick={() => closeMobileMenu()}><NavIcon path="m6 6 12 12M6 18 18 6" /></button></div>
        {actions}<nav aria-label="Mobile navigation">{navigation}</nav><div className="studio-sidebar-utilities">{themeRow}</div>
      </div>
    </dialog>}
    <ContactDialog open={contactModalOpen} onClose={closeContactModal} />
  </>;
}
