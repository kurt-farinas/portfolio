import React, { Suspense, startTransition, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Canvas, events, invalidate, useFrame, useThree, useLoader } from '@react-three/fiber';
import { Html, PerspectiveCamera, RoundedBox, useContextBridge, useCursor } from '@react-three/drei';
import { domToCanvas } from 'modern-screenshot';
import { Box3, CanvasTexture, Color, SRGBColorSpace, Vector3, TextureLoader } from 'three';
import DesktopWorkspace from './DesktopWorkspace';
import { POST_LINES } from './BootScreen';
import { createDeskCamera, INTRO_MS, introPose, picturePose, screenPose, seatPose, WINDOW_POSE } from './deskCamera';
import { computeDesktopScenePointer } from './desktopCameraInput';
import { DesktopWorkspaceContext } from '../../context/DesktopWorkspaceContext';
import { ModalContext, useModal } from '../../context/ModalContext';
import { RetroOSContext, useRetroOS } from '../../context/RetroOSContext';
import DeskRoom, { CorkBoard } from './DeskRoom';
import { WindowLandscape } from './RoomSurroundings';
import FairyLights from './FairyLights';
import RoomLights from './RoomLights';
import WindowCat from './WindowCat';
import MergeStatic from './MergeStatic';
import SoftShade from './SoftShade';
import { RoomSurfacesProvider, SurfaceMaterial } from './roomMaterials';
import fitTexture from './fitTexture';
import optimized from '../../data/optimizedImageManifest.json';
import FragranceTray from './FragranceTray';
import DeskMicrophone from './DeskMicrophone';
import RubberDuck from './RubberDuck';
import { CoffeeMug, DeskClock, DeskLamp, DeskPrinter } from './DeskPeripherals';
import { RetroKeyboard, RetroMonitor, RetroMouse } from './RetroComputer';
import { MONITOR_CENTER_Y, MONITOR_SCREEN_Z } from './monitorShapes';

function readColor(name, fallback) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

const desktopSceneEvents = rig => store => {
  const manager = events(store);
  return { ...manager, compute: (event, state, previous) => computeDesktopScenePointer(event, state, previous, manager.compute, rig) };
};

const PRINT_ASPECT = 0.66 / 0.82;
function PhotoPrint({ src, onClick, paper }) {
  const source = useLoader(TextureLoader, optimized[src] || src);
  // A downscaled copy before cropping: useLoader shares one cached texture per URL with the wall polaroids.
  const texture = useMemo(() => {
    const value = fitTexture(source);
    const aspect = source.image.width / source.image.height;
    if (aspect > PRINT_ASPECT) { value.repeat.set(PRINT_ASPECT / aspect, 1); value.offset.set((1 - PRINT_ASPECT / aspect) / 2, 0); }
    else { value.repeat.set(1, aspect / PRINT_ASPECT); value.offset.set(0, (1 - aspect / PRINT_ASPECT) / 2); }
    value.needsUpdate = true;
    return value;
  }, [source]);
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <group onClick={event => { event.stopPropagation(); onClick(); }}>
      <mesh position={[0, 0, -0.008]}><boxGeometry args={[0.74, 0.9, 0.025]} /><meshStandardMaterial color={paper} roughness={0.9} /></mesh>
      <mesh position={[0, 0, 0.01]}><planeGeometry args={[0.66, 0.82]} /><meshBasicMaterial map={texture} toneMapped={false} /></mesh>
    </group>
  );
}

function labelledAncestor(object) {
  for (let node = object; node; node = node.parent) if (node.userData?.label) return node;
  return null;
}

// Hovering a clickable desk object tints it with the accent colour and shows a Win98 tooltip naming what it opens.
function useDeskHover(enabled, accent, rig) {
  const [hovered, setHovered] = useState(null);
  // Hovering a desk object shows the pixel hand; '' afterwards hands the cursor back to the stylesheet instead of the system arrow.
  useCursor(Boolean(hovered), "url('/cursors/retro-hand.svg') 11 1, pointer", '');
  useEffect(() => { if (!enabled) { rig.named = null; setHovered(null); } }, [enabled, rig]);
  useEffect(() => {
    // Up close a thing keeps its own colours; the name is enough.
    if (!hovered || !accent) return undefined;
    const saved = [];
    const tint = new Color(accent);
    hovered.traverse(node => {
      const material = node.material;
      // Merged meshes share a material with a hidden original; save each material once so restoring cannot reapply the tint.
      if (!node.isMesh || !material?.emissive || saved.some(([seen]) => seen === material)) return;
      saved.push([material, material.emissive.clone(), material.emissiveIntensity]);
      material.emissive.copy(tint); material.emissiveIntensity = 0.4;
    });
    return () => saved.forEach(([material, emissive, intensity]) => { material.emissive.copy(emissive); material.emissiveIntensity = intensity; });
  }, [hovered, accent]);
  // The wall and floor share this root group, so 'over' fires only once; track the nearest hit on every move instead.
  const handlers = {
    onPointerMove: event => {
      event.stopPropagation();
      const thing = enabled && !(rig.pressed && rig.dragged()) ? labelledAncestor(event.object) : null;
      rig.named = thing && { point: event.point.clone(), x: event.clientX, y: event.clientY };
      setHovered(thing);
    },
    onPointerLeave: () => { rig.named = null; setHovered(null); }
  };
  const tooltipPosition = useMemo(() => {
    if (!hovered) return null;
    const box = new Box3().setFromObject(hovered);
    const center = box.getCenter(new Vector3());
    return [center.x, box.max.y + 0.18, center.z];
  }, [hovered]);
  const tooltip = hovered && <Html position={tooltipPosition} center zIndexRange={[20, 10]} style={{ pointerEvents: 'none' }}><span className="desk-tooltip" aria-hidden="true">{hovered.userData.label}</span></Html>;
  return { handlers, tooltip };
}

