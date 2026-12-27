import React from 'react';
import PortfolioBuildNotes from '../components/desktop/PortfolioBuildNotes';
import PortfolioImage from '../components/common/PortfolioImage';
import { useModal } from '../context/ModalContext';
import { featuredProjectIds, projectDetails } from '../data/projectData';

// Release labels are stored in caps for the browser-bar badge; the card reads them as one sentence-case line.
const sentenceCase = text => text.charAt(0) + text.slice(1).toLowerCase();

function ProjectPreview({ project, eager = false, onOpen }) {
  const preview = project.slides?.[0];
  if (!preview) return null;
  // Distinct name from the "View project" button so each control stays uniquely addressable.
  return <figure className="studio-project-detail-preview">
    <button type="button" className="studio-project-preview-open" aria-label={'Open case study: ' + project.title} onClick={onOpen}>
      <PortfolioImage src={preview.src} alt={preview.label} loading={eager ? 'eager' : 'lazy'} onError={event => { event.currentTarget.style.display = 'none'; }} />
    </button>
    {project.previewCallout && <figcaption><strong>{project.previewCallout.label}</strong><span>{project.previewCallout.note}</span></figcaption>}
  </figure>;
}

export function ProjectsContent({ compact = false }) {
  const { openProjectModal } = useModal();

  return (
    <main id="projects" className={"studio-project-page desktop-projects-content" + (compact ? " compact-projects" : "")}>
      <div className="studio-container">
        <header className="studio-project-page-header">
          <h1>Projects</h1>
        </header>

        <div className="studio-project-detail-list">
          {featuredProjectIds.map((projectKey, index) => {
            const project = projectDetails[projectKey];

            return (
              <article className={"studio-project-detail" + (compact ? " is-compact" : "")} id={project.id} key={project.id}>
                <ProjectPreview project={project} eager={index === 0} onOpen={() => openProjectModal(projectKey)} />
                <header className="studio-project-detail-header">
                  {project.ticketId && <p className="studio-project-detail-kicker">{project.ticketId}</p>}
                  <h2>{project.title}</h2>
                  <p className="studio-project-detail-role">
                    {project.roleTag}
                    {project.browserStatus && <span> · {sentenceCase(project.browserStatus)}</span>}
                  </p>
                  {!compact && <p className="studio-project-detail-summary">{project.cardSummary}</p>}
                </header>

                <div className="studio-project-detail-content">
                  {compact && <dl className="project-quick-read">
                    <div><dt>Decision</dt><dd>{project.decisionSummary}</dd></div>
                    <div><dt>Result</dt><dd>{project.resultSummary}</dd></div>
                  </dl>}
                  <div className="studio-project-detail-actions">
                    <button type="button" className="studio-action" aria-label={'View project: ' + project.title} onClick={() => openProjectModal(projectKey)}>
                      View project
                    </button>
                    {project.websiteUrl && <a className="studio-text-action" href={project.websiteUrl} target="_blank" rel="noopener noreferrer">Visit website ↗</a>}
                    {project.demoUrl && <a className="studio-text-action" href={project.demoUrl} target="_blank" rel="noopener noreferrer">Live demo ↗</a>}
                    {project.codeUrl && <a className="studio-text-action" href={project.codeUrl} target="_blank" rel="noopener noreferrer">View code ↗</a>}
                  </div>
                  {project.id === 'hris' && <p className="studio-project-detail-access">Live demo and source are not public for this government workflow project.</p>}
                </div>
              </article>
            );
          })}
        </div>
        {compact && <PortfolioBuildNotes />}
      </div>
    </main>
  );
}

export default function ProjectsPage() {
  return <ProjectsContent />;
}
