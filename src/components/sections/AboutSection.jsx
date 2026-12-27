/* ========================================
   ABOUT SECTION  |  Who I Am
   Concise bio copy and action links; the portrait appears in the introduction.
   ======================================== */

import React from 'react';
import { portfolioProfile } from '../../data/portfolioFacts';

export default function AboutSection({ compact = false }) {
  return (
    <section className="studio-section studio-about" id={compact ? undefined : 'about'} aria-label="About">
      <div className="studio-container">
        <div className="studio-about-layout">
          <div className="studio-about-copy">
            <p className="studio-about-proof">{portfolioProfile.proof}</p>
            <p className="studio-about-lead">Previously, I built all the screens of DepEd San Jose City&apos;s CS Form No. 6 system, and built and defended Boiyet&apos;s Fitness gym system alone.</p>
            <p className="studio-about-ai">I plan, decide and check the work, and use Claude Code to build it.</p>
          </div>

        </div>
      </div>
    </section>
  );
}