function DeskWindow({ colors, animate, onCat, rig, leanThen }) {
  const frame = useRef(null);
  const cat = useRef(null);
  const { reducedMotion } = useContext(DesktopWorkspaceContext);
  const returning = useRef(0);
  const leap = useCallback(() => {
    if (!cat.current?.leap()) return false;
    onCat();
    return true;
  }, [onCat]);
  // The cat that comes by itself draws the visitor's eye to the window and back, but only from the chair and with no button held.
  const surprise = useCallback(() => {
    const free = rig.place === 'seat' && !rig.moving && !rig.pressed;
    if (!leap() || !free) return;
    rig.go(WINDOW_POSE, 'lean');
    const back = () => {
      if (rig.heading !== WINDOW_POSE) return;
      if (rig.pressed) returning.current = window.setTimeout(back, 300);
      else rig.go(seatPose(rig.aspect), 'seat', { ms: 900 });
    };
    window.clearTimeout(returning.current);
    returning.current = window.setTimeout(back, 2300);
  }, [leap, rig]);
  useEffect(() => () => window.clearTimeout(returning.current), []);
  // Every minute or two, while the overview is visible and moving, a cat jumps up at the glass. Clicking the window calls it too.
  useEffect(() => {
    if (!animate) return undefined;
    let timer = 0;
    const schedule = () => { timer = window.setTimeout(() => { surprise(); schedule(); }, 60000 + Math.random() * 60000); };
    schedule();
    return () => window.clearTimeout(timer);
  }, [animate, surprise]);
  const shake = useCallback(offset => { if (frame.current) frame.current.position.x = 5.2 + offset; }, []);
  return <group ref={frame} position={[5.2, 4.8, -4.93]} userData={{ label: 'Peek outside' }} onClick={event => leanThen(event, leap)}>
    <mesh><boxGeometry args={[3.2, 2.4, 0.12]} /><meshStandardMaterial color={colors.retroShell} roughness={0.8} /></mesh>
    <mesh position={[0, 0, 0.065]}><planeGeometry args={[2.9, 2.1]} /><meshBasicMaterial color={colors.skyDusk} toneMapped={false} /></mesh>
    <WindowLandscape colors={colors} />
    <mesh position={[0, 0, 0.09]}><boxGeometry args={[0.08, 2.1, 0.04]} /><meshStandardMaterial color={colors.retroShell} /></mesh>
    <mesh position={[0, 0, 0.09]}><boxGeometry args={[2.9, 0.08, 0.04]} /><meshStandardMaterial color={colors.retroShell} /></mesh>
    <WindowCat ref={cat} colors={colors} still={reducedMotion} onShake={shake} />
  </group>;
}

