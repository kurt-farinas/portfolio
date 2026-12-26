import React, { useEffect, useMemo } from 'react';
import { useLoader } from '@react-three/fiber';
import { BufferGeometry, Float32BufferAttribute } from 'three';
import { OptionalTextureLoader } from './roomMaterials';
import { SHADE_FILE } from './roomSurfaces';
import { FRAME_WOOD, WALL_FRAMES } from './wallWork';

// Where things touch. at = centre in the room, size = the dark core, soft = how far the edge fades out, dark = strength.
// turn follows the object's own rotation; wall shades stand upright behind an object instead of lying under it.
const DESK = 0.782, MAT = 0.803, FLOOR = -1.468;
const SHADES = [
  { at: [0, DESK, -1.55], size: [4.7, 1.3], soft: 0.5, dark: 0.75 }, // monitor
  { at: [0, MAT, 1.28], size: [3.2, 1.12], soft: 0.2, dark: 0.7 }, // keyboard
  { at: [2.14, 0.798, 1.25], size: [0.36, 0.66], soft: 0.14, dark: 0.75, turn: -0.25 }, // mouse
  { at: [-4.4, DESK, -0.8], size: [0.5, 0.5], soft: 0.4, dark: 0.7 }, // lamp foot
  { at: [-5.3, DESK, -2.5], size: [0.2, 0.2], soft: 0.4, dark: 0.8 }, // plant pot
  { at: [3.55, DESK, 1.65], size: [0.45, 0.45], soft: 0.27, dark: 0.7 }, // coaster
  { at: [3.55, 0.8115, 1.65], size: [0.22, 0.22], soft: 0.2, dark: 0.7 }, // mug
  { at: [3.05, DESK, -1.15], size: [0.4, 0.4], soft: 0.27, dark: 0.7 }, // microphone
  { at: [3.65, DESK, -2.5], size: [1.1, 0.65], soft: 0.27, dark: 0.7, turn: -0.35 }, // printer
  { at: [-2.3, DESK, 0.75], size: [0.55, 0.18], soft: 0.2, dark: 0.7, turn: 0.35 }, // clock
  { at: [-2.7, DESK, 1.9], size: [0.76, 1], soft: 0.15, dark: 0.6, turn: 0.12 }, // notebook
  { at: [4.65, DESK, 0.05], size: [2.1, 0.85], soft: 0.27, dark: 0.7 }, // fragrance tray
  ...[-0.78, -0.26, 0.26, 0.78].map((x, i) => ({ at: [4.65 + x, 0.853, i % 2 ? -0.03 : 0.13], size: [0.36, 0.18], soft: 0.13, dark: 0.7 })), // bottles
  ...[[-4.8, -2.2], [4.8, -2.2], [-4.8, 2.1], [4.8, 2.1]].map(([x, z]) => ({ at: [x, FLOOR, z], size: [0.2, 0.2], soft: 0.42, dark: 0.75 })), // desk legs
  { at: [0, -1.49, -4.8], size: [40, 0.1], soft: 0.8, dark: 0.45 }, // floor along the wall
  { at: [0, -1.4, -4.934], size: [40, 0.1], soft: 0.6, dark: 0.35, wall: true }, // wall along the floor
  { at: [-6, 1.5, -4.995], size: [4.5, 0.15], soft: 0.55, dark: 0.55, wall: true }, // shelf
  ...WALL_FRAMES.map(({ at: [x, y], size }) => ({ at: [x, y - 0.03, -4.995], size: size.map(length => length + FRAME_WOOD * 2), soft: 0.18, dark: 0.42, wall: true })), // framed work
  { at: [5.2, 4.72, -4.995], size: [3.7, 2.5], soft: 0.35, dark: 0.45, wall: true } // window and curtains
];

// One mesh for every shade: each is a 3 by 3 grid whose rim keeps the same width while its middle stretches.
export function shadeGeometry(shades) {
  const position = [], uv = [], color = [], index = [];
  shades.forEach(({ at: [x, y, z], size, soft, dark, turn = 0, wall = false }) => {
    const first = position.length / 3;
    const [across, along] = size.map(length => [-length / 2 - soft, -length / 2, length / 2, length / 2 + soft]);
    along.forEach((v, row) => across.forEach((u, column) => {
      if (wall) position.push(x + u, y + v, z);
      else position.push(x + u * Math.cos(turn) - v * Math.sin(turn), y, z - u * Math.sin(turn) - v * Math.cos(turn));
      uv.push([0, 0.5, 0.5, 1][column], [0, 0.5, 0.5, 1][row]);
      color.push(1, 1, 1, dark);
      if (row < 3 && column < 3) {
        const a = first + row * 4 + column;
        index.push(a, a + 1, a + 5, a, a + 5, a + 4);
      }
    }));
  });
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(position, 3));
  geometry.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  geometry.setAttribute('color', new Float32BufferAttribute(color, 4));
  geometry.setIndex(index);
  return geometry;
}

// Lies over any light and theme, casts no shadow, takes no clicks. Without its picture there is no shade at all.
export default function SoftShade({ colors }) {
  const spot = useLoader(OptionalTextureLoader, SHADE_FILE);
  const geometry = useMemo(() => shadeGeometry(SHADES), []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => () => spot?.dispose(), [spot]);
  if (!spot) return null;
  return <mesh geometry={geometry} raycast={() => null} renderOrder={-1}><meshBasicMaterial color={colors.shade} alphaMap={spot} vertexColors transparent depthWrite={false} /></mesh>;
}
