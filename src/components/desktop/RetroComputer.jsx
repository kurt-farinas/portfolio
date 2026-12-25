import React, { useLayoutEffect, useMemo, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import { AdditiveBlending, DoubleSide, Object3D, ShaderChunk } from 'three';
import { useRetroOS } from '../../context/RetroOSContext';
import MergeStatic from './MergeStatic';
import { ObjectMaterial } from './roomMaterials';
import { useDrawing, useShapes } from './deskObjectParts';
import { KEYBOARD_DEPTH, KEYBOARD_WIDTH, KEYS, keyHeight, keyTilt, keyboardShapes, spreadCaps } from './keyboardShapes';
import { MONITOR_CHIN_Y, MONITOR_FRONT_Z, monitorShapes } from './monitorShapes';
import { mouseShapes } from './mouseShapes';

function StickyNote({ label, color, position, rotation, colors, onClick }) {
  const texture = useDrawing(256, 256, context => {
    context.fillStyle = color; context.fillRect(0, 0, 256, 256);
    // One large label stays legible from the overview; the hover tooltip names the action.
    context.fillStyle = colors.noteInk; context.font = '700 46px monospace'; context.textAlign = 'center'; context.textBaseline = 'middle';
    context.fillText(label, 128, 128);
  }, [label, color, colors.noteInk]);
  return <mesh position={position} rotation={rotation} userData={{ label }} onClick={event => { event.stopPropagation(); onClick(); }}><planeGeometry args={[0.68, 0.66]} /><meshBasicMaterial map={texture} toneMapped={false} /></mesh>;
}

// The glass is lit by the reflection alone, so the lamps leave no spots on the desktop picture and cost nothing here.
const REFLECT_ONLY = ShaderChunk.lights_fragment_begin.replace(/#pragma unroll_loop_start[\s\S]*?#pragma unroll_loop_end/g, '');
const reflectOnly = shader => { shader.fragmentShader = shader.fragmentShader.replace('#include <lights_fragment_begin>', REFLECT_ONLY); };

export function RetroMonitor({ colors, onOpenDesktop, onOpenApp }) {
  const { monitorOn, togglePower } = useRetroOS();
  const shapes = useShapes(monitorShapes);
  const plate = useDrawing(256, 56, (context, width, height) => {
    context.fillStyle = colors.fragranceSilver; context.fillRect(0, 0, width, height);
    context.fillStyle = colors.noteInk; context.font = '700 40px Tahoma, Arial, sans-serif'; context.textAlign = 'center'; context.textBaseline = 'middle';
    context.fillText('Kurt-OS', width / 2, height * 0.54);
  }, [colors.fragranceSilver, colors.noteInk]);
  return <MergeStatic deps={[colors, monitorOn]}><group onClick={event => { event.stopPropagation(); onOpenDesktop(); }}>
    <mesh geometry={shapes.shell}><ObjectMaterial color={colors.retroShell} grain={0.35} /></mesh>
    <mesh geometry={shapes.panel}><ObjectMaterial color={colors.retroEdge} /></mesh>
    <mesh geometry={shapes.buttons}><ObjectMaterial color={colors.retroEdge} /></mesh>
    <mesh geometry={shapes.plate}><ObjectMaterial color={colors.fragranceSilver} /></mesh>
    <mesh geometry={shapes.mask}><ObjectMaterial color={colors.objectDark} roughness={0.35} /></mesh>
    <mesh geometry={shapes.dark}><ObjectMaterial color={colors.objectDark} roughness={0.8} /></mesh>
    <mesh position={[-1.98, MONITOR_CHIN_Y, MONITOR_FRONT_Z + 0.0125]}><planeGeometry args={[0.43, 0.094]} /><ObjectMaterial map={plate} roughness={0.35} /></mesh>
    <mesh geometry={shapes.power} userData={{ label: 'Monitor power' }} onClick={event => { event.stopPropagation(); togglePower(); }}><ObjectMaterial color={colors.retroEdge} /></mesh>
    <mesh position={[1.73, MONITOR_CHIN_Y, MONITOR_FRONT_Z + 0.004]}><sphereGeometry args={[0.018, 14, 10]} /><meshStandardMaterial color={monitorOn ? colors.led : colors.retroRecess} emissive={monitorOn ? colors.led : colors.retroRecess} emissiveIntensity={monitorOn ? 1 : 0} /></mesh>
    <mesh geometry={shapes.glass} raycast={() => null}><ObjectMaterial color="black" roughness={0.1} shine={0.38} transparent blending={AdditiveBlending} depthWrite={false} onBeforeCompile={reflectOnly} /></mesh>
    <StickyNote label="Projects" color={colors.noteYellow} position={[2.74, 2.94, MONITOR_FRONT_Z + 0.015]} rotation={[0, 0, -0.09]} colors={colors} onClick={() => onOpenApp('projects')} />
    <StickyNote label="Contact" color={colors.noteGreen} position={[-2.64, 1.64, MONITOR_FRONT_Z + 0.015]} rotation={[0, 0, 0.1]} colors={colors} onClick={() => onOpenApp('contact')} />
  </group></MergeStatic>;
}

// Every key's colour and letters on one picture, laid over the board from above.
const LETTERS = [1024, Math.round(1024 * KEYBOARD_DEPTH / KEYBOARD_WIDTH)];
function drawLetters(context, colors) {
  const scale = LETTERS[0] / KEYBOARD_WIDTH;
  context.fillStyle = colors.retroKey; context.fillRect(0, 0, ...LETTERS); context.textBaseline = 'middle';
  for (const { label, x, z, width, depth, grey } of KEYS) {
    const left = (x + KEYBOARD_WIDTH / 2 - width / 2) * scale, middle = (z + KEYBOARD_DEPTH / 2) * scale;
    if (grey) { context.fillStyle = colors.keyGrey; context.fillRect(left - 1, middle - depth * scale / 2 - 1, width * scale + 2, depth * scale + 2); }
    context.fillStyle = colors.noteInk;
    const [upper, lower] = label === '||\\' ? ['|', '\\'] : label.length > 2 ? label.split('|') : [label];
    if (lower) { context.font = '600 11px Arial'; context.fillText(upper, left + 9, middle - 10); context.fillText(lower, left + 9, middle + 3); }
    else { context.font = label.length === 1 ? '600 15px Arial' : '500 9px Arial'; context.fillText(label, left + (label.length === 1 ? 9 : 8), middle - 7, width * scale - 13); }
  }
}

export function RetroKeyboard({ colors, onOpenProjects }) {
  const { pressedKey } = useRetroOS();
  const invalidate = useThree(state => state.invalidate);
  const shapes = useShapes(keyboardShapes);
  const letters = useDrawing(...LETTERS, context => drawLetters(context, colors), [colors.retroKey, colors.keyGrey, colors.noteInk]);
  const caps = useRef(null);
  const place = useMemo(() => new Object3D(), []);
  useLayoutEffect(() => {
    KEYS.forEach((key, i) => {
      place.position.set(key.x, keyHeight(key, pressedKey), key.z);
      place.rotation.x = keyTilt(key);
      place.updateMatrix();
      caps.current.setMatrixAt(i, place.matrix);
    });
    caps.current.instanceMatrix.needsUpdate = true;
    invalidate();
  }, [pressedKey, place, invalidate]);
  return <group position={[0, 0.802, 1.28]} userData={{ label: 'Projects' }} onClick={event => { event.stopPropagation(); onOpenProjects(); }}>
    <MergeStatic deps={[colors]}>
      <mesh geometry={shapes.case}><ObjectMaterial color={colors.retroShell} grain={0.35} /></mesh>
    </MergeStatic>
    <mesh geometry={shapes.under}><meshStandardMaterial color={colors.retroRecess} roughness={0.9} /></mesh>
    <mesh geometry={shapes.lights}><meshStandardMaterial color={colors.led} emissive={colors.led} emissiveIntensity={0.5} /></mesh>
    {/* shortcut: a wide key casts the shadow of a one-unit key, which the case around it hides; give it its own depth shader if a board without a case comes. */}
    <instancedMesh ref={caps} args={[shapes.cap, undefined, KEYS.length]}><ObjectMaterial map={letters} roughness={0.55} onBeforeCompile={spreadCaps} /></instancedMesh>
  </group>;
}

export function RetroMouse({ colors, onOpenProjects }) {
  const shapes = useShapes(mouseShapes);
  // The gap round the two buttons, with a light edge below it.
  const shell = useDrawing(256, 320, (context, width, height) => {
    const across = lift => { context.beginPath(); context.moveTo(0, height * (0.27 + lift)); context.quadraticCurveTo(width / 2, height * (0.24 + lift), width, height * (0.27 + lift)); context.stroke(); };
    context.fillStyle = colors.retroShell; context.fillRect(0, 0, width, height);
    context.strokeStyle = colors.retroRecess; context.lineWidth = 3; across(0);
    context.beginPath(); context.moveTo(width / 2, 0); context.lineTo(width / 2, height * 0.255); context.stroke();
    context.strokeStyle = colors.retroKey; context.lineWidth = 1.5; across(0.009);
  }, [colors.retroShell, colors.retroRecess, colors.retroKey]);
  return <group position={[2.14, 0.796, 1.25]} rotation={[0, -0.25, 0]} userData={{ label: 'Projects' }} onClick={event => { event.stopPropagation(); onOpenProjects(); }}>
    <mesh geometry={shapes.shell}><ObjectMaterial map={shell} /></mesh>
    <mesh geometry={shapes.skirt}><ObjectMaterial color={colors.retroEdge} roughness={0.6} side={DoubleSide} /></mesh>
    <mesh geometry={shapes.cord}><ObjectMaterial color={colors.retroEdge} roughness={0.6} /></mesh>
  </group>;
}
