import React, { useEffect, useRef, useState } from 'react';
import SectionHeading from '../common/SectionHeading';
import ProjectStacks from './ProjectStacks';
import VerveLooks from './VerveLooks';
import StackPills from './StackPills';
import { featuredProjectIds, projectDetails } from '../../data/projectData';

const ids = featuredProjectIds.map(key => projectDetails[key].id);

export default function ProjectsSection() {
  const section = useRef(null);
  const [activeId, setActiveId] = useState(ids[0]);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver !== 'function' || !section.current) return undefined;
    // A stuck stack keeps touching the middle line while the next one slides over it, so keep the set and take the last in order.
    const crossing = new Set();
    const stacks = new IntersectionObserver(entries => {
      for (const entry of entries) entry.isIntersecting ? crossing.add(entry.target) : crossing.delete(entry.target);
      const crossingIds = new Set([...crossing].map(element => element.dataset.stackId));
      const last = ids.filter(id => crossingIds.has(id)).pop();
      if (last) setActiveId(last);
    }, { rootMargin: '-50% 0px -50% 0px' });
    const whole = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0 });
    section.current.querySelectorAll('article[data-stack-id]').forEach(element => stacks.observe(element));
    whole.observe(section.current);
    return () => { stacks.disconnect(); whole.disconnect(); };
  }, []);

  return (
    <section className="studio-section studio-projects" id="projects" ref={section}>
      <div className="studio-container">
        <SectionHeading title="Featured Projects" />
        {/* Exploration: Verve drawn three ways (Look A, B, C); the other six keep the first stack design. */}
        <VerveLooks projectKey={featuredProjectIds[0]} />
        <ProjectStacks projectKeys={featuredProjectIds.slice(1)} />
      </div>
      <StackPills projectKeys={featuredProjectIds} activeId={activeId} visible={visible} />
    </section>
  );
}
