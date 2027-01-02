import React, { useContext, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useAsk } from '../common/AskOverlay';
import { DesktopWorkspaceContext } from '../../context/DesktopWorkspaceContext';
import MergeStatic from './MergeStatic';
import { ObjectMaterial } from './roomMaterials';

const WOBBLE_SECONDS = 0.6;

// How far the duck leans to one side, in radians, a moment after a click: three swings a second that die out.
export function duckWobble(elapsed, still) {
  if (still || elapsed < 0 || elapsed >= WOBBLE_SECONDS) return { tilt: 0 };
  return { tilt: 0.18 * Math.sin(2 * Math.PI * 3 * elapsed) * (1 - elapsed / WOBBLE_SECONDS) };
}

function readColor(name, fallback) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

// The rubber debugging duck in round glasses on top of the monitor; clicking it makes it wobble and opens the Ask the Duck prank.
export default function RubberDuck({ colors, onPress }) {
  const { openAsk } = useAsk();
  const { reducedMotion } = useContext(DesktopWorkspaceContext);
  const invalidate = useThree(state => state.invalidate);
  const owner = useRef(null);
  const start = useRef(-1);
  useFrame(() => {
    if (start.current < 0 || !owner.current) return;
    const elapsed = (performance.now() - start.current) / 1000;
    if (elapsed >= WOBBLE_SECONDS) start.current = -1;
    owner.current.rotation.z = duckWobble(elapsed, reducedMotion).tilt;
    invalidate();
  });
  const press = event => {
    if (!reducedMotion && start.current < 0) { start.current = performance.now(); invalidate(); }
    onPress(event, openAsk);
  };
  // three.js calls this before it tests the duck's meshes: the pointer meets the duck at rest, so the second press of a double-click cannot miss a swinging one.
  // The next frame tilts it again before drawing.
  const atRest = () => { owner.current.rotation.z = 0; owner.current.updateMatrixWorld(); };
  // The palette object changes with the theme, so re-read the duck tokens alongside it.
  const duck = useMemo(() => ({ body: readColor('--desk-duck', '#e3a52e'), beak: readColor('--desk-duck-beak', '#c9682a') }), [colors]);
  // The same moulded plastic as the monitor, and no glow, so the room's light and shade fall on it. Honey, because warm light turns plain yellow olive.
  const body = <ObjectMaterial color={duck.body} roughness={0.42} shine={0.7} grain={0.25} />;
  const beak = <ObjectMaterial color={duck.beak} roughness={0.42} shine={0.7} grain={0.25} />;
  const ink = <meshStandardMaterial color={colors.noteInk} roughness={0.3} />;
  return <MergeStatic deps={[colors, duck]} freeze={false}>
    <group ref={owner} position={[1.7, 4.07, -1.3]} rotation={[0, 0.35, 0]} userData={{ label: 'Ask the duck' }} onClick={press} raycast={atRest}>
      <group scale={1.15}>
        <mesh position={[0, 0.13, -0.02]} scale={[1, 0.62, 1.3]}><sphereGeometry args={[0.2, 32, 20]} />{body}</mesh>
        <mesh position={[0, 0.16, 0.1]} scale={[1, 0.9, 1]}><sphereGeometry args={[0.14, 24, 16]} />{body}</mesh>
        <mesh position={[0, 0.24, -0.29]} rotation={[-0.6, 0, 0]}><coneGeometry args={[0.1, 0.22, 20]} />{body}</mesh>
        <mesh position={[0, 0.37, 0.07]}><sphereGeometry args={[0.125, 32, 20]} />{body}</mesh>
        <mesh position={[0, 0.35, 0.2]} scale={[1.25, 0.32, 1.1]}><sphereGeometry args={[0.07, 24, 16]} />{beak}</mesh>
        <mesh position={[0, 0.325, 0.19]} scale={[1.1, 0.28, 0.9]}><sphereGeometry args={[0.055, 24, 16]} />{beak}</mesh>
        {[-1, 1].map(side => <React.Fragment key={side}>
          <mesh position={[side * 0.17, 0.17, -0.05]} rotation={[0.2, 0, side * 0.12]} scale={[0.3, 0.6, 1.5]}><sphereGeometry args={[0.09, 24, 16]} />{body}</mesh>
          <mesh position={[side * 0.06, 0.4, 0.17]}><sphereGeometry args={[0.02, 12, 10]} />{ink}</mesh>
          {/* The glint keeps the material's own white. */}
          <mesh position={[side * 0.055, 0.41, 0.188]}><sphereGeometry args={[0.007, 8, 6]} /><meshStandardMaterial /></mesh>
          <mesh position={[side * 0.06, 0.4, 0.18]} rotation={[0, side * 0.5, 0]}><torusGeometry args={[0.034, 0.005, 8, 32]} />{ink}</mesh>
        </React.Fragment>)}
        <mesh position={[0, 0.405, 0.2]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.004, 0.004, 0.06, 8]} />{ink}</mesh>
      </group>
    </group>
  </MergeStatic>;
}