function DeskObjects({ rig, view, leaned, onLean, animate, onOpenDesktop, onBackToDesk, onOpenApp, colors, decor, onBaseMounted }) {
  useEffect(onBaseMounted, [onBaseMounted]);
  const { noteDeskOpen, unlock, warmLamp, playSound } = useRetroOS();
  const spooked = useCallback(() => { playSound('hiss'); unlock('curiosity'); }, [playSound, unlock]);
  // At the screen, a click on the room only goes back to the chair.
  // A second click on the way to the screen (a double-click) is not a click beside it.
  const leaveScreen = () => { if (!rig.moving) onBackToDesk(); };
  const act = action => (view === 'screen' ? leaveScreen() : action());
  const openApp = appId => { noteDeskOpen(appId); onOpenApp(appId); };
  const openFromDesk = appId => act(() => openApp(appId));
  // Leans toward the clicked thing, and does what it does on arrival.
  const leanThen = (event, action) => {
    event.stopPropagation();
    act(() => { rig.lean(new Box3().setFromObject(event.eventObject), { then: action }); onLean(true); });
  };
  const { openLightbox } = useModal();
  const openPhoto = (photo, event) => leanThen(event, () => { noteDeskOpen('after-hours'); openLightbox(photo.src, photo.caption); });
  const openFragrance = (item, event) => leanThen(event, () => {
    noteDeskOpen('gear');
    const photo = item.images[0];
    openLightbox(photo.src, photo.caption, item.url, 'View product');
  });
  const photoClick = () => openFromDesk('after-hours');
  const root = useRef(null);
  const { handlers, tooltip } = useDeskHover(view === 'desk', leaned ? null : colors.accent, rig);
  // Every desk mesh casts and receives shadows; set once here instead of on each mesh.
  useEffect(() => { root.current?.traverse(node => { if (node.isMesh && !node.material?.transparent) { node.castShadow = true; node.receiveShadow = true; } }); });
  // Stopping here means only the nearest thing gets a click, like the name shown: not the résumé sheet behind the keyboard.
  return (
    <group ref={root} {...handlers} onClick={event => { event.stopPropagation(); if (view === 'screen') leaveScreen(); else if (leaned) onLean(false); }}>
      {tooltip}
      <MergeStatic deps={[colors]}>
      <RoundedBox args={[12, 0.28, 6.8]} radius={0.045} smoothness={2} position={[0, 0.64, 0]}><SurfaceMaterial kind="desk" color={colors.board} /></RoundedBox>
      <mesh position={[0, 6, -5]}><planeGeometry args={[80, 30]} /><SurfaceMaterial kind="wall" color={colors.wall} /></mesh>
      <mesh position={[-4.8, -0.4, -2.2]}><boxGeometry args={[0.22, 2.05, 0.22]} /><meshStandardMaterial color={colors.frame} /></mesh>
      <mesh position={[4.8, -0.4, -2.2]}><boxGeometry args={[0.22, 2.05, 0.22]} /><meshStandardMaterial color={colors.frame} /></mesh>
      <mesh position={[-4.8, -0.4, 2.1]}><boxGeometry args={[0.22, 2.05, 0.22]} /><meshStandardMaterial color={colors.frame} /></mesh>
      <mesh position={[4.8, -0.4, 2.1]}><boxGeometry args={[0.22, 2.05, 0.22]} /><meshStandardMaterial color={colors.frame} /></mesh>
      <RoundedBox args={[3.5, 0.02, 1.55]} radius={0.01} smoothness={2} position={[0, 0.79, 1.28]}><meshStandardMaterial color={colors.objectDark} roughness={0.95} /></RoundedBox>
      <RoundedBox args={[0.95, 0.015, 0.95]} radius={0.01} smoothness={2} position={[2.14, 0.787, 1.23]}><meshStandardMaterial color={colors.objectDark} roughness={0.95} /></RoundedBox>
      </MergeStatic>
      <RetroMonitor colors={colors} onOpenDesktop={() => act(() => { noteDeskOpen('desktop'); onOpenDesktop(); })} onOpenApp={openFromDesk} onPower={(event, toggle) => (view === 'screen' ? toggle() : leanThen(event, toggle))} />
      <RetroKeyboard colors={colors} />
      <RetroMouse colors={colors} />
      <DeskLamp colors={colors} /><CoffeeMug colors={colors} /><DeskClock colors={colors} /><RubberDuck colors={colors} onPress={leanThen} />
      <DeskPrinter colors={colors} onPress={act} onPrinted={() => { unlock('paper-trail'); openApp('resume'); }} />
      {decor && <FragranceTray colors={colors} onOpenCollection={() => openFromDesk('gear')} onOpenPhoto={openFragrance} />}
      <DeskMicrophone colors={colors} onOpen={() => openFromDesk('contact')} />
      <MergeStatic deps={[colors]}>
      <group position={[-3.9, 0.81, 0.4]} rotation={[-Math.PI / 2, 0, 0]} userData={{ label: 'After Hours' }} onClick={event => { event.stopPropagation(); photoClick(); }}>
        <mesh position={[0.02, 0, -0.025]}><boxGeometry args={[0.82, 1.02, 0.04]} /><meshStandardMaterial color={colors.frame} /></mesh>
        <PhotoPrint src="/images/outside/10.jpg" onClick={photoClick} paper={colors.paper} />
      </group>
      <group position={[-3.3, 0.83, 0.36]} rotation={[-Math.PI / 2, 0, 0.16]} userData={{ label: 'After Hours' }} onClick={event => { event.stopPropagation(); photoClick(); }}>
        <mesh position={[0, 0, -0.02]}><boxGeometry args={[0.8, 1, 0.04]} /><meshStandardMaterial color={colors.frame} /></mesh>
        <PhotoPrint src="/images/outside/11.jpg" onClick={photoClick} paper={colors.paper} />
      </group>
      <group position={[0.92, 0.82, 0.55]} rotation={[-Math.PI / 2, 0, -0.12]} userData={{ label: 'Résumé' }} onClick={event => { event.stopPropagation(); openFromDesk('resume'); }}>
        <mesh position={[0, 0, -0.025]}><boxGeometry args={[0.74, 1.02, 0.04]} /><meshStandardMaterial color={colors.frame} /></mesh>
        <mesh position={[0, 0, 0.002]}><planeGeometry args={[0.67, 0.93]} /><meshStandardMaterial color={colors.screen} roughness={0.92} /></mesh>
        <mesh position={[0, 0.28, 0.008]}><boxGeometry args={[0.38, 0.025, 0.01]} /><meshStandardMaterial color={colors.accent} /></mesh>
        <mesh position={[0, 0.16, 0.008]}><boxGeometry args={[0.48, 0.014, 0.01]} /><meshStandardMaterial color={colors.frame} /></mesh>
        <mesh position={[0, 0.08, 0.008]}><boxGeometry args={[0.48, 0.014, 0.01]} /><meshStandardMaterial color={colors.frame} /></mesh>
        <mesh position={[0, 0, 0.008]}><boxGeometry args={[0.45, 0.014, 0.01]} /><meshStandardMaterial color={colors.frame} /></mesh>
      </group>
      </MergeStatic>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.52, 0]} receiveShadow><planeGeometry args={[80, 80]} /><meshStandardMaterial color={colors.world} roughness={0.92} /></mesh>
      <SoftShade colors={colors} />
      {/* Room decor mounts one frame after the desk so building the scene never blocks the page in one long task. */}
      {decor && <>
        <DeskWindow colors={colors} animate={animate} onCat={spooked} rig={rig} leanThen={leanThen} />
        <DeskRoom colors={colors} animate={animate} />
        <CorkBoard colors={colors} onOpen={() => openFromDesk('projects')} />
        <FairyLights colors={colors} animate={animate} lit={warmLamp} onOpenPhoto={openPhoto} />
      </>}
      <MergeStatic deps={[colors]}><group position={[2.45, 4.75, -4.94]} userData={{ label: 'Recognition' }} onClick={event => { event.stopPropagation(); openFromDesk('recognition'); }}>
        <mesh><boxGeometry args={[1.05, 0.8, 0.06]} /><meshStandardMaterial color={colors.frame} roughness={0.6} /></mesh>
        <mesh position={[0, 0, 0.035]}><planeGeometry args={[0.9, 0.65]} /><meshStandardMaterial color={colors.paper} roughness={0.9} /></mesh>
        <mesh position={[0, 0.18, 0.04]}><boxGeometry args={[0.5, 0.05, 0.005]} /><meshStandardMaterial color={colors.accent} /></mesh>
        <mesh position={[0, 0.04, 0.04]}><boxGeometry args={[0.62, 0.018, 0.005]} /><meshStandardMaterial color={colors.frame} /></mesh>
        <mesh position={[0, -0.04, 0.04]}><boxGeometry args={[0.5, 0.018, 0.005]} /><meshStandardMaterial color={colors.frame} /></mesh>
        <mesh position={[0.26, -0.19, 0.04]}><circleGeometry args={[0.07, 24]} /><meshStandardMaterial color={colors.accent} /></mesh>
      </group></MergeStatic>
    </group>
  );
}

