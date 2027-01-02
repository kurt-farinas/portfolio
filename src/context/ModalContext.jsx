/* ========================================
   MODAL & INTERACTION CONTEXT
   Manages Project Modal, Resume Modal, Screenshot Lightbox, 
   Command Palette, Skill Filter, and Achievement Toasts
   ======================================== */

import React, { createContext, useContext, useState, useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import { parsePath, useInRouterContext, useLocation, useNavigate } from 'react-router-dom';

export const ModalContext = createContext();

const NONE = [];
const NO_PICTURE = { isOpen: false, src: '', caption: '', productUrl: null, actionLabel: null };
const WINDOWS = ['story', 'resume', 'contact'];
// Search and the phone menu lead somewhere: what they open takes their place, so Back never returns to them.
const DOORWAYS = ['palette', 'menu'];
function stackWith(stack, name, data) {
  const top = stack.at(-1)?.name;
  // Search would open unseen behind the contact form, which is a native dialog.
  if (top === 'contact' && name === 'palette') return stack;
  // Search takes a lean's step too: what it opens can replace only one.
  const replaces = top === name || DOORWAYS.includes(top) || (top === 'lean' && name === 'palette');
  return [...(replaces ? stack.slice(0, -1) : stack), { name, ...data }];
}

// Every open dialog is its own step in the browser history, at the same address: the entry's state lists
// what is open (`kfDialog`, bottom first), so Back closes the top one and a button's close steps back too.
function useHistoryOverlays() {
  const location = useLocation();
  const navigate = useRef();
  navigate.current = useNavigate();
  const entryStack = location.state?.kfDialog ?? NONE;
  // history.back() lands a little later; until then the closed dialog's entry is only hidden.
  const [hiddenKey, setHiddenKey] = useState(null);
  const stack = hiddenKey === location.key ? entryStack.slice(0, -1) : entryStack;
  // The newest entry, also between a navigation and its render.
  const latest = useRef({ location, stack: entryStack });
  const steppingBack = useRef(false);
  const queued = useRef(null);

  useLayoutEffect(() => {
    latest.current = { location, stack: location.state?.kfDialog ?? NONE };
    setHiddenKey(null);
    steppingBack.current = false;
    const next = queued.current;
    queued.current = null;
    next?.();
  }, [location]);

  const open = useCallback((name, data) => {
    // Opening while a close is still stepping back would race it, so it waits.
    if (steppingBack.current) { queued.current = () => open(name, data); return; }
    const { location: from, stack: current } = latest.current;
    const next = stackWith(current, name, data);
    if (next === current) return;
    const { pathname, search, hash } = from;
    const state = { ...from.state, kfDialog: next };
    latest.current = { location: { pathname, search, hash, state }, stack: next };
    navigate.current({ pathname, search, hash }, { state, replace: next.length === current.length });
  }, []);

  // Without a name it closes whatever is on top.
  const close = useCallback((name, then) => {
    const { location: from, stack: current } = latest.current;
    const top = current.at(-1)?.name;
    // Sitting up from a lean happens by itself, so it waits for a picture that is still closing.
    if (steppingBack.current) { if (name === 'lean') queued.current ??= () => close(name); return; }
    // The room has its own Escape for a lean (App.jsx).
    if (!top || (name ?? top) !== top || (top === 'lean' && !name)) return;
    steppingBack.current = true;
    queued.current = then ?? null;
    latest.current = { location: from, stack: current.slice(0, -1) };
    setHiddenKey(from.key);
    navigate.current(-1);
  }, []);

  // A page opened from a dialog takes the dialog's place in the history, so Back skips it. It stays on the same side.
  const goTo = useCallback((to, options) => {
    if (steppingBack.current) { queued.current = () => goTo(to, options); return; }
    const { location: from, stack: current } = latest.current;
    const state = { kfSide: from.state?.kfSide, ...options?.state };
    latest.current = { location: { pathname: '/', search: '', hash: '', ...parsePath(to), state }, stack: NONE };
    if (current.length) setHiddenKey(from.key);
    navigate.current(to, { ...options, state, replace: current.length > 0 || options?.replace });
  }, []);

  return { stack, open, close, goTo };
}

// Without a router (a component mounted alone) there are no Back steps.
function useLocalOverlays() {
  const [stack, setStack] = useState(NONE);
  const open = useCallback((name, data) => setStack(current => stackWith(current, name, data)), []);
  const close = useCallback((name, then) => { setStack(current => ((name ?? current.at(-1)?.name) === current.at(-1)?.name ? current.slice(0, -1) : current)); then?.(); }, []);
  const goTo = useCallback(to => window.location.assign(to), []);
  return { stack, open, close, goTo };
}

export function ModalProvider({ children }) {
  // A router does not come or go under a mounted provider, so the same hooks run on every render.
  const useOverlays = useInRouterContext() ? useHistoryOverlays : useLocalOverlays;
  const { stack, open, close, goTo } = useOverlays();

  // The newest window hides the one it was opened over (a story picked in search while the résumé is open).
  const shown = stack.slice(Math.max(stack.findLastIndex(item => WINDOWS.includes(item.name)), 0));
  const find = name => shown.find(item => item.name === name);
  const selectedProjectId = find('story')?.projectId ?? null;
  const resumeModalOpen = Boolean(find('resume'));
  const contactModalOpen = Boolean(find('contact'));
  const commandPaletteOpen = Boolean(find('palette'));
  const mobileMenuOpen = Boolean(find('menu'));
  const picture = find('lightbox');
  const lightbox = picture ? { ...picture, isOpen: true } : NO_PICTURE;
  const topOverlay = stack.at(-1)?.name;
  const leanId = stack.find(item => item.name === 'lean')?.id;

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  useLayoutEffect(() => setActiveSlideIndex(0), [selectedProjectId]);

  // Short-lived feedback for copy, contact, and filtering actions
  const [toasts, setToasts] = useState([]);
  const toastTimersRef = useRef(new Set());
  const savedBodyOverflowRef = useRef('');

  const spawnToast = useCallback((title, body) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    setToasts((current) => [...current.slice(-2), { id, title, body, visible: true }]);

    const hideTimer = window.setTimeout(() => {
      setToasts((current) => current.map((toast) => (
        toast.id === id ? { ...toast, visible: false } : toast
      )));
      toastTimersRef.current.delete(hideTimer);

      const removeTimer = window.setTimeout(() => {
        setToasts((current) => current.filter((toast) => toast.id !== id));
        toastTimersRef.current.delete(removeTimer);
      }, 400);
      toastTimersRef.current.add(removeTimer);
    }, 3200);

    toastTimersRef.current.add(hideTimer);
  }, []);

  useEffect(() => () => {
    toastTimersRef.current.forEach((timer) => window.clearTimeout(timer));
    toastTimersRef.current.clear();
  }, []);

  // The phone menu keeps the page still by itself (Navbar.jsx); a lean covers nothing.
  const anyDialogOpen = shown.some(item => !['menu', 'lean'].includes(item.name));
  useEffect(() => {
    if (anyDialogOpen && document.body.style.overflow !== 'hidden') {
      savedBodyOverflowRef.current = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    } else if (!anyDialogOpen && document.body.style.overflow === 'hidden') {
      document.body.style.overflow = savedBodyOverflowRef.current;
      savedBodyOverflowRef.current = '';
    }
    return () => {
      if (anyDialogOpen && document.body.style.overflow === 'hidden') {
        document.body.style.overflow = savedBodyOverflowRef.current;
        savedBodyOverflowRef.current = '';
      }
    };
  }, [anyDialogOpen]);

  const openProjectModal = useCallback(projectId => open('story', { projectId }), [open]);
  const closeProjectModal = useCallback(() => close('story'), [close]);
  const openResumeModal = useCallback(() => open('resume'), [open]);
  const closeResumeModal = useCallback(() => close('resume'), [close]);
  const openContactModal = useCallback(() => open('contact'), [open]);
  const closeContactModal = useCallback(() => close('contact'), [close]);
  const openLightbox = useCallback((src, caption, productUrl = null, actionLabel = null) => open('lightbox', { src, caption, productUrl, actionLabel }), [open]);
  const closeLightbox = useCallback(() => close('lightbox'), [close]);
  const openCommandPalette = useCallback(() => open('palette'), [open]);
  const closeCommandPalette = useCallback(() => close('palette'), [close]);
  const toggleCommandPalette = useCallback(() => (topOverlay === 'palette' ? close('palette') : open('palette')), [topOverlay, open, close]);
  const openMobileMenu = useCallback(() => open('menu'), [open]);
  // `then` runs once the menu's own Back step is gone.
  const closeMobileMenu = useCallback(then => close('menu', then), [close]);

  const openLean = useCallback(id => open('lean', { id }), [open]);
  const closeLean = useCallback(() => close('lean'), [close]);

  const copyEmail = useCallback(() => {
    const email = 'kurtfarinas2022@gmail.com';
    navigator.clipboard.writeText(email).then(() => {
      spawnToast('EMAIL COPIED', 'kurtfarinas2022@gmail.com copied to clipboard!');
    }).catch(() => {
      spawnToast('CONTACT EMAIL', 'kurtfarinas2022@gmail.com');
    });
  }, [spawnToast]);

  // Global keyboard shortcuts (Ctrl+K, ⌘K, Escape)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        toggleCommandPalette();
      }
      if (e.key === 'Escape') close(); // also one that is still on its way to the screen
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [close, toggleCommandPalette]);

  return (
    <ModalContext.Provider
      value={{
        selectedProjectId,
        activeSlideIndex,
        setActiveSlideIndex,
        openProjectModal,
        closeProjectModal,
        resumeModalOpen,
        openResumeModal,
        closeResumeModal,
        contactModalOpen,
        openContactModal,
        closeContactModal,
        lightbox,
        openLightbox,
        closeLightbox,
        commandPaletteOpen,
        openCommandPalette,
        closeCommandPalette,
        toggleCommandPalette,
        mobileMenuOpen,
        openMobileMenu,
        closeMobileMenu,
        topOverlay,
        leanId,
        openLean,
        closeLean,
        goTo,
        toasts,
        spawnToast,
        copyEmail
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
}
