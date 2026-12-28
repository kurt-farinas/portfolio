import React, { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { CatmullRomCurve3, Color, MeshStandardMaterial, Object3D, Vector3, TextureLoader } from 'three';
import { snapshotsDeckData } from '../../data/projectData';
import { STRING_PHOTOS } from '../../data/stringPhotos';
import fitTexture from './fitTexture';

// One long string of warm fairy lights across the back wall, over the framed work, with After Hours photos pegged on as polaroids.
// It sags clear of the frames, the monitor and the window.
const WALL_Z = -4.88;
const CURVE = new CatmullRomCurve3([[-10.4, 7], [-8.7, 6.45], [-7, 6.95], [-5.2, 6.3], [-3.2, 6.55], [-1.7, 5.95], [-0.2, 6.3], [1.3, 5.9], [3, 6.75]].map(([x, y]) => new Vector3(x, y, WALL_Z)));
const BULB_COUNT = 44;
const BULBS = Array.from({ length: BULB_COUNT }, (_, i) => CURVE.getPointAt((i + 0.5) / BULB_COUNT));
// The gym, a neon street, the gaming café, a castle and a lake.
const PHOTOS = STRING_PHOTOS.map(index => snapshotsDeckData[index]).filter(Boolean);
const PHOTO_AT = [0.565, 0.645, 0.73, 0.81, 0.89];
const TILT = [0.07, -0.05, 0.04, -0.08, 0.05];
// The glow of the bulbs on the wall, as x, y, strength. Three light the whole string: each one more costs every pixel of the room (standards/realtime-3d.md).
const GLOW_LIGHTS = [[-7.2, 5.9, 11], [-3.2, 5.6, 11], [0.4, 5.1, 12]];

// All bulbs are one instanced draw. Each bulb's glow (emissive colour x intensity) is its instance colour, applied
// to the emissive term only, so the result matches the former one-material-per-bulb look.
function bulbMaterial(color) {
  const material = new MeshStandardMaterial({ color, emissive: '#ffffff', roughness: 0.3 });
  material.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <color_fragment>', '')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance *= vColor.rgb;');
  };
  material.customProgramCacheKey = () => 'fairy-bulb';
  return material;
}

function Polaroid({ photo, texture, index, colors, animate, onOpen }) {
  const swing = useRef(null);
  const hovered = useRef(false);
  const anchor = CURVE.getPointAt(PHOTO_AT[index]);
  useFrame(({ clock }) => {
    if (!swing.current) return;
    const amount = hovered.current ? 0.09 : 0.025;
    swing.current.rotation.z = TILT[index] + (animate ? Math.sin(clock.getElapsedTime() * 1.1 + index * 1.9) * amount : 0);
  });
  return <group position={[anchor.x, anchor.y, WALL_Z + 0.03]}>
    <group ref={swing} rotation={[0, 0, TILT[index]]} userData={{ label: 'Photo: ' + photo.subtitle }}
      onPointerOver={() => { hovered.current = true; }} onPointerOut={() => { hovered.current = false; }}
      onClick={event => onOpen(photo, event)}>
      <mesh position={[0, -0.01, 0.02]}><boxGeometry args={[0.06, 0.14, 0.03]} /><meshStandardMaterial color={colors.accent} roughness={0.8} /></mesh>
      <mesh position={[0, -0.4, 0]}><boxGeometry args={[0.58, 0.7, 0.008]} /><meshStandardMaterial color={colors.paper} roughness={0.92} /></mesh>
      <mesh position={[0, -0.35, 0.006]}><planeGeometry args={[0.5, 0.5]} /><meshBasicMaterial map={texture} toneMapped={false} /></mesh>
    </group>
  </group>;
}

export default function FairyLights({ colors, animate, lit, onOpenPhoto }) {
  const sources = useLoader(TextureLoader, PHOTOS.map(photo => '/optimized/string' + photo.src + '.webp'));
  const textures = useMemo(() => sources.map(source => fitTexture(source, 512, 1)), [sources]);
  useEffect(() => () => textures.forEach(texture => texture.dispose()), [textures]);
  const wire = useMemo(() => CURVE, []);
  const bulbs = useRef(null);
  const material = useMemo(() => bulbMaterial(colors.fairyBulb), [colors.fairyBulb]);
  useEffect(() => () => material.dispose(), [material]);
  const glow = useMemo(() => new Color(), []);
  const setGlow = (i, intensity) => bulbs.current.setColorAt(i, glow.set(colors.fairyBulb).multiplyScalar(intensity));
  useLayoutEffect(() => {
    const dummy = new Object3D();
    BULBS.forEach((point, i) => {
      dummy.position.set(point.x, point.y - 0.04, point.z + 0.01); dummy.updateMatrix();
      bulbs.current.setMatrixAt(i, dummy.matrix);
      setGlow(i, lit ? 1.6 : 0.05);
    });
    bulbs.current.instanceMatrix.needsUpdate = true; bulbs.current.instanceColor.needsUpdate = true;
    bulbs.current.computeBoundingSphere();
  });
  useFrame(({ clock }) => {
    if (!lit || !bulbs.current) return;
    const t = clock.getElapsedTime();
    BULBS.forEach((_, i) => setGlow(i, animate ? 1.4 + Math.sin(t * 1.3 + i * 2.4) * 0.6 : 1.6));
    bulbs.current.instanceColor.needsUpdate = true;
  });
  return <group>
    <mesh><tubeGeometry args={[wire, 120, 0.008, 6, false]} /><meshStandardMaterial color={colors.fairyWire} roughness={0.6} /></mesh>
    <instancedMesh ref={bulbs} args={[undefined, material, BULB_COUNT]}><sphereGeometry args={[0.045, 12, 10]} /><meshDepthMaterial attach="customDepthMaterial" /></instancedMesh>
    {/* Hidden while off so those frames skip their lighting math; SceneReady and warmRoom prepare shaders for both states. */}
    {GLOW_LIGHTS.map(([x, y, strength]) => <pointLight key={x} position={[x, y, WALL_Z + 0.95]} color={colors.bulbLight} intensity={strength} distance={6.5} decay={2} visible={lit} userData={{ optionalLight: true }} />)}
    {PHOTOS.map((photo, index) => <Polaroid key={photo.id} photo={photo} texture={textures[index]} index={index} colors={colors} animate={animate} onOpen={onOpenPhoto} />)}
  </group>;
}
