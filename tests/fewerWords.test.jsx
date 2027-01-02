import React, { act } from 'react';
import fs from 'node:fs';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { AppContent } from '../src/App.jsx';
import { ThemeProvider } from '../src/context/ThemeContext';
import { ModalProvider } from '../src/context/ModalContext';
import { awardsData, certificatesData, featuredProjectIds, projectDetails, timelineData } from '../src/data/projectData';
import { portfolioCommand } from '../src/data/portfolioFacts';

// Card #502, part 4: every fact is told once. Counts and wordings come from the approved plan.
describe('Fewer words', () => {
  let host, root, oldMedia, oldWidth, oldShow, oldClose;
  // The lazy parts are loaded once up front, so a busy PC cannot run a test out of time.
  beforeAll(() => Promise.all([import('../src/pages/ClassicPortfolio'), import('../src/components/desktop/RetroExtraApps')]), 60000);
  beforeEach(() => {
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
    vi.stubGlobal('CSS', { escape: value => value });
    vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} });
    vi.stubGlobal('IntersectionObserver', class { observe() {} unobserve() {} disconnect() {} });
    Element.prototype.scrollIntoView = vi.fn(); window.scrollTo = vi.fn();
    oldMedia = window.matchMedia; oldWidth = window.innerWidth;
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 375 });
    window.matchMedia = query => ({ matches: false, media: query, addEventListener() {}, removeEventListener() {} });
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
    oldShow = HTMLDialogElement.prototype.showModal; oldClose = HTMLDialogElement.prototype.close;
    HTMLDialogElement.prototype.showModal = function () { this.open = true; };
    HTMLDialogElement.prototype.close = function () { this.open = false; };
    sessionStorage.setItem('kurt-os-boot-seen', 'true');
    host = document.createElement('div'); document.body.append(host); root = createRoot(host);
  });
  afterEach(async () => {
    await act(async () => root.unmount()); host.remove();
    window.matchMedia = oldMedia; Object.defineProperty(window, 'innerWidth', { configurable: true, value: oldWidth });
    HTMLDialogElement.prototype.showModal = oldShow; HTMLDialogElement.prototype.close = oldClose;
    delete document.documentElement.dataset.mode;
    vi.restoreAllMocks(); vi.unstubAllGlobals(); sessionStorage.clear(); localStorage.clear();
  });
  const mount = async (path, professional = false) => {
    if (professional) sessionStorage.setItem('kurt-os-classic', 'true');
    await act(async () => root.render(<MemoryRouter initialEntries={[path]}><ThemeProvider><ModalProvider><AppContent /></ModalProvider></ThemeProvider></MemoryRouter>));
    for (let i = 0; i < 5; i += 1) await act(async () => { await new Promise(resolve => setTimeout(resolve, 0)); });
  };
  const button = (name, scope = host) => [...scope.querySelectorAll('button')].find(item => (item.getAttribute('aria-label') || item.textContent.trim()) === name);
  const click = async element => act(async () => element.click());
  const count = (text, part) => text.split(part).length - 1;

  it('6: the Professional Projects page is seven short rows, and the story is only in View project', async () => {
    await mount('/projects', true);
    const rows = [...host.querySelectorAll('.studio-project-detail')];
    expect(rows.map(row => row.id)).toEqual(['verve', 'pmpc-pis', 'pmpc-workforce', 'pmpc-gen-mdse', 'better-san-jose', 'gym', 'hris']);
    for (const [index, row] of rows.entries()) {
      const project = projectDetails[featuredProjectIds[index]];
      expect(row.firstElementChild.tagName, row.id).toBe('FIGURE');
      expect(row.querySelector('h2').textContent).toBe(project.title);
      expect(row.textContent).toContain(project.cardSummary);
      for (const text of [...Object.values(project.caseStudy), ...project.highlights]) expect(row.textContent).not.toContain(text);
      expect(row.querySelectorAll('h3, h4, ul')).toHaveLength(0);
    }
    expect(host.querySelector('#hris').textContent).toContain('Live demo and source are not public');
    expect(host.querySelector('#verve').textContent).toContain('Frontend and UI/UX Developer · Live site');
    expect(host.querySelector('#verve').textContent).not.toContain('Live Product');
    expect(host.querySelector('#gym').textContent).toContain('Thesis Project');
  });

  it('597: the picture frame names the real address, or none', async () => {
    await mount('/projects', true);
    const addresses = { verve: 'verveme.com', pmpcPis: 'peoplesmpcoop.com', gym: 'gym-management-systemv2.vercel.app' };
    for (const key of featuredProjectIds) {
      await click(button('View project: ' + projectDetails[key].title));
      expect(host.querySelector('.browser-chrome-label')?.textContent, key).toBe(addresses[key]);
      await click(button('Close project modal'));
    }
  });

  it('597: Résumé is spelled one way on the Professional home', async () => {
    await mount('/', true);
    expect(host.querySelector('.studio-profile-resume').textContent).toBe('Résumé');
    expect(host.innerHTML).not.toMatch(/\bResume\b/);
    await act(async () => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true })));
    await click(host.querySelector('#command-action-resume'));
    expect(host.querySelector('#resumeModal .modal-title').textContent).toBe('Kurt Fariñas · Résumé');
    expect(host.innerHTML).not.toMatch(/\bResume\b/);
  });

  it('597: each project card on the home page says the role and one sentence', async () => {
    await mount('/', true);
    const cards = [...host.querySelectorAll('.studio-project')].map(card => [...card.querySelectorAll('.studio-project-role, .studio-project-summary')].map(item => item.textContent));
    expect(cards).toEqual([
      ['Frontend and UI/UX Developer', 'The front page, feed, chats and profiles of a live social network, checked on phone sizes.'],
      ['Maintenance & Improvements', "Safer corrections, petty cash that no longer gets stuck, and reports straight from a cooperative's accounting system."],
      ['Maintenance & Improvements', "Attendance, leave, overtime and payroll for a cooperative's staff."],
      ['Maintenance & Development', "Shared stock counting, a faster till that also sells offline, and closing totals that add up, for a cooperative's store."],
      ['Frontend Co-Developer', 'A live city guide in English and Filipino for San Jose City, Nueva Ecija, co-built with Denver Ballesteros.'],
      ['Solo Full-Stack Developer', 'My thesis: a gym system for admins, trainers and members.'],
      ['Frontend Ownership', 'DepEd leave forms, moved from paper to the web.']
    ]);
    // The link's short name replaces its content for screen readers, so the role and the sentence are its description.
    const first = host.querySelector('.studio-project');
    expect(first.getAttribute('aria-label')).toBe('Read about Verve');
    expect(first.getAttribute('aria-describedby').split(' ').map(id => document.getElementById(id).textContent)).toEqual(cards[0]);
  });

  it('597: Contact me sits beside Résumé on the Professional home and opens the form', async () => {
    await mount('/', true);
    const actions = host.querySelector('.studio-hero .studio-profile-actions');
    expect([...actions.children].map(item => item.textContent)).toEqual(['Résumé', 'Contact me']);
    await click(actions.querySelector('button'));
    expect(host.querySelector('.studio-contact-dialog').open).toBe(true);
  });

  it('597: the Creative About window gets no second way to Contact', async () => {
    await mount('/#about');
    expect(host.querySelector('.studio-hero .studio-profile-resume')).toBeTruthy();
    expect(button('Contact me', host.querySelector('.studio-hero'))).toBeUndefined();
  });

  it('597: both email icons say Copy email, and both résumé buttons open the PDF in a new tab', async () => {
    await mount('/', true);
    const hero = host.querySelector('.studio-hero'), footer = host.querySelector('footer');
    expect(button('Copy email', hero).textContent).toBe('Copy email');
    expect(button('Copy email', footer)).toBeTruthy();
    for (const scope of [hero, footer]) {
      const resume = scope.querySelector('a[href="/resume.pdf"]');
      expect([resume.target, resume.rel]).toEqual(['_blank', 'noopener noreferrer']);
    }
    expect(footer.querySelector('a[href="/resume.pdf"]').getAttribute('aria-label')).toBe('Résumé PDF');
  });

  it('597: on tiny phones only "Creative" shows, under the same name', async () => {
    await mount('/', true);
    const way = host.querySelector('.studio-nav-inner .studio-back-to-os');
    expect(way.getAttribute('aria-label')).toBe('Switch to Creative');
    expect(way.querySelector('.studio-back-long').textContent).toBe('Switch to ');
    expect(way.textContent).toBe('Switch to Creative');
  });

  const search = async words => {
    await act(async () => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true })));
    const input = host.querySelector('[role="dialog"] input');
    await act(async () => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, words);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    return input;
  };

  it.each([['a phone', 375, false, 'My retro desk: Kurt-OS, games and life after hours.'], ['a computer', 1440, true, 'My 3D retro desk: Kurt-OS, games and life after hours.']])('597: the first visit on %s promises the desk it will show', async (device, width, fine, words) => {
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: width });
    window.matchMedia = query => ({ matches: fine && /pointer: fine|min-width/.test(query), media: query, addEventListener() {}, removeEventListener() {} });
    sessionStorage.removeItem('kurt-os-boot-seen');
    await mount('/');
    const creative = [...host.querySelectorAll('.retro-boot-choice')].find(item => item.textContent.startsWith('Creative'));
    expect(creative.querySelector('span').textContent).toBe(words);
  });

  it.each([['a phone', 375, false, 'My retro desk: Kurt-OS'], ['a computer', 1440, true, 'My 3D retro desk: Kurt-OS']])('597: search on %s promises the same desk', async (device, width, fine, words) => {
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: width });
    window.matchMedia = query => ({ matches: fine && /pointer: fine|min-width/.test(query), media: query, addEventListener() {}, removeEventListener() {} });
    await mount('/', true);
    const input = await search('creative');
    expect(input.placeholder).toBe('Type a command or search (e.g. projects, résumé, theme)...');
    expect(host.textContent).toContain(words);
  });

  it('597: the Creative Résumé window uses plain words', async () => {
    await mount('/#resume');
    const app = id => host.querySelector(`[data-app-scroll="${id}"]`);
    expect([...app('resume').querySelectorAll('.desktop-action-row > *')].map(item => item.textContent)).toEqual(['Read résumé here', 'Open PDF in new tab', 'Download PDF']);
    await click(button('Read résumé here'));
    expect(host.querySelector('#resumeModal')).toBeTruthy();
    expect(button('Close résumé modal')).toBeTruthy();
  });

  it('597: the Contact window says where the message goes, not which service carries it', async () => {
    await mount('/#contact');
    const form = host.querySelector('.retro-mail-form').textContent;
    expect(form).toContain('Your message will be sent directly to Kurt’s inbox.');
    expect(form).not.toContain('Web3Forms');
  });

  it('597: search still finds ThinkQuest under Recognition', async () => {
    await mount('/', true);
    await search('thinkquest');
    expect(host.textContent).not.toContain('Open Stack');
    expect(host.textContent).toContain('ThinkQuest Champion, Alumni President, Introduction to Cybersecurity, Java Fundamentals, STI College San Jose');
  });

  it('6: each of the seven dialogs holds the whole story under real headings', async () => {
    await mount('/projects', true);
    for (const key of featuredProjectIds) {
      const project = projectDetails[key];
      await click(button('View project: ' + project.title));
      const dialog = host.querySelector('#projectModal');
      const texts = [...dialog.querySelectorAll('.case-study-item p')].map(item => item.textContent);
      const { problem, decision, implementation, tradeoffs, result } = project.caseStudy;
      expect(texts, key).toEqual([problem, decision, implementation, tradeoffs, result]);
      expect([...dialog.querySelectorAll('.modal-list li')].map(item => item.textContent)).toEqual(project.highlights);
      expect([...dialog.querySelectorAll('.stack-row span')].map(item => item.textContent)).toEqual(project.stack);
      const linked = project.demoUrl || project.codeUrl || project.websiteUrl;
      expect([...dialog.querySelectorAll('h4')].map(item => item.textContent)).toEqual(['Engineering Case Study', 'Contributions', 'Technologies', ...(linked ? ['Project Links & Resources'] : [])]);
      expect([...dialog.querySelectorAll('h5')].map(item => item.textContent)).toEqual(['Problem', 'Decision', 'Implementation', 'Trade-offs', 'Result']);
      await click(button('Close project modal'));
    }
  });

  it('7 and 10: Career has five entries, two of them one line, and the thesis under the college', async () => {
    expect(timelineData).toHaveLength(5);
    await mount('/', true);
    const items = [...host.querySelectorAll('.studio-timeline-item')];
    expect(items).toHaveLength(5);
    const entry = title => items.find(item => item.querySelector('h3').textContent === title);
    for (const title of ['Frontend and UI/UX Developer | Verve', 'Frontend Co-Developer | Better San Jose (BetterLGU)']) {
      expect(entry(title).querySelectorAll('.studio-timeline-copy > p'), title).toHaveLength(0);
      expect(entry(title).querySelector('.studio-proof')).toBeTruthy();
    }
    expect(entry('BS Computer Science | STI College San Jose').textContent).toContain('Thesis: gym system, defended Nov 2025');
    const ojt = entry('Software Developer Intern (OJT) | DepEd San Jose').textContent;
    expect(count(ojt, '98/100')).toBe(1);
    expect(ojt).toContain('98/100 OJT rating');
    expect(ojt).toContain('342 hours');
    expect(host.textContent).not.toContain('Thesis Defense (Defended)');
  });

  it('7: the two facts only the gym entry held are in the gym story, on one line', () => {
    const line = projectDetails.gym.highlights.filter(item => /low-stock POS alerts/.test(item));
    expect(line).toHaveLength(1);
    expect(line[0]).toContain('my thesis groupmates tested it');
  });

  it('7: the Terminal prints the badge and no empty line', () => {
    const { lines } = portfolioCommand('experience');
    expect(lines.every(line => typeof line === 'string' && line.trim())).toBe(true);
    // Five titles, three sentences, five badges.
    expect(lines).toHaveLength(13);
    expect(lines).toContain('98/100 OJT RATING');
    expect(lines).toContain('FEB – MAR 2026 | Software Developer Intern (OJT) | DepEd San Jose');
  });

  it('10: the sentence for Verve does not start with the role again', () => {
    expect(projectDetails.verve.cardSummary).not.toMatch(/frontend and ui\/ux/i);
    for (const fact of ['live social network', 'front page', 'feed', 'chats', 'profiles']) expect(projectDetails.verve.cardSummary).toContain(fact);
  });

  it('598: a link to About on the Professional side lands on the profile', async () => {
    const landed = [];
    HTMLElement.prototype.scrollIntoView = vi.fn(function () { landed.push(this.id); });
    await mount('/#about', true);
    expect(landed).toContain('hero');
  });

  it.each([['Professional', '/', true], ['Creative', '/#about', false]])('598: no intro block under the headline on the %s side', async (side, path, professional) => {
    await mount(path, professional);
    expect(host.querySelector('.studio-hero-name')).toBeTruthy();
    expect(host.textContent).not.toMatch(/Now building member|Previously, I built all the screens|I plan, decide and check the work/);
  });

  it('9: three awards and seven certificates, four with a Verify link', async () => {
    expect(awardsData.map(item => item.id)).toEqual(['alumni-president', 'cisco-cyber', 'java-oracle']);
    expect(certificatesData).toHaveLength(7);
    await mount('/', true);
    expect(host.querySelectorAll('.studio-award')).toHaveLength(3);
    expect(host.querySelectorAll('.studio-cert')).toHaveLength(7);
    expect(host.querySelectorAll('.studio-cert-verify')).toHaveLength(4);
    const gallery = host.querySelector('.studio-cert-grid').textContent;
    expect(gallery).toContain('DepEd SIPP OJT Certificate of Completion');
    expect(gallery).toContain('All four courses');
    expect(gallery).not.toContain('Building and shipping software with AI');
    for (const file of ['public/images/certificates/ai-dev-ph-fundamentals.png', 'public/optimized/images/certificates/ai-dev-ph-fundamentals.png.webp']) expect(fs.existsSync(file), file).toBe(false);
  });

  it('11: Credits says only what Kurt-OS is built with, and where the place names come from', async () => {
    await mount('/#credits');
    const credits = host.querySelector('[data-app-scroll="credits"]');
    expect(credits.querySelectorAll('p')).toHaveLength(1);
    for (const tool of ['React', 'Vite', 'Three.js', 'React Three Fiber', 'Drei']) expect(credits.querySelector('p').textContent).toContain(tool);
    expect(credits.querySelector('p').textContent).toContain('Place names from GeoNames, CC BY 4.0.');
    expect(credits.textContent).not.toMatch(/Cooperative|STI|PMPC|Champion|fictional|résumé/i);
    expect(credits.querySelectorAll('a, li')).toHaveLength(0);
  });

  it('12: the old My Computer link opens Achievements, without drives', async () => {
    await mount('/#my-computer');
    expect(host.querySelector('#desktop-window-title-my-computer').textContent.trim()).toBe('Achievements');
    const app = host.querySelector('[data-app-scroll="my-computer"]');
    expect(app.textContent).toContain('0 of 7 unlocked');
    expect(app.textContent).toContain('Saved only for this browser session.');
    expect(app.querySelectorAll('.retro-achievement-list li')).toHaveLength(7);
    expect(app.querySelectorAll('button')).toHaveLength(0);
    expect(app.textContent).not.toMatch(/drive/i);
    expect(host.textContent).not.toContain('My Computer');
    await click(button('Open application list'));
    const start = host.querySelector('nav[aria-label="Start menu"]');
    const labels = [...start.querySelectorAll('.desktop-icon-label, .retro-start-items > p')].map(item => item.textContent);
    expect(labels[labels.indexOf('Terminal') - 1]).toBe('Achievements');
    expect(labels.indexOf('Achievements')).toBeGreaterThan(labels.indexOf('Extras'));
    expect(labels[1]).toBe('Professional');
  });

  it.each([['resume', 'Résumé'], ['contact', 'Contact']])('13: the %s window has its own heading, not the name and role', async (id, title) => {
    await mount('/#' + id);
    const app = host.querySelector(`[data-app-scroll="${id}"]`);
    expect([...app.querySelectorAll('h1')].map(item => item.textContent)).toEqual([title]);
    expect(app.textContent).not.toContain('Junior Full-Stack Developer');
    expect(app.querySelector('img')).toBeNull();
    if (id === 'contact') expect(app.textContent).toContain('To: Kurt Fariñas');
  });

  it('14: the Professional side has one way to Creative and the name once in the footer', async () => {
    await mount('/', true);
    const ways = scope => [...scope.querySelectorAll('a, button')].filter(item => /creative/i.test(item.textContent)).map(item => item.textContent);
    expect(ways(host)).toEqual(['Switch to Creative']);
    await click(button('Toggle navigation'));
    expect(ways(host.querySelector('#mobileMenu'))).toEqual(['Switch to Creative']);
    const footer = host.querySelector('footer');
    expect(count(footer.textContent, 'Kurt Fariñas')).toBe(1);
    expect(footer.querySelector('a[aria-label="Kurt Fariñas Home"]').textContent).toBe('kf.');
  });
});
