import React, { createContext, useContext, useEffect, useMemo } from 'react';
import { useLoader, useThree } from '@react-three/fiber';
import { BufferAttribute, Color, CubeUVReflectionMapping, LinearFilter, RepeatWrapping, SRGBColorSpace, TextureLoader } from 'three';
import { REFLECTION_FILE, REFLECTION_GAIN, SHADE_FILE, SURFACES, SURFACE_FILES } from './roomSurfaces';

// A material picture is an extra: one that cannot load becomes null, so the room still opens in its plain colours.
export class OptionalTextureLoader extends TextureLoader {
  load(url, onLoad, onProgress) {
    return super.load(url, onLoad, onProgress, () => onLoad(null));
  }
}

const KINDS = Object.keys(SURFACES);
const URLS = [...KINDS.flatMap(kind => SURFACE_FILES[kind]), REFLECTION_FILE];
const RoomSurfaces = createContext({});

// Loads the pictures once for the whole room, behind the loading panel, and frees them when the room closes.
export function RoomSurfacesProvider({ children }) {
  useLoader.preload(OptionalTextureLoader, SHADE_FILE); // so SoftShade does not ask for it only after these
  const loaded = useLoader(OptionalTextureLoader, URLS);
  const gl = useThree(state => state.gl);
  const surfaces = useMemo(() => {
    const anisotropy = Math.min(4, gl.capabilities.getMaxAnisotropy());
    const reflection = loaded.at(-1);
    if (reflection) {
      // Already in the layout three.js reflects from, so it goes to the graphics chip as it is: nothing is drawn or blurred at load.
      reflection.mapping = CubeUVReflectionMapping;
      reflection.colorSpace = SRGBColorSpace;
      reflection.generateMipmaps = false;
      reflection.minFilter = LinearFilter;
    }
    const pictures = Object.fromEntries(KINDS.map((kind, i) => {
      const pair = [loaded[i * 2], loaded[i * 2 + 1]];
      pair.forEach((texture, index) => {
        if (!texture) return;
        texture.wrapS = texture.wrapT = RepeatWrapping;
        texture.anisotropy = anisotropy;
        if (index === 0) texture.colorSpace = SRGBColorSpace;
      });
      return [kind, pair];
    }));
    return { ...pictures, reflection };
  }, [loaded, gl]);
  useEffect(() => () => loaded.forEach(texture => texture?.dispose()), [loaded]);
  return <RoomSurfaces.Provider value={surfaces}>{children}</RoomSurfaces.Provider>;
}

// The picture only multiplies the token colour, so both themes share one set.
export function surfaceLook(kind, token, surfaces) {
  const [map = null, normalMap = null] = surfaces[kind] || [];
  const color = new Color(token);
  return { color: map ? color.multiplyScalar(SURFACES[kind].gain) : color, map, normalMap };
}

// Use inside MergeStatic: it gives tagged meshes their picture coordinates.
export function SurfaceMaterial({ kind, color, ...props }) {
  const surfaces = useContext(RoomSurfaces);
  const look = useMemo(() => surfaceLook(kind, color, surfaces), [kind, color, surfaces]);
  return <meshStandardMaterial {...look} roughness={SURFACES[kind].roughness} userData={{ surface: kind, tile: SURFACES[kind].tile }} {...props} />;
}

// For the monitor, keyboard, mouse, microphone and perfumes only: they reflect the room picture. grain (0 to 1) adds the fine
// bumps of moulded plastic, borrowed from the plaster picture at a much smaller size; inside MergeStatic only, like SurfaceMaterial.
const PLASTIC_TILE = [0.9, 0.9];
export function ObjectMaterial({ grain = 0, shine = 1, roughness = 0.5, ...props }) {
  const { reflection, wall } = useContext(RoomSurfaces);
  return <meshStandardMaterial envMap={reflection ?? null} envMapIntensity={REFLECTION_GAIN * shine} roughness={roughness}
    {...(grain > 0 && { normalMap: wall?.[1] ?? null, normalScale: [grain, grain], userData: { surface: 'plastic', tile: PLASTIC_TILE } })} {...props} />;
}

// Lays a picture over geometry by its real size. Each triangle takes the side it faces most (x, y or z), so the grain
// has the same scale everywhere. Expects world positions without an index; replaces the uv attribute.
export function projectUv(geometry, [width, height]) {
  const position = geometry.attributes.position;
  const uv = new Float32Array(position.count * 2);
  for (let i = 0; i < position.count; i += 3) {
    const [a, b, c] = [i, i + 1, i + 2].map(n => [position.getX(n), position.getY(n), position.getZ(n)]);
    const p = b.map((value, n) => value - a[n]), q = c.map((value, n) => value - a[n]);
    const facing = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]].map(Math.abs);
    const side = facing.indexOf(Math.max(...facing));
    [a, b, c].forEach(([x, y, z], n) => {
      uv[(i + n) * 2] = (side === 0 ? z : x) / width;
      uv[(i + n) * 2 + 1] = (side === 1 ? 0 - z : y) / height;
    });
  }
  geometry.setAttribute('uv', new BufferAttribute(uv, 2));
}
