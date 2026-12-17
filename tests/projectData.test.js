import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import { portfolioProfile, technologyGroups } from '../src/data/portfolioFacts.js';
import { featuredProjectIds, projectDetails, timelineData, awardsData, certificatesData, gearCatalogData, snapshotsDeckData } from '../src/data/projectData.js';

describe('React Project Data Integrity', () => {
  it('contains valid definitions for HRIS and Gym Rebuild projects', () => {
    const projects = Object.keys(projectDetails);
    expect(projects).toContain('hris');
    expect(projects).toContain('gym');
  });

  it('keeps live site links off the PMPC WorkForce and General Merchandise projects', () => {
    expect(projectDetails.pmpcPis.websiteUrl).toBe('https://peoplesmpcoop.com/');
    expect(projectDetails.pmpcWorkforce).not.toHaveProperty('websiteUrl');
    expect(projectDetails.pmpcGenMdse).not.toHaveProperty('websiteUrl');
  });

  it('keeps PMPC screenshot captions factual and distinct', () => {
    expect(projectDetails.pmpcPis.previewCallout.label).toBe('PUBLIC SITE');
    expect(projectDetails.pmpcWorkforce.previewCallout.label).toBe('SIGN-IN');
    expect(projectDetails.pmpcWorkforce.previewCallout.note).toContain('empty credential fields');
    expect(projectDetails.pmpcWorkforce.slides[0].src).toBe('/images/projects/pmpc-workforce.png');
    expect(projectDetails.pmpcGenMdse.previewCallout.label).toBe('PUBLIC LANDING');
    expect(projectDetails.pmpcGenMdse.previewCallout.note).toContain('internal General Merchandise system');
    expect(projectDetails.pmpcGenMdse.slides.map(slide => slide.src)).toEqual([
      '/images/projects/pmpc-gen-mdse.jpg',
      '/images/projects/pmpc-gen-mdse-prototype.jpg'
    ]);
    expect(projectDetails.pmpcGenMdse.slides.map(slide => slide.tab)).toEqual(['Landing page', 'Local prototype']);
    expect(projectDetails.pmpcGenMdse.slides[1].label).toContain('not deployed');
  });

  it('verifies CS Form No. 6 (HRIS) metadata', () => {
    const hris = projectDetails.hris;
    expect(hris.title).toBe('CS Form No. 6 Digitalization System');
    expect(hris.roleTag).toBe('Frontend Ownership');
    expect(hris.highlights.length).toBeGreaterThanOrEqual(3);
    expect(hris.stack).toContain('React');
    expect(hris.stack).toContain('Inertia.js');
    expect(hris.slides).toHaveLength(3);
  });

  it('verifies Boiyet Gym project Laravel 12 Rebuild details', () => {
    const gym = projectDetails.gym;
    expect(gym.title).toContain("Boiyet's");
    expect(gym.roleTag).toBe('Solo Full-Stack Developer');
    expect(gym.stack).toContain('Laravel 12');
    expect(gym.stack).toContain('Inertia.js');
    expect(gym.stack).toContain('React');
    expect(gym.badge).toContain('Laravel 12 Rebuild');
    expect(gym.slides).toHaveLength(4);
    expect(gym.slides[0].src).toBe('/boiyets-landing.png');
    expect(gym.slides[1].src).toBe('/gym-admin.png');
    expect(gym.slides[2].src).toBe('/gym-trainer.png');
    expect(gym.slides[3].src).toBe('/gym-client.png');
  });

  it('verifies 6 narrative career and education timeline milestones', () => {
    expect(timelineData).toHaveLength(6);
    const titles = timelineData.map(t => t.title);
    const currentRole = timelineData.find(t => t.id === 'pmpc-role');
    expect(currentRole.title).toBe("Junior Full-Stack Developer | People's Multi-Purpose Cooperative");
    expect(currentRole.date).toBe('SEP 16, 2026 – PRESENT');
    expect(currentRole.desc).toContain('People\'s Information System, WorkForce / DTR, and General Merchandise website');
    expect(timelineData.find(t => t.title === 'BS Computer Science | STI College San Jose').date).toBe('SEP 2022 – JUL 2026');
    expect(timelineData.find(t => t.title === 'Software Developer Intern (OJT) | DepEd San Jose').desc).toContain('Denver Ballesteros developed the Laravel backend');
    expect(timelineData.find(t => t.title === 'Software Developer Intern (OJT) | DepEd San Jose').desc).toContain('98/100 OJT rating');
    expect(timelineData.find(t => t.title === 'Gym Management System | Thesis Defense (Defended)').desc).toContain('Solo-built and defended');
    expect(titles).toContain('BS Computer Science | STI College San Jose');
    expect(titles).toContain('Software Developer Intern (OJT) | DepEd San Jose');
    expect(titles).toContain('Gym Management System | Thesis Defense (Defended)');
  });

  it('verifies 5 curated honors, certifications, and leadership roles', () => {
    expect(awardsData).toHaveLength(5);
    const titles = awardsData.map(a => a.title);
    expect(titles).toContain('ThinkQuest Champion | Tagisan ng Talino');
    expect(titles).toContain('Alumni President | Batch 2026 Graduates');
    expect(titles).toContain('DepEd SIPP OJT Certificate of Completion');
    expect(titles).toContain('Introduction to Cybersecurity');
    expect(titles).toContain('Java Fundamentals | Terms 1 & 2');
  });

  it('lists seven certificates with images and https verify links only where issued', () => {
    expect(certificatesData).toHaveLength(7);
    certificatesData.forEach(c => {
      expect(c.image.startsWith('/images/certificates/')).toBe(true);
      expect(c.alt.length).toBeGreaterThan(20);
      if (c.verifyUrl) expect(c.verifyUrl.startsWith('https://')).toBe(true);
    });
    expect(certificatesData.filter(c => c.verifyUrl)).toHaveLength(5);
  });

  it('verifies gearCatalogData definitions and section mapping', () => {
    expect(gearCatalogData.length).toBe(13);
    const ids = gearCatalogData.map((i) => i.id);
    expect(ids).toContain('mchose-ace60');
    expect(ids).toContain('attack-shark-x6');
    expect(ids).toContain('koorui-24e3');
    expect(ids).toContain('salnotes-zero');
    expect(ids).toContain('fifine-k678');
    expect(ids).toContain('asus-tuf-a15');
    expect(ids).toContain('gym-kit');
    expect(ids).toContain('hawas-ice');
    expect(ids).toContain('afnan-sce');
    expect(ids).toContain('liquid-brun');
    expect(ids).toContain('jaguar-red');
    expect(ids).not.toContain('black-coffee');

    const keyboard = gearCatalogData.find((i) => i.id === 'mchose-ace60');
    expect(keyboard.specs).toContain('0.005mm RT');
    expect(keyboard.category).toBe('Keyboard');
    expect(keyboard.section).toBe('desk');
    expect(keyboard.sectionTitle).toBe('Desk Setup and Gear');
    expect(keyboard.images).toHaveLength(1);
    expect(keyboard.images[0].src).toBe('/images/outside/mchose-ace60.jpg');

    const microphone = gearCatalogData.find((i) => i.id === 'fifine-k678');
    expect(microphone.title).toBe('FIFINE K678');
    expect(microphone.images[0].src).toBe('/images/outside/fifine-k678.png');

    const laptop = gearCatalogData.find((i) => i.id === 'asus-tuf-a15');
    expect(laptop.title).toContain('ASUS TUF Gaming A15');
    expect(laptop.url).toContain('asus.com');

    const iphone = gearCatalogData.find((i) => i.id === 'iphone-11');
    expect(iphone.title).toBe('iPhone 11');
    expect(iphone.section).toBe('desk');
    expect(iphone.sectionTitle).toBe('Desk Setup and Gear');

    const gymItem = gearCatalogData.find((i) => i.id === 'gym-kit');
    expect(gymItem.sectionTitle).toBe('Snapshots');

    const hawas = gearCatalogData.find((i) => i.id === 'hawas-ice');
    expect(hawas.title).toBe('Rasasi Hawas Ice');
    expect(hawas.sectionTitle).toBe('Fragrance Collection');
    expect(hawas.url).toContain('shopee.ph');
  });

  it('verifies snapshotsDeckData for card deck shuffler', () => {
    expect(snapshotsDeckData).toHaveLength(38);
    expect(snapshotsDeckData.map((s) => s.src)).toEqual([
      '/images/outside/1.jpg',
      '/images/outside/2.jpg',
      '/images/outside/3.jpg',
      '/images/outside/4.jpg',
      '/images/outside/5.jpg',
      '/images/outside/6.jpg',
      '/images/outside/7.jpg',
      '/images/outside/8.jpg',
      '/images/outside/9.jpg',
      '/images/outside/10.jpg',
      '/images/outside/11.jpg',
      '/images/outside/12.jpg',
      ...Array.from({ length: 26 }, (_, i) => `/images/outside/${13 + i}.jpg`)
    ]);
  });
});