// CSS-projected HTML has no mipmaps or edge antialiasing, so the shrunken, angled overview desktop looked blurry and jagged.
// In the desk overview the (inert) desktop is shown as a mipmapped snapshot texture instead; the live page returns on focus.
// Capturing blocks the main thread for ~250 ms, so an unchanged desktop (markup, root theme attributes, scroll) reuses the last snapshot.
const SNAPSHOT_DELAY = 250;
// Copying styles is the slow part, so skip app content below the visible part of its window (about a third of the desktop DOM).
// Only content below is skipped: removing content above would shift the picture.
const scrolledOutOfView = node => {
  const hidden = new Set();
  for (const scroller of node.querySelectorAll('.desktop-app-scroll')) {
    const view = scroller.getBoundingClientRect();
    for (const el of scroller.children) {
      const box = el.getBoundingClientRect();
      if (box.top > view.bottom) hidden.add(el);
      else for (const child of el.querySelectorAll(':scope > *')) { const r = child.getBoundingClientRect(); if (r.top > view.bottom) hidden.add(child); }
    }
  }
  return hidden;
};
// Copying all ~400 computed properties per element made each capture about 1 s; these are the ones the desktop's look uses.
const SNAPSHOT_STYLES = ['display', 'position', 'top', 'right', 'bottom', 'left', 'z-index', 'box-sizing', 'width', 'height', 'min-width', 'min-height', 'max-width', 'max-height',
  'margin-top', 'margin-right', 'margin-bottom', 'margin-left', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left',
  'border-top-width', 'border-right-width', 'border-bottom-width', 'border-left-width', 'border-top-style', 'border-right-style', 'border-bottom-style', 'border-left-style',
  'border-top-color', 'border-right-color', 'border-bottom-color', 'border-left-color', 'border-top-left-radius', 'border-top-right-radius', 'border-bottom-left-radius', 'border-bottom-right-radius',
  'background-color', 'background-image', 'background-size', 'background-position', 'background-repeat', 'box-shadow', 'opacity', 'visibility', 'overflow-x', 'overflow-y', 'transform', 'transform-origin', 'clip-path',
  'color', 'font-family', 'font-size', 'font-weight', 'font-style', 'line-height', 'letter-spacing', 'text-align', 'text-transform', 'text-decoration-line', 'text-overflow', 'white-space', 'vertical-align', 'list-style-type',
  'flex-direction', 'flex-wrap', 'flex-grow', 'flex-shrink', 'flex-basis', 'align-items', 'align-self', 'justify-content', 'column-gap', 'row-gap', 'order',
  'grid-template-columns', 'grid-template-rows', 'grid-column-start', 'grid-column-end', 'grid-row-start', 'grid-row-end', 'object-fit', 'object-position', 'image-rendering',
  'fill', 'stroke', 'stroke-width', 'shape-rendering'];
const snapshotKey = node => [...document.documentElement.attributes].map(({ name, value }) => `${name}=${value}`).join(' ') + node.innerHTML;
function useScreenSnapshot(node, active) {
  const gl = useThree(state => state.gl);
  const invalidate = useThree(state => state.invalidate);
  const [snapshot, setSnapshot] = useState(null);
  const last = useRef({ texture: null, key: '' });
  useEffect(() => {
    if (!node) return undefined;
    // Scrolling an app window changes the picture without changing the markup.
    const stale = () => { last.current.key = ''; };
    node.addEventListener('scroll', stale, true);
    return () => node.removeEventListener('scroll', stale, true);
  }, [node]);
  useEffect(() => () => last.current.texture?.dispose(), []);
  useEffect(() => {
    if (!active || !node) return undefined;
    let cancelled = false, running = false, again = false, timer = 0;
    const capture = async () => {
      if (cancelled) return;
      if (running) { again = true; return; }
      const key = snapshotKey(node);
      if (key === last.current.key) { setSnapshot(last.current.texture); invalidate(); return; }
      running = true;
      try {
        const hidden = scrolledOutOfView(node);
        const canvas = await domToCanvas(node, { width: 1280, height: 760, scale: 1, filter: el => !hidden.has(el), includeStyleProperties: SNAPSHOT_STYLES });
        if (!cancelled) {
          const texture = new CanvasTexture(canvas);
          texture.colorSpace = SRGBColorSpace;
          texture.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
          last.current.texture?.dispose();
          last.current = { texture, key };
          setSnapshot(texture);
          invalidate();
        }
      } catch {
        // A failed capture keeps the live projected page visible.
      }
      running = false;
      if (again && !cancelled) { again = false; schedule(); }
    };
    // Wait for an idle moment too, so a capture never lands on top of scene loading or the intro.
    const whenIdle = window.requestIdleCallback ? () => window.requestIdleCallback(capture, { timeout: 2000 }) : capture;
    const schedule = () => { clearTimeout(timer); timer = setTimeout(whenIdle, SNAPSHOT_DELAY); };
    // shortcut: text-only changes (the taskbar clock) don't recapture, so the overview clock can lag until the next change; it's unreadable at that size.
    const observer = new MutationObserver(schedule);
    observer.observe(node, { subtree: true, childList: true, attributes: true });
    const themeObserver = new MutationObserver(schedule);
    themeObserver.observe(document.documentElement, { attributes: true });
    if (snapshotKey(node) === last.current.key) capture(); else schedule();
    return () => { cancelled = true; clearTimeout(timer); observer.disconnect(); themeObserver.disconnect(); setSnapshot(null); };
  }, [node, active, gl, invalidate]);
  return active ? snapshot : null;
}

