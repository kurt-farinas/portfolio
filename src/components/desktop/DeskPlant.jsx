import React, { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { CatmullRomCurve3, Color, DoubleSide, Object3D, PlaneGeometry, TubeGeometry, Vector3 } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import MergeStatic from './MergeStatic';

const STEMS = 9, LEAVES_PER_STEM = 11;
const noRaycast = () => null;

// A pointed leaf, 1 unit long, folded along its middle and bending over towards the tip.
function leafGeometry() {
  const geometry = new PlaneGeometry(1, 1, 4, 5);
  const position = geometry.attributes.position;
  for (let i = 0; i < position.count; i += 1) {
    const along = position.getY(i) + 0.5, side = position.getX(i);
    const width = Math.sin(Math.PI * along ** 0.75) * 0.5;
    position.setXYZ(i, side * width, along, Math.abs(side) * width * 0.35 - along * along * 0.35);
  }
  geometry.computeVertexNormals();
  return geometry;
}

// The same plant every time: a fixed seed places nine stems and the leaves along them. Heights count from the soil.
export function growPlant() {
  let seed = 11;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const stems = [], leaves = [];
  const leaf = new Object3D();
  for (let i = 0; i < STEMS; i += 1) {
    const turn = i * 2.4, height = 0.55 + random() * 0.75, reach = 0.12 + random() * 0.42;
    const point = (out, up) => new Vector3(Math.cos(turn) * out, up, Math.sin(turn) * out);
    const curve = new CatmullRomCurve3([point(0.04, -0.04), point(reach * 0.4, height * 0.55), point(reach, height)]);
    stems.push(new TubeGeometry(curve, 8, 0.012, 5));
    for (let k = 3; k < 3 + LEAVES_PER_STEM; k += 1) {
      const along = k / 13, size = 0.2 + random() * 0.12;
      leaf.position.copy(curve.getPoint(along));
      leaf.rotation.set(0, 0, 0);
      leaf.rotateY(turn + k * 2.4);
      leaf.rotateX(0.9 + (1 - along) * 0.5 + random() * 0.3);
      leaf.scale.set(size * 0.85, size, size);
      leaf.updateMatrix();
      leaves.push({ matrix: leaf.matrix.clone(), tone: random() });
    }
  }
  const stem = mergeGeometries(stems);
  stems.forEach(geometry => geometry.dispose());
  return { stem, leaves };
}

// Decoration only: the pointer looks through the leaves. The pot stands still; stems and leaves sway together.
export default function DeskPlant({ colors, animate }) {
  const sway = useRef(null);
  const mesh = useRef(null);
  const plant = useMemo(() => ({ ...growPlant(), leaf: leafGeometry() }), []);
  useEffect(() => () => { plant.stem.dispose(); plant.leaf.dispose(); }, [plant]);
  useLayoutEffect(() => {
    const dark = new Color(colors.plant).multiplyScalar(0.45), light = new Color(colors.leafLight), color = new Color();
    plant.leaves.forEach(({ matrix, tone }, i) => { mesh.current.setMatrixAt(i, matrix); mesh.current.setColorAt(i, color.lerpColors(dark, light, tone * 0.6)); });
    mesh.current.instanceMatrix.needsUpdate = true;
    mesh.current.instanceColor.needsUpdate = true;
    mesh.current.computeBoundingSphere();
  }, [plant, colors]);
  useFrame(({ clock }) => {
    if (animate && sway.current) sway.current.rotation.z = Math.sin(clock.getElapsedTime() * 0.5) * 0.03;
  });
  return <group position={[-5.3, 0.78, -2.5]}>
    <MergeStatic deps={[colors]}>
      <mesh position={[0, 0.2, 0]}><cylinderGeometry args={[0.28, 0.22, 0.4, 24]} /><meshStandardMaterial color={colors.pot} roughness={0.8} /></mesh>
      <mesh position={[0, 0.39, 0]}><cylinderGeometry args={[0.25, 0.25, 0.02, 24]} /><meshStandardMaterial color={colors.coffee} roughness={1} /></mesh>
    </MergeStatic>
    <group ref={sway} position={[0, 0.4, 0]}>
      <mesh geometry={plant.stem} raycast={noRaycast}><meshStandardMaterial color={colors.board} roughness={0.9} /></mesh>
      <instancedMesh ref={mesh} args={[plant.leaf, undefined, plant.leaves.length]} raycast={noRaycast}><meshStandardMaterial roughness={0.5} side={DoubleSide} /><meshDepthMaterial attach="customDepthMaterial" /></instancedMesh>
    </group>
  </group>;
}