describe('Honest, stronger content (card #279)', () => {
  const sources = ['src/data/projectData.js', 'src/data/portfolioFacts.js'].map(file => fs.readFileSync(file, 'utf8')).join(' ');
  it.each(['30+ staff', '~3 months', 'post-defense', 'self-conducted security audit', 'unreleased work'])('retires the claim "%s"', claim => {
    expect(sources).not.toContain(claim);
  });
  it.each(['pmpcPis', 'pmpcGenMdse', 'pmpcWorkforce'])('%s has a full case study', id => {
    const study = projectDetails[id].caseStudy;
    for (const field of ['problem', 'decision', 'implementation', 'tradeoffs', 'result']) expect(study?.[field]?.trim().length, id + '.' + field).toBeGreaterThan(40);
  });
  it('keeps confirmed claims: CS Form 6 frontend ownership and the solo gym thesis', () => {
    expect(projectDetails.hris.desc).toContain('100% of frontend');
    expect(projectDetails.hris.caseStudy.problem).toContain('30 years old and above');
    expect(projectDetails.gym.desc).toContain('my thesis groupmates tested it');
    expect(projectDetails.gym.desc).toContain('found security gaps in the first version and rebuilt it');
  });
  it('has a proof line', () => {
    expect(portfolioProfile.proof).toBe("Now building member, attendance and payroll systems at People's Multi-Purpose Cooperative · OJT rated 98/100.");
  });
  it('lists only testing tools a shown project proves', () => {
    const all = Object.values(technologyGroups).flat();
    expect(all).toContain('Vitest');
    expect(all).toContain('Playwright');
    for (const gone of ['Pest', 'Python', 'FastAPI', 'SQLite']) expect(all).not.toContain(gone);
    expect(all).toContain('Supabase');
  });
  it('names BetterLGU as on the résumé, in projects and the timeline', () => {
    expect(projectDetails.betterSanJose.title).toBe('Better San Jose (BetterLGU)');
    expect(timelineData.some(item => item.title.includes('Better San Jose'))).toBe(true);
  });
  it('leads the search and link-preview text with the PMPC role', () => {
    const html = fs.readFileSync('index.html', 'utf8');
    const meta = name => html.match(new RegExp('(?:name|property)="' + name + '"\\s+content="([^"]*)"'))?.[1];
    expect(meta('description')).toContain("People's Multi-Purpose Cooperative");
    expect(meta('og:description')).toContain("People's Multi-Purpose Cooperative");
    expect(meta('twitter:description')).toContain("People's Multi-Purpose Cooperative");
    const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    expect(ld.worksFor.name).toBe("People's Multi-Purpose Cooperative");
  });
});

