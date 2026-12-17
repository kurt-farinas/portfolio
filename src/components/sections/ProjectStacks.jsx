import React from 'react';
import { Link } from 'react-router-dom';
import PortfolioImage from '../common/PortfolioImage';
import { useModal } from '../../context/ModalContext';
import { projectDetails } from '../../data/projectData';

const sentenceCase = text => text.charAt(0) + text.slice(1).toLowerCase();
// Two letters from the title, skipping the PMPC prefix and symbols ("PMPC WorkForce / DTR" -> "WD").
export const initialsFor = title => title.split(/\s+/).filter(word => /^[A-Za-z]/.test(word) && word !== 'PMPC').slice(0, 2).map(word => word[0].toUpperCase()).join('');

function Stack({ projectKey, index, total }) {
  const { openProjectModal, openLightbox } = useModal();
  const project = projectDetails[projectKey];
  const [main, ...rest] = project.slides || [];
  const squares = rest.filter(slide => slide.note).slice(0, 3);
  const titleId = 'stack-title-' + project.id;
  return (
    <article className="project-stack" id={'stack-' + project.id} aria-labelledby={titleId} data-stack-id={project.id} style={{ '--stack-own': '--stack-' + index, '--stack-next': index < total - 1 ? '--stack-' + (index + 1) : 'none' }}>
      <div className="project-stack-frame">
        <div className="project-stack-card">
          <span className="project-stack-deck project-stack-deck-1" aria-hidden="true" />
          <span className="project-stack-deck project-stack-deck-2" aria-hidden="true" />
          <div className="project-stack-face">
          <header className="project-stack-header">
            <span className="project-stack-initials" aria-hidden="true">{initialsFor(project.title)}</span>
            <div>
              <h3 id={titleId} tabIndex={-1}>{project.title}</h3>
              <p>{project.roleTag}{project.browserStatus && <> · {sentenceCase(project.browserStatus)}</>}</p>
            </div>
          </header>
          {main && (
            <button type="button" className="project-stack-main" aria-label={'Open case study: ' + project.title} onClick={() => openProjectModal(projectKey)}>
              <PortfolioImage src={main.src} alt={main.label} loading={index === 0 ? 'eager' : 'lazy'} />
            </button>
          )}
          </div>
        </div>
        {squares.map((slide, position) => (
          <button type="button" key={slide.src} className={'project-stack-square project-stack-square-' + (position + 1)} aria-label={slide.tab + ': ' + slide.note} onClick={() => openLightbox(slide.src, slide.note)}>
            <PortfolioImage src={slide.src} alt="" loading="lazy" />
            <span>{slide.note}</span>
          </button>
        ))}
        <div className="project-stack-caption">
          <p>{project.stackLine || project.cardSummary}</p>
          <Link to={'/projects#' + project.id}>Read the case study →</Link>
        </div>
      </div>
    </article>
  );
}

export default function ProjectStacks({ projectKeys }) {
  // Each stack names a view timeline; the stack before it reads that timeline to shrink as the next one slides over.
  const names = projectKeys.map((key, index) => '--stack-' + index).join(', ');
  return (
    <div className="project-stacks" style={{ '--stack-scope': names }}>
      {projectKeys.map((key, index) => <Stack key={key} projectKey={key} index={index} total={projectKeys.length} />)}
    </div>
  );
}
