import React from 'react';
import { timelineData } from '../../data/projectData';
import { useDesktopWorkspace } from '../../context/DesktopWorkspaceContext';
import { sentenceCase } from '../../utils/sentenceCase';
import SectionHeading from '../common/SectionHeading';

export default function TimelineSection() {
  // The Creative Experience app shows this list too and keeps its capitals.
  const label = useDesktopWorkspace().classicMode ? sentenceCase : text => text;

  return (
    <section className="studio-section studio-experience" id="timeline">
      <div className="studio-container">
        <SectionHeading title="Career & Education" />
        <ol className="studio-timeline">
          {timelineData.map((item) => (
            <li key={item.id} className={`studio-timeline-item ${item.isFeatured ? 'is-featured' : ''}`}>
              <div className="studio-timeline-meta"><p>{label(item.date)}</p></div>
              <div className="studio-timeline-copy">
                <h3>{item.title}</h3>
                {item.desc && <p>{item.desc}</p>}
                {item.badge && <span className="studio-proof font-mono">{label(item.badge)}</span>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
