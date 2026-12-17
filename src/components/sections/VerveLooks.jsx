import React from 'react';
import { Link } from 'react-router-dom';
import PortfolioImage from '../common/PortfolioImage';
import { useModal } from '../../context/ModalContext';
import { projectDetails } from '../../data/projectData';

// Exploration (card #459, 2a-redo): the Verve stack drawn three ways, one after another, under plain labels.
const sentenceCase = text => text.charAt(0) + text.slice(1).toLowerCase();

// A cropped, zoomed view of one screenshot: `focus` picks the part of the screen that matters.
function Crop({ slide, className = '', eager = false }) {
  const { zoom = 1, x = 50, y = 50 } = slide.focus || {};
  return (
    <span className={'look-crop ' + className} style={{ '--zoom': zoom, '--fx': x + '%', '--fy': y + '%' }}>
      <PortfolioImage src={slide.src} alt="" loading={eager ? 'eager' : 'lazy'} />
    </span>
  );
}

function Shell({ suffix, label, children }) {
  const id = 'verve' + suffix;
  return (
    <article className={'look look-' + (suffix ? suffix.slice(1) : 'a')} id={'stack-' + id} aria-labelledby={'stack-title-' + id} data-stack-id="verve">
      <div className="look-frame">
        <p className="look-label">{label}</p>
        <div className="look-panel">{children}</div>
      </div>
    </article>
  );
}

function Heading({ suffix, project, as: Tag = 'h4' }) {
  return (
    <Tag id={'stack-title-verve' + suffix} tabIndex={-1} className="look-title">{project.title}</Tag>
  );
}

function Role({ project }) {
  return <p className="look-role">{project.roleTag}{project.browserStatus && <> · {sentenceCase(project.browserStatus)}</>}</p>;
}

function CaseLink({ project }) {
  return <Link className="look-link" to={'/projects#' + project.id}>Read the case study →</Link>;
}

function MainButton({ project, slide, onOpen, children }) {
  return (
    <button type="button" className="look-main" aria-label={'Open case study: ' + project.title} onClick={onOpen}>{children}</button>
  );
}

function SquareButton({ slide, openLightbox, className = '', children }) {
  return (
    <button type="button" className={'look-shot ' + className} aria-label={slide.tab + ': ' + slide.note} onClick={() => openLightbox(slide.src, slide.note)}>{children}</button>
  );
}

// Look A (ref: Apple product tiles): one solid lavender panel, big name, the landing page in a clean browser frame, three readable crops.
function LookA({ project, main, shots, openProject, openLightbox }) {
  return (
    <Shell suffix="" label="Look A">
      <header className="look-a-head">
        <Heading suffix="" project={project} as="h4" />
        <Role project={project} />
      </header>
      <div className="look-a-mid">
        <div className="look-a-copy"><p>{project.stackLine}</p><CaseLink project={project} /></div>
        <MainButton project={project} slide={main} onOpen={openProject}>
          <span className="look-browser"><span className="look-browser-bar"><i /><i /><i /><b>verveme.com</b></span><Crop slide={main} className="look-crop-landing" eager /></span>
        </MainButton>
      </div>
      <ul className="look-a-row">
        {shots.map(slide => (
          <li key={slide.src}>
            <SquareButton slide={slide} openLightbox={openLightbox}><Crop slide={slide} /></SquareButton>
            <p><strong>{slide.tab}.</strong> {slide.note}</p>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

// Look B (ref: stacked index cards): the landing page in front, the other screens fanned behind it as tabs that lift as you scroll.
function LookB({ project, main, shots, openProject, openLightbox }) {
  const cards = [...shots].reverse();
  return (
    <Shell suffix="-b" label="Look B">
      <div className="look-b-copy">
        <Heading suffix="-b" project={project} />
        <Role project={project} />
        <p className="look-b-line">{project.stackLine}</p>
        <CaseLink project={project} />
      </div>
      <div className="look-b-deck">
        {cards.map((slide, index) => (
          <SquareButton key={slide.src} slide={slide} openLightbox={openLightbox} className={'look-b-card look-b-card-' + (cards.length - index)}>
            <span className="look-b-tab"><b>{slide.tab}</b> {slide.note}</span>
            <Crop slide={slide} />
          </SquareButton>
        ))}
        <MainButton project={project} slide={main} onOpen={openProject}>
          <span className="look-b-card look-b-card-front"><span className="look-b-tab"><b>{main.tab}</b> The public page, logged out</span><Crop slide={main} eager /></span>
        </MainButton>
      </div>
    </Shell>
  );
}

// Look C (ref: Stripe and Linear bento tiles): a big landing tile and three tiles with a short line and a readable crop each.
function LookC({ project, main, shots, openProject, openLightbox }) {
  return (
    <Shell suffix="-c" label="Look C">
      <div className="look-c-grid">
        <div className="look-c-tile look-c-main">
          <div className="look-c-text">
            <Heading suffix="-c" project={project} />
            <Role project={project} />
            <CaseLink project={project} />
          </div>
          <MainButton project={project} slide={main} onOpen={openProject}><Crop slide={main} className="look-crop-landing" eager /></MainButton>
        </div>
        {shots.map((slide, index) => (
          <div key={slide.src} className={'look-c-tile look-c-tile-' + (index + 1)}>
            <p className="look-c-note"><strong>{slide.tab}</strong>{slide.note}</p>
            <SquareButton slide={slide} openLightbox={openLightbox}><Crop slide={slide} /></SquareButton>
          </div>
        ))}
      </div>
    </Shell>
  );
}

export default function VerveLooks({ projectKey = 'verve' }) {
  const { openProjectModal, openLightbox } = useModal();
  const project = projectDetails[projectKey];
  const [main, ...rest] = project.slides;
  const shots = rest.filter(slide => slide.note).slice(0, 3);
  const props = { project, main, shots, openProject: () => openProjectModal(projectKey), openLightbox };
  return (
    <div className="verve-looks">
      <LookA {...props} />
      <LookB {...props} />
      <LookC {...props} />
    </div>
  );
}
