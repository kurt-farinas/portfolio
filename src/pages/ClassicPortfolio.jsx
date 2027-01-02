import React, { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import CustomCursor from '../components/common/CustomCursor';
import ScrollReveals from '../components/common/ScrollReveals';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ProjectModal from '../components/common/ProjectModal';
import ResumeModal from '../components/common/ResumeModal';
import ScreenshotLightbox from '../components/common/ScreenshotLightbox';
import CommandPalette from '../components/common/CommandPalette';
import ToastContainer from '../components/common/ToastContainer';
import { Analytics } from '@vercel/analytics/react';
import HomePage from './HomePage';
import ProjectsPage from './ProjectsPage';
import { scrollBehavior } from '../utils/motion';

// The Professional side (code name: classic mode): plain work-only pages next to Kurt-OS.
export default function ClassicPortfolio() {
  const location = useLocation();
  useEffect(() => {
    // The bare address is about to become /professional, which scrolls then.
    if (!location.hash || location.pathname === '/') return;
    // About has no block of its own on this side: it means the profile at the top.
    document.getElementById(location.hash === '#about' ? 'hero' : location.hash.slice(1))?.scrollIntoView({ behavior: scrollBehavior() });
  }, [location.pathname, location.hash]); // A dialog opening or closing is a new location at the same address.
  return (
    <div className="app-shell studio-system classic-portfolio">
      <CustomCursor />
      <ScrollReveals />
      <Navbar />
      <Routes>
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
      <Footer />
      <ProjectModal />
      <ResumeModal />
      <ScreenshotLightbox />
      <CommandPalette />
      <ToastContainer />
      <Analytics />
    </div>
  );
}
