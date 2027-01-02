/* ========================================
  PROJECT MODAL  |  Screenshot Carousel & Case Study
   ======================================== */

import PortfolioImage from './PortfolioImage';
import React, { useRef } from 'react';
import { useModal } from '../../context/ModalContext';
import { projectDetails } from '../../data/projectData';
import useDialogFocus from './useDialogFocus';
import BrowserChrome from './BrowserChrome';

export default function ProjectModal() {
  const {
    selectedProjectId,
    closeProjectModal,
    activeSlideIndex,
    setActiveSlideIndex,
    openLightbox
  } = useModal();
  const dialogRef = useDialogFocus(Boolean(selectedProjectId));
  const tabRefs = useRef([]);
  const swipeStart = useRef(null);

  if (!selectedProjectId) return null;

  const project = projectDetails[selectedProjectId];
  if (!project) return null;

  const slides = project.slides || [];
  const currentSlide = slides[activeSlideIndex] || { src: '', label: '' };

  const many = slides.length > 1;
  const step = (by) => (activeSlideIndex + by + slides.length) % slides.length;

  // Arrow keys work on the tabs (which also take the focus along) and on the picture under them.
  const handleKeyDown = (event) => {
    const onTab = event.target.getAttribute('role') === 'tab';
    const target = { ArrowLeft: step(-1), ArrowRight: step(1), ...(onTab && { Home: 0, End: slides.length - 1 }) }[event.key];
    if (!many || target === undefined || event.ctrlKey || event.metaKey || event.altKey) return;
    event.preventDefault();
    setActiveSlideIndex(target);
    if (onTab) tabRefs.current[target]?.focus();
  };

  // One finger sideways changes the picture; on a pinch-zoomed page that move pans instead.
  const pinchZoomed = () => window.visualViewport?.scale > 1.01;
  const handleTouchStart = ({ touches }) => {
    swipeStart.current = touches.length === 1 && !pinchZoomed() ? { x: touches[0].clientX, y: touches[0].clientY } : null;
  };
  // The second finger of a pinch may land outside the picture, where only a move tells about it.
  const handleTouchMove = ({ touches }) => { if (touches.length > 1) swipeStart.current = null; };
  const handleTouchEnd = ({ changedTouches }) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!many || !start || pinchZoomed()) return;
    const x = changedTouches[0].clientX - start.x;
    const y = changedTouches[0].clientY - start.y;
    if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y) * 1.5) setActiveSlideIndex(step(x < 0 ? 1 : -1));
  };

  const address = project.websiteUrl || project.demoUrl;

  return (
    <div
      className="modal-overlay active"
      id="projectModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={closeProjectModal}
    >
      <div ref={dialogRef} className="modal-card studio-dialog" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          aria-label="Close project modal"
          onClick={closeProjectModal}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div className="modal-meta-row">
          <span className="modal-badge">{project.badge || "PROJECT DETAILS"}</span>
          {project.stamp && <span className="stamp modal-stamp-badge">{project.stamp}</span>}
        </div>

        {/* The badge above already states ownership; the role tag would repeat it. */}
        <div className="modal-heading-row">
          <h3 className="modal-title" id="modalTitle">{project.title}</h3>
        </div>

        {project.statusBadge && (
          <div
            className="project-status-badge modal-status-wrap"
            dangerouslySetInnerHTML={{ __html: project.statusBadge }}
          />
        )}

        {/* Screenshots Carousel */}
        {slides.length > 0 && <div id="modalViewScreens">
            <div className="screenshot-carousel" data-project={project.id} onKeyDown={handleKeyDown}>
              <BrowserChrome
                label={address && new URL(address).hostname}
                statusLabel={project.browserStatus}
              />
              {many && (
                <div className="carousel-tabs" role="tablist" aria-label="Screenshots">
                  {slides.map((s, idx) => (
                    <button
                      key={idx}
                      ref={(tab) => { tabRefs.current[idx] = tab; }}
                      type="button"
                      role="tab"
                      id={`screenshot-tab-${idx}`}
                      aria-selected={idx === activeSlideIndex}
                      aria-controls="screenshot-panel"
                      tabIndex={idx === activeSlideIndex ? 0 : -1}
                      className={`carousel-tab ${idx === activeSlideIndex ? 'active' : ''}`}
                      onClick={() => setActiveSlideIndex(idx)}
                    >
                      {s.tab || s.label}
                    </button>
                  ))}
                </div>
              )}

              <div {...(many && { id: 'screenshot-panel', role: 'tabpanel', 'aria-labelledby': `screenshot-tab-${activeSlideIndex}` })}>
                <button
                  type="button"
                  className="project-screenshot"
                  aria-label={`View full screenshot: ${currentSlide.label}`}
                  onClick={() => openLightbox(currentSlide.src, `${currentSlide.label} | ${project.title}`)}
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                  onTouchCancel={() => { swipeStart.current = null; }}
                >
                  <PortfolioImage
                    src={currentSlide.src}
                    alt=""
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.hidden = true;
                    }}
                  />
                  <span className="project-screenshot-hint">View full screenshot ↗</span>
                </button>
                <p className="carousel-label">{currentSlide.label}</p>
              </div>
            </div>
          </div>}

        {/* Inherited systems keep their contribution period and scope above the case study. */}
        {project.desc && (!project.caseStudy || project.badge?.startsWith('Inherited')) && <p className="case-study-text">{project.desc}</p>}

        {/* Engineering Case Study: Problem → Decision → Implementation → Trade-offs → Result */}
        {project.caseStudy && (
          <>
            <h4 className="modal-section-title">Engineering Case Study</h4>
            <div className="case-study-grid">
              <div className="case-study-item">
                <h5 className="case-study-label">Problem</h5>
                <p className="case-study-text">{project.caseStudy.problem}</p>
              </div>
              <div className="case-study-item">
                <h5 className="case-study-label">Decision</h5>
                <p className="case-study-text">{project.caseStudy.decision}</p>
              </div>
              <div className="case-study-item">
                <h5 className="case-study-label">Implementation</h5>
                <p className="case-study-text">{project.caseStudy.implementation}</p>
              </div>
              <div className="case-study-item">
                <h5 className="case-study-label">Trade-offs</h5>
                <p className="case-study-text">{project.caseStudy.tradeoffs}</p>
              </div>
              <div className="case-study-item case-study-result">
                <h5 className="case-study-label">Result</h5>
                <p className="case-study-text">{project.caseStudy.result}</p>
              </div>
            </div>
          </>
        )}

        <h4 className="modal-section-title">Contributions</h4>
        <ul className="modal-list">{project.highlights?.map((hl, idx) => <li key={idx}>{hl}</li>)}</ul>

        <h4 className="modal-section-title">Technologies</h4>
        <div className="stack-row">
          {project.stack?.map((tech, idx) => (
            <span key={idx} className="studio-stack-item">{tech}</span>
          ))}
        </div>

        {(project.demoUrl || project.codeUrl || project.websiteUrl) && (
          <>
            <h4 className="modal-section-title">Project Links &amp; Resources</h4>
            <div className="modal-links-row">
              {project.websiteUrl && <a href={project.websiteUrl} target="_blank" rel="noopener noreferrer" className="code-link-btn">Visit website ↗</a>}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="code-link-btn btn-showcase-demo"
                >
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                  <span>Live Showcase Demo ↗</span>
                </a>
              )}
              {project.codeUrl && (
                <a
                  href={project.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="code-link-btn"
                >
                  <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.138 20.193 22 16.44 22 12.017 22 6.484 17.522 2 12 2z"></path></svg>
                  <span>View Repository on GitHub ↗</span>
                </a>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
