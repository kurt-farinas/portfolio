import React from 'react';
import { projectDetails } from '../../data/projectData';
import { scrollBehavior } from '../../utils/motion';

// Real in-page links, but a click never changes the URL hash: on "/" a hash can route to a Creative app.
function jump(event, id) {
  event.preventDefault();
  const stack = document.getElementById('stack-' + id);
  if (!stack) return;
  stack.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
  document.getElementById('stack-title-' + id)?.focus({ preventScroll: true });
}

export default function StackPills({ projectKeys, activeId, visible }) {
  return (
    <nav className="stack-pills" aria-label="Project stacks" data-visible={visible ? 'true' : 'false'}>
      {projectKeys.map(key => {
        const project = projectDetails[key];
        const current = project.id === activeId;
        return (
          <a key={project.id} href={'#stack-' + project.id} className="stack-pill" aria-current={current ? 'true' : undefined} onClick={event => jump(event, project.id)}>
            <span className="stack-pill-body"><strong>{project.title}</strong><span>{project.stackLine || project.cardSummary}</span></span>
            <span className="stack-pill-leaf" aria-hidden="true" />
          </a>
        );
      })}
    </nav>
  );
}