function ScreenProjection({ view, theme, onOpenResume, toggleTheme, onBackToDesk, ContextBridge, portal }) {
  const { screenBooting } = useRetroOS();
  const invalidate = useThree(state => state.invalidate);
  const scrollCleanup = useRef(null);
  const [frameNode, setFrameNode] = useState(null);
  const snapshot = useScreenSnapshot(frameNode, view === 'desk' && !screenBooting);
  const screenReady = useCallback(node => {
    setFrameNode(node);
    scrollCleanup.current?.();
    scrollCleanup.current = null;
    // scrollIntoView/focus inside the screen also scrolls this overflow-hidden 3D wrapper, which throws the screen out of view.
    const wrapper = node?.closest('.desk-projected-html');
    if (wrapper) {
      const pin = () => { wrapper.scrollTop = 0; wrapper.scrollLeft = 0; };
      wrapper.addEventListener('scroll', pin);
      scrollCleanup.current = () => wrapper.removeEventListener('scroll', pin);
    }
    if (node) invalidate();
  }, [invalidate]);
  useEffect(() => () => scrollCleanup.current?.(), []);
  // One fixed size and scale in both views: switching them made the page repaint at the new size before drei re-placed it (a zoom flash).
  // 1280x760 CSS px at distanceFactor 1.2 (1.2/400 units per px) is 3.84x2.28 world units.
  return (
    <>
    {snapshot && <mesh position={[0, MONITOR_CENTER_Y, MONITOR_SCREEN_Z]} raycast={() => null}><planeGeometry args={[3.84, 2.28]} /><meshBasicMaterial map={snapshot} toneMapped={false} /></mesh>}
    <Html portal={portal} transform scale={1} position={[0, MONITOR_CENTER_Y, MONITOR_SCREEN_Z]} distanceFactor={1.2} pointerEvents={view === 'desk' ? 'none' : 'auto'} style={{ width: '1280px', height: '760px', overflow: 'hidden', pointerEvents: view === 'desk' ? 'none' : 'auto' }} wrapperClass={'desk-projected-html' + (view === 'desk' ? '' : ' desk-projected-live') + (snapshot ? ' desk-projected-snapshot' : '')} prepend>
      <div ref={screenReady} className={'desk-projection-frame' + (view === 'desk' ? ' desk-projection-overview' : '')} inert={view === 'desk' ? true : undefined} aria-hidden={view === 'desk' || undefined}>
        <ContextBridge>
          <DesktopWorkspace presentation={view === 'desk' ? 'preview' : 'screen'} theme={theme} toggleTheme={toggleTheme} onBackToDesk={onBackToDesk} />
        </ContextBridge>
        {/* CRT power-on during the room intro: a bright line opens to full height, BIOS text prints, then the desktop shows through. */}
        {screenBooting && <div className="desk-screen-boot" aria-hidden="true"><div className="desk-screen-boot-beam" /><pre className="desk-screen-boot-text">{POST_LINES.map((line, index) => <span key={line} style={{ '--line': index }}>{line + '\n'}</span>)}</pre></div>}
      </div>
    </Html>
    </>
  );
}

