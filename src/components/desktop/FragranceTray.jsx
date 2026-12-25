import React from 'react';
import { RoundedBox } from '@react-three/drei';
import { gearCatalogData } from '../../data/projectData';
import MergeStatic from './MergeStatic';
import PerfumeBottle from './PerfumeBottles';
import { SurfaceMaterial } from './roomMaterials';

const BOTTLES = ['hawas-ice', 'afnan-sce', 'liquid-brun', 'jaguar-red'].map(id => gearCatalogData.find(item => item.id === id));
// Each bottle is set down slightly turned.
const TURNS = [-0.05, 0.04, -0.04, -0.12];

export default function FragranceTray({ colors, onOpenCollection, onOpenPhoto }) {
  return <MergeStatic deps={[colors]}><group position={[4.65, 0.79, 0.05]} userData={{ label: 'Gear & Collections' }} onClick={event => { event.stopPropagation(); onOpenCollection(); }}>
    <RoundedBox args={[2.2, 0.055, 0.95]} radius={0.025} smoothness={2} position={[0, 0.025, 0]}><SurfaceMaterial kind="desk" color={colors.board} /></RoundedBox>
    <mesh position={[0, 0.055, 0]}><boxGeometry args={[2.06, 0.01, 0.81]} /><meshStandardMaterial color={colors.coffee} roughness={1} /></mesh>
    {[-1, 1].map(side => <React.Fragment key={side}>
      <mesh position={[side * 1.06, 0.07, 0]}><boxGeometry args={[0.08, 0.1, 0.95]} /><SurfaceMaterial kind="desk" color={colors.board} /></mesh>
      <mesh position={[0, 0.07, side * 0.435]}><boxGeometry args={[2.05, 0.1, 0.08]} /><SurfaceMaterial kind="desk" color={colors.board} /></mesh>
    </React.Fragment>)}
    {BOTTLES.map((item, index) => <PerfumeBottle key={item.id} item={item} colors={colors} position={[-0.78 + index * 0.52, 0.065, index % 2 ? -0.08 : 0.08]} turn={TURNS[index]} onOpen={onOpenPhoto} />)}
  </group></MergeStatic>;
}