describe('Portfolio update (card #459)', () => {
  it('lists the seven current projects in order', () => {
    expect(featuredProjectIds).toEqual(['pmpcPis', 'verve', 'pmpcWorkforce', 'pmpcGenMdse', 'betterSanJose', 'gym', 'hris']);
    expect(Object.keys(projectDetails).sort()).toEqual([...featuredProjectIds].sort());
  });
  it('has no stale contribution window', () => {
    const text = JSON.stringify(Object.values(projectDetails).map(({ slides, ...rest }) => rest)) + JSON.stringify(timelineData);
    expect(text).not.toContain('November 16');
    expect(text).not.toContain('five-working-day');
    expect(text).not.toContain('613 members');
    expect(text).not.toContain('November 13');
    expect(text).not.toContain('OCT – NOV 2026');
  });
  it('shows ongoing work as a start date only', () => {
    for (const id of ['pmpcPis', 'pmpcWorkforce', 'pmpcGenMdse']) expect(projectDetails[id].desc).toContain('Contributions: since September 16, 2026 (ongoing).');
    expect(projectDetails.betterSanJose.desc).toContain("since October 29, 2026, and I'm still improving it");
    expect(timelineData.find(item => item.id === 'better-san-jose-role').date).toBe('OCT 2026 – PRESENT');
  });
  it('no longer calls General Merchandise audit work undeployed', () => {
    const { slides, ...gm } = projectDetails.pmpcGenMdse;
    expect(JSON.stringify(gm)).not.toMatch(/not deployed|stay local|audit safeguards remain local|implemented locally/);
    expect(projectDetails.pmpcGenMdse.browserStatus).toBe('DEPLOYED IMPROVEMENTS');
  });
});

describe('Verve entry (card #459)', () => {
  const verve = projectDetails.verve;
  it('credits the frontend and UI/UX role with a start date only', () => {
    expect(verve.title).toBe('Verve');
    expect(verve.websiteUrl).toBe('https://verveme.com');
    expect(verve.roleTag).toBe('Frontend and UI/UX Developer');
    expect(verve.desc).toContain('since November 25, 2026 (ongoing)');
    expect(verve.slides[0].src).toBe('/images/projects/verve-landing.png');
    const entry = timelineData.find(item => item.id === 'verve-role');
    expect(entry.date).toBe('NOV 2026 – PRESENT');
    expect(entry.title).toBe('Frontend and UI/UX Developer | Verve');
  });
  it('names no owner, client or person', () => {
    const text = JSON.stringify(verve) + JSON.stringify(timelineData.find(item => item.id === 'verve-role'));
    expect(text).not.toMatch(/owner|client|founder|backend|repo/i);
  });
});
