import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { featuredProjectIds, projectDetails } from '../src/data/projectData';

const modal = { openProjectModal: vi.fn(), openLightbox: vi.fn() };
vi.mock('../src/context/ModalContext', () => ({ useModal: () => modal }));

const { default: ProjectStacks } = await import('../src/components/sections/ProjectStacks');
const { default: StackPills } = await import('../src/components/sections/StackPills');

const gym = projectDetails.gym;
const ids = featuredProjectIds.map(key => projectDetails[key].id);

describe('project stacks and pills (card #459, 2a)', () => {
  let host, root;

  beforeEach(() => {
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
    modal.openProjectModal.mockClear();
    modal.openLightbox.mockClear();
    window.history.replaceState(null, '', '/');
    host = document.createElement('div');
    document.body.append(host);
    root = createRoot(host);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    host.remove();
    vi.unstubAllGlobals();
  });

  const renderStacks = () => act(async () => root.render(
    <MemoryRouter>
      <ProjectStacks projectKeys={featuredProjectIds} />
      <StackPills projectKeys={featuredProjectIds} activeId="gym" visible />
    </MemoryRouter>
  ));

  it('renders one stack per project in order, with the gym stack complete', async () => {
    await renderStacks();
    const articles = [...host.querySelectorAll('article')];
    expect(articles.map(article => article.id)).toEqual(ids.map(id => 'stack-' + id));
    const stack = host.querySelector('article#stack-gym');
    expect(stack.querySelector('button[aria-label="Open case study: ' + gym.title + '"]')).not.toBeNull();
    expect(stack.querySelectorAll('.project-stack-square')).toHaveLength(3);
    expect(stack.querySelector('a[href="/projects#gym"]')).not.toBeNull();
    expect(stack.textContent).toContain(gym.stackLine);
    // The other stacks have no squares until 2b.
    expect(host.querySelectorAll('article#stack-pmpc-pis .project-stack-square')).toHaveLength(0);
  });

  it('renders one pill per stack and marks the active one', async () => {
    await renderStacks();
    const nav = host.querySelector('nav[aria-label="Project stacks"]');
    const links = [...nav.querySelectorAll('a')];
    expect(links).toHaveLength(7);
    links.forEach((link, index) => {
      expect(link.getAttribute('href')).toBe('#stack-' + ids[index]);
      expect(link.textContent).toContain(projectDetails[featuredProjectIds[index]].title);
    });
    expect(links.filter(link => link.getAttribute('aria-current') === 'true').map(link => link.getAttribute('href'))).toEqual(['#stack-gym']);
  });

  it('jumps to the stack on a pill click without changing the URL hash', async () => {
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    await renderStacks();
    const pill = host.querySelector('nav a[href="#stack-gym"]');
    await act(async () => pill.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })));
    expect(window.location.hash).toBe('');
    expect(scrollIntoView).toHaveBeenCalledTimes(1);
    expect(scrollIntoView.mock.contexts[0].id).toBe('stack-gym');
    expect(document.activeElement.id).toBe('stack-title-gym');
  });

  it('opens the lightbox from a square and the case study from the main card', async () => {
    await renderStacks();
    const squares = [...host.querySelectorAll('article#stack-gym .project-stack-square')];
    await act(async () => squares[0].click());
    expect(modal.openLightbox).toHaveBeenCalledWith(gym.slides[1].src, gym.slides[1].note);
    await act(async () => host.querySelector('article#stack-gym button[aria-label^="Open case study"]').click());
    expect(modal.openProjectModal).toHaveBeenCalledWith('gym');
  });

  it('keeps every gym square note short', () => {
    for (const slide of gym.slides.slice(1)) expect(slide.note.split(/\s+/).length).toBeLessThanOrEqual(12);
    expect(gym.slides).toHaveLength(4);
  });
});
