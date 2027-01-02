/* ========================================
   AWARDS SECTION  |  Honors, certifications and their pictures
   ======================================== */

import React from 'react';
import { awardsData, certificatePreview, certificatesData } from '../../data/projectData';
import { useModal } from '../../context/ModalContext';
import PortfolioImage from '../common/PortfolioImage';
import SectionHeading from '../common/SectionHeading';

export default function AwardsSection() {
  const { openLightbox } = useModal();
  return (
    <section className="studio-section studio-recognition" id="awards">
      <div className="studio-container">
        <SectionHeading title="Honors & Certifications" />

        <div className="studio-awards">
          {awardsData.map((award) => (
            <div
              key={award.id}
              className="studio-award"
            >
              <div className="award-header-row">
                <svg className="award-badge" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  <path d="m9 12 2 2 4-4"></path>
                </svg>
                {award.category && (
                  <span className="award-category-pill">
                    {award.category}
                  </span>
                )}
              </div>
              <div className="award-text">
                <h3>{award.title}</h3>
                <p>{award.issuer}</p>
              </div>
            </div>
          ))}
        </div>

        <h3 className="studio-cert-heading" id="certificates-heading">Certificates and badges</h3>
        <ul className="studio-cert-grid" aria-labelledby="certificates-heading">
          {certificatesData.map((cert) => (
            <li key={cert.id} className="studio-cert">
              <button
                type="button"
                className="studio-cert-open"
                aria-label={'Open certificate: ' + cert.title + ', ' + cert.date}
                onClick={() => openLightbox(...certificatePreview(cert))}
              >
                <PortfolioImage src={cert.image} alt={cert.alt} />
              </button>
              <div className="studio-cert-meta">
                <h4>{cert.title}</h4>
                <p>{cert.issuer}</p>
                <p className="studio-cert-date">{cert.date}</p>
                {cert.verifyUrl && <a className="studio-cert-verify" href={cert.verifyUrl} target="_blank" rel="noopener noreferrer">Verify online</a>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
