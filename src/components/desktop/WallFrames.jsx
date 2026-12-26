import React, { useEffect, useMemo } from 'react';
import { useLoader } from '@react-three/fiber';
import optimized from '../../data/optimizedImageManifest.json';
import MergeStatic from './MergeStatic';
import fitTexture from './fitTexture';
import { OptionalTextureLoader } from './roomMaterials';
import { FRAME_WOOD, WALL_FRAMES } from './wallWork';

// 1024px, because a visitor leans in to read them. A picture that cannot load leaves plain paper in its frame, which still opens.
export default function WallFrames({ colors, onOpen }) {
  const sources = useLoader(OptionalTextureLoader, WALL_FRAMES.map(frame => optimized[frame.picture] || frame.picture));
  const pictures = useMemo(() => sources.map((source, i) => {
    if (!source) return null;
    const { size: [width, height] } = WALL_FRAMES[i];
    const picture = fitTexture(source, 1024, width / height);
    picture.anisotropy = 4;
    return picture;
  }), [sources]);
  useEffect(() => () => pictures.forEach(picture => picture?.dispose()), [pictures]);
  // With emissiveMap the hover tint lights the picture up instead of washing it out.
  return <MergeStatic deps={[colors, pictures]}>
    {WALL_FRAMES.map((frame, i) => {
      const { id, label, at: [x, y], size: [width, height], turn } = frame;
      return <group key={id} position={[x, y, -4.92]} rotation={[0, 0, turn]} userData={{ label }} onClick={event => onOpen(frame, event)}>
        <mesh><boxGeometry args={[width + FRAME_WOOD * 2, height + FRAME_WOOD * 2, 0.06]} /><meshStandardMaterial color={colors.coffee} roughness={0.6} /></mesh>
        <mesh position={[0, 0, 0.035]}><planeGeometry args={[width, height]} /><meshStandardMaterial map={pictures[i]} emissiveMap={pictures[i]} color={pictures[i] ? 'white' : colors.paper} roughness={0.9} /></mesh>
      </group>;
    })}
  </MergeStatic>;
}