// Drives the camera from the view, the pointer and the intro; the moves themselves are in deskCamera.js.
function DeskCamera({ rig, view, leaned, ready, reducedMotion }) {
  const { introKey, claimIntro, endScreenBoot } = useRetroOS();
  const { camera, gl: { domElement: canvas }, events: { handlers } } = useThree();
  const aspect = useThree(state => state.size.width / Math.max(1, state.size.height));
  const previous = useRef(null);
  const introActive = useRef(false);
  const lastMove = useRef(null);
  const wasMoving = useRef(false);
  useLayoutEffect(() => { rig.calm = reducedMotion; }, [rig, reducedMotion]);
  useLayoutEffect(() => {
    const prior = previous.current;
    previous.current = { view, leaned, aspect, ready };
    rig.aspect = aspect;
    wasMoving.current = true; // also after an instant move, name what is under the mouse now
    // A request to read an app takes precedence over an unfinished boot introduction.
    if (view !== 'desk') claimIntro(introKey);
    if (ready && view === 'desk' && claimIntro(introKey)) {
      introActive.current = true;
      rig.go(seatPose(aspect), 'seat', { from: introPose(aspect), ms: INTRO_MS, lift: 0, then: () => { introActive.current = false; } });
      return;
    }
    const resized = prior?.aspect !== aspect;
    const ms = time => ready && !resized ? time : 0;
    if (view === 'screen') { if (resized || prior.view !== view) rig.go(screenPose(aspect), 'screen', { ms: ms(1000) }); }
    else if (leaned) { if (resized) rig.lean(null, { ms: 0 }); }
    // Until it is ready the room waits exactly where its picture is, so the swap does not jump; then it settles into this window's own chair.
    else if (!ready) rig.go(picturePose(aspect), 'seat', { ms: 0 });
    else if (!prior?.ready && !resized) rig.go(seatPose(aspect), 'seat', { ms: 900, lift: 0 });
    else if (resized || prior.view !== view || prior.leaned) rig.go(seatPose(aspect), 'seat', { ms: ms(900) });
  }, [rig, view, leaned, ready, aspect, introKey, claimIntro]);
  // Any click, scroll or key press during the intro skips straight to the chair.
  useEffect(() => {
    const skip = () => {
      if (!introActive.current) return;
      endScreenBoot();
      rig.finish(); rig.frame(0, camera);
      introActive.current = false; // also when a resize replaced the intro
    };
    const options = { capture: true, passive: true };
    ['pointerdown', 'wheel', 'keydown'].forEach(type => window.addEventListener(type, skip, options));
    return () => ['pointerdown', 'wheel', 'keydown'].forEach(type => window.removeEventListener(type, skip, options));
  }, [rig, camera, endScreenBoot]);
  useEffect(() => {
    const host = canvas.parentElement;
    const move = event => {
      if (event.pointerType !== 'mouse') return;
      lastMove.current = event;
      const rect = canvas.getBoundingClientRect();
      rig.point((event.clientX - rect.left) / rect.width * 2 - 1, 1 - (event.clientY - rect.top) / rect.height * 2);
    };
    const leave = () => { lastMove.current = null; rig.point(0, 0); };
    const press = event => { if (event.isPrimary && !event.button && !event.target.closest('.desk-projection-frame')) rig.press(event.clientX, event.clientY); };
    const drag = event => { if (event.isPrimary) rig.drag(event.clientX, event.clientY, canvas.clientWidth, canvas.clientHeight); };
    const release = event => { if (event.isPrimary) rig.release(); };
    const blur = () => { rig.release(); leave(); };
    const listeners = [[host, 'pointermove', move], [host, 'pointerleave', leave], [host, 'pointerdown', press], [window, 'pointermove', drag], [window, 'pointerup', release], [window, 'pointercancel', release], [window, 'blur', blur]];
    listeners.forEach(([node, type, listener]) => node.addEventListener(type, listener, { passive: true }));
    return () => listeners.forEach(([node, type, listener]) => node.removeEventListener(type, listener));
  }, [rig, canvas]);
  useFrame((state, delta) => {
    const moving = rig.frame(delta, camera);
    if (moving) state.invalidate();
    // The view eased under a still mouse: name what is under it now.
    else if (wasMoving.current && lastMove.current && !rig.pressed && view === 'desk') handlers.onPointerMove(lastMove.current);
    wasMoving.current = moving;
  });
  return <PerspectiveCamera makeDefault fov={47} />;
}

// Requests ~30 frames a second only while ambient motion is active; otherwise the demand-rendered scene sleeps.
// After 10 s without a pointer move, press, wheel or key it stops asking; everything keeps its place and goes on from there at the next one.
// Driven by requestAnimationFrame so frames land on display refreshes (a timer drifts against vsync and judders).
const REST_MS = 10000;
function AmbientDriver({ active }) {
  const invalidate = useThree(state => state.invalidate);
  useEffect(() => {
    if (!active) return undefined;
    let id = 0, last = 0, touched = performance.now();
    const tick = now => {
      if (now - touched > REST_MS) { id = 0; return; }
      // 2 ms slack: on a 60 Hz display every second refresh qualifies instead of alternating 2 and 3.
      if (now - last >= 31) { last = now; invalidate(); }
      id = requestAnimationFrame(tick);
    };
    const wake = () => { touched = performance.now(); id ||= requestAnimationFrame(tick); };
    const inputs = ['pointermove', 'pointerdown', 'wheel', 'keydown'], options = { capture: true, passive: true };
    wake();
    inputs.forEach(type => window.addEventListener(type, wake, options));
    return () => { cancelAnimationFrame(id); inputs.forEach(type => window.removeEventListener(type, wake, options)); };
  }, [active, invalidate]);
  // Mounted before everything that moves, so it takes the time asleep off the room clock before they read it: no jump on waking.
  useFrame(({ clock }, delta) => { if (delta > 0.5) clock.elapsedTime -= delta; });
  return null;
}

// Redrawing the shadows is the costliest part of a frame and almost nothing in the room moves, so they are redrawn only when
// the room changes; the slight sway of the plant and polaroids leaves its shadow still.
function ShadowRefresh({ changeKey }) {
  const gl = useThree(state => state.gl);
  const invalidate = useThree(state => state.invalidate);
  useLayoutEffect(() => {
    gl.shadowMap.autoUpdate = false;
    return () => { gl.shadowMap.autoUpdate = true; };
  }, [gl]);
  useEffect(() => { gl.shadowMap.needsUpdate = true; invalidate(); }, [gl, invalidate, changeKey]);
  return null;
}

