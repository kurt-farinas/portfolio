import React from 'react';
import { Link } from 'react-router-dom';
import PortfolioImage from '../common/PortfolioImage';
import SectionHeading from '../common/SectionHeading';
import { featuredProjectIds, projectDetails } from '../../data/projectData';

export default function ProjectsSection() {
  return (
    <section className="studio-section studio-projects" id="projects">
      <div className="studio-container">
        <SectionHeading title="Featured Projects" />
        <div className="studio-project-list">
          {featuredProjectIds.map(projectKey => {
            const project = projectDetails[projectKey];
            const preview = project.slides?.[0];
            const roleId = `role-${project.id}`, summaryId = `summary-${project.id}`;

            return (
              <Link
                key={project.id}
                to={`/projects#${project.id}`}
                className="studio-project"
                id={`ticket-${project.id}`}
                aria-label={`Read about ${project.title}`}
                aria-describedby={`${roleId} ${summaryId}`}
              >
                <figure className="studio-project-preview">
                  <div className="studio-project-image">
                    {preview && <PortfolioImage src={preview.src} alt={preview.label} loading="lazy" onError={event => { event.currentTarget.style.display = 'none'; }} />}
                  </div>
                </figure>
                <div className="studio-project-copy">
                  <h3 className="studio-project-title">{project.title}</h3>
                  <p className="studio-project-role" id={roleId}>{project.roleTag}</p>
                  <p className="studio-project-summary" id={summaryId}>{project.cardSummary.match(/^.+?\.(?= |$)/)[0]}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