// Slow machines step down once each: 1x pixel ratio, 0.75x, then no ambient motion. None of the
// steps recompiles shaders (switching shadows off did, freezing for seconds on exactly these machines).
// Measured only on ambient frames, whose ~33 ms cadence is known; a median above 45 ms over 20 frames means the machine
// cannot keep up. Reaching the last step means it was still slow at every lighter level.
const QUALITY_STEPS = 3;
function AdaptiveQuality({ active, onLevel }) {
  const setDpr = useThree(state => state.setDpr);
  const invalidate = useThree(state => state.invalidate);
  const samples = useRef([]);
  const level = useRef(0);
  useFrame((_, delta) => {
    if (!active || level.current >= QUALITY_STEPS) { samples.current.length = 0; return; }
    if (delta > 5) return; // the room rested; not a slow frame
    samples.current.push(delta);
    if (samples.current.length < 20) return;
    const median = samples.current.sort((a, b) => a - b)[10];
    samples.current.length = 0;
    if (median <= 0.045) return;
    level.current += 1;
    if (level.current === 1) setDpr(1);
    if (level.current === 2) setDpr(0.75);
    onLevel(level.current);
    invalidate();
  });
  return null;
}

function usePageVisible() {
  const [visible, setVisible] = useState(() => document.visibilityState !== 'hidden');
  useEffect(() => {
    const update = () => setVisible(document.visibilityState !== 'hidden');
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);
  return visible;
}

// Mounts only after every suspended desk asset (e.g. the photo texture) has loaded. Shaders are compiled and
// textures uploaded behind the loading panel, so the first frames and first camera turns do not stall on them.
// Shaders are compiled with the optional lamp/fairy lights both on and off, so switching them later reuses programs.
function SceneReady({ onReady }) {
  const gl = useThree(state => state.gl);
  const scene = useThree(state => state.scene);
  const camera = useThree(state => state.camera);
  useEffect(() => {
    let cancelled = false;
    scene.traverse(node => [node.material].flat().forEach(material => {
      if (material) Object.values(material).forEach(value => { if (value?.isTexture) gl.initTexture(value); });
    }));
    const optional = [];
    scene.traverse(node => { if (node.userData.optionalLight) optional.push([node, node.visible]); });
    const compile = async () => {
      for (const on of [true, false]) {
        optional.forEach(([light]) => { light.visible = on; });
        await gl.compileAsync(scene, camera);
        if (cancelled) return;
        // compileAsync skips the shadow passes' own shaders, so draw each state once with its shadows.
        gl.shadowMap.needsUpdate = true;
        gl.render(scene, camera);
      }
    };
    compile().catch(() => {}).finally(() => {
      optional.forEach(([light, visible]) => { light.visible = visible; });
      if (!cancelled) onReady();
    });
    return () => { cancelled = true; };
  }, [gl, scene, camera, onReady]);
  return null;
}

function readPalette() {
  return {
    world: readColor('--desk-world', '#292a27'),
    wall: readColor('--desk-wall', '#3b3c35'),
    wainscot: readColor('--desk-wainscot'), trim: readColor('--desk-trim'),
    floor: readColor('--desk-floor'), floorAlternate: readColor('--desk-floor-alternate'),
    landFar: readColor('--desk-land-far'), landNear: readColor('--desk-land-near'), leafLight: readColor('--desk-leaf-light'),
    skyDusk: readColor('--desk-sky-dusk'),
    board: readColor('--desk-board', '#544136'),
    frame: readColor('--desk-frame', '#393936'), shade: readColor('--desk-shade'),
    objectDark: readColor('--desk-object-dark', '#1a1b1a'),
    hawasTop: readColor('--desk-hawas-top'), hawasBlue: readColor('--desk-hawas-blue'), hawasBase: readColor('--desk-hawas-base'),
    hawasCap: readColor('--desk-hawas-cap'), hawasInk: readColor('--desk-hawas-ink'),
    fragranceStone: readColor('--desk-fragrance-stone'), fragranceBrown: readColor('--desk-fragrance-brown'), fragranceGold: readColor('--desk-fragrance-gold'),
    fragranceRed: readColor('--desk-fragrance-red'), fragranceSilver: readColor('--desk-fragrance-silver'),
    fragranceRedDeep: readColor('--desk-fragrance-red-deep'), fragranceWine: readColor('--desk-fragrance-wine'), fragranceInk: readColor('--desk-fragrance-ink'),
    screen: readColor('--desk-screen', '#151617'),
    key: readColor('--desk-key', '#202125'),
    accent: readColor('--desk-accent', '#ad7852'),
    paper: readColor('--desk-paper', '#f0e9df'),
    hardwareBlack: readColor('--desk-hardware-black', '#151619'),
    hardwareEdge: readColor('--desk-hardware-edge', '#303237'),
    displayGlass: readColor('--desk-display-glass', '#11151b'),
    purpleLed: readColor('--desk-purple-led', '#8e47e6'),
    keyLegend: readColor('--desk-key-legend', '#aaa1ba'),
    retroShell: readColor('--desk-retro-shell'), retroEdge: readColor('--desk-retro-edge'),
    retroKey: readColor('--desk-retro-key'), retroRecess: readColor('--desk-retro-recess'), keyGrey: readColor('--desk-key-grey'),
    noteYellow: readColor('--desk-note-yellow'), noteGreen: readColor('--desk-note-green'),
    noteInk: readColor('--desk-note-ink'), badge: readColor('--desk-badge'), led: readColor('--desk-led'),
    lamp: readColor('--desk-lamp'), mug: readColor('--desk-mug'), coffee: readColor('--desk-coffee'),
    curtain: readColor('--desk-curtain'), curtainRod: readColor('--desk-curtain-rod'), plant: readColor('--desk-plant'), pot: readColor('--desk-pot'),
    rug: readColor('--desk-rug'), rugEdge: readColor('--desk-rug-edge'), cork: readColor('--desk-cork'), pin: readColor('--desk-pin'),
    books: [readColor('--desk-book-a'), readColor('--desk-book-b'), readColor('--desk-book-c')],
    daylight: readColor('--desk-daylight'), keyLight: readColor('--desk-key-light'), frontLight: readColor('--desk-front-light'),
    sunLight: readColor('--desk-sun-light'), lampLight: readColor('--desk-lamp-light'),
    bulbLight: readColor('--desk-bulb-light'), screenLight: readColor('--desk-screen-light'),
    fairyBulb: readColor('--desk-fairy-bulb'), fairyWire: readColor('--desk-fairy-wire'),
    catFur: readColor('--desk-cat-fur', '#141414'), catEye: readColor('--desk-cat-eye', '#f2d23c'), catPink: readColor('--desk-cat-pink', '#d98a96')
  };
}

export default function DeskScene({ view, leaned, onLean, theme, reducedMotion, onOpenDesktop, onOpenApp, onOpenResume, toggleTheme, onBackToDesk, onSceneFailure, onLoading, onReady, onStruggling }) {
  const contextLostCleanup = useRef(null);
  const [rig] = useState(() => createDeskCamera(() => invalidate()));
  const [sceneEvents] = useState(() => desktopSceneEvents(rig));
  const screenPortal = useRef(null);
  const [ready, setReady] = useState(false);
  const markReady = useCallback(() => { setReady(true); onReady(); }, [onReady]);
  // Decor follows the desk's first commit by a frame; a transition keeps the desk shown while decor textures load.
  const [decor, setDecor] = useState(false);
  const mountDecor = useCallback(() => {
    const id = requestAnimationFrame(() => startTransition(() => setDecor(true)));
    return () => cancelAnimationFrame(id);
  }, []);
  useLayoutEffect(() => { onLoading(); }, [onLoading]);
  const ContextBridge = useContextBridge(DesktopWorkspaceContext, ModalContext, RetroOSContext);
  // Read after ThemeProvider's layout effect has switched data-theme, so the room never shows the previous theme's colors.
  const [palette, setPalette] = useState(readPalette);
  useEffect(() => {
    setPalette(current => { const next = readPalette(); return JSON.stringify(next) === JSON.stringify(current) ? current : next; });
  }, [theme]);
  const motionReduced = Boolean(reducedMotion);
  const pageVisible = usePageVisible();
  const [qualityLevel, setQualityLevel] = useState(0);
  useEffect(() => { if (qualityLevel >= QUALITY_STEPS) onStruggling?.(); }, [qualityLevel, onStruggling]);
  const animate = ready && view === 'desk' && !motionReduced && pageVisible && qualityLevel < QUALITY_STEPS;
  // The desk clock ticks softly while the whole room is in view.
  const { playSound, warmLamp, monitorOn } = useRetroOS();
  useEffect(() => {
    if (!ready || view !== 'desk' || !pageVisible) return undefined;
    const id = window.setInterval(() => playSound('tick'), 1000);
    return () => window.clearInterval(id);
  }, [ready, view, pageVisible, playSound]);

  useEffect(() => () => contextLostCleanup.current?.(), []);

  return (
    <>
    <Canvas
      className="desk-canvas"
      dpr={[0.75, 1.25]}
      frameloop="demand"
      events={sceneEvents}
      shadows
      gl={{ antialias: (window.devicePixelRatio || 1) < 1.5, alpha: false, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        screenPortal.current = gl.domElement.parentNode;
        const onContextLost = event => { event.preventDefault(); onSceneFailure(); };
        gl.domElement.addEventListener('webglcontextlost', onContextLost);
        contextLostCleanup.current = () => gl.domElement.removeEventListener('webglcontextlost', onContextLost);
        gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
      }}
    >
      <ContextBridge>
        <color attach="background" args={[palette.world]} />
        <RoomLights theme={theme} colors={palette} lampOn={warmLamp} monitorOn={monitorOn} />
        <AmbientDriver active={animate} />
        <AdaptiveQuality active={animate} onLevel={setQualityLevel} />
        <ShadowRefresh changeKey={[ready, theme, view, animate, warmLamp].join('|')} />
        <DeskCamera rig={rig} view={view} leaned={leaned} ready={ready} reducedMotion={motionReduced} />
        <Suspense fallback={null}>
          <RoomSurfacesProvider><DeskObjects rig={rig} view={view} leaned={leaned} onLean={onLean} animate={animate} onOpenDesktop={onOpenDesktop} onBackToDesk={onBackToDesk} onOpenApp={onOpenApp} colors={palette} decor={decor} onBaseMounted={mountDecor} /></RoomSurfacesProvider>
          {decor && <SceneReady onReady={markReady} />}
        </Suspense>
        <ScreenProjection view={view} theme={theme} onOpenResume={onOpenResume} toggleTheme={toggleTheme} onBackToDesk={onBackToDesk} ContextBridge={ContextBridge} portal={screenPortal} />
      </ContextBridge>
    </Canvas>
    </>
  );
}

export class DeskSceneBoundary extends React.Component {
  constructor(props) { super(props); this.state = { failed: false }; }
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error) { this.props.onError?.(error); }
  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}
