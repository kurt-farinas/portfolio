import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import { DoubleSide, PlaneGeometry } from 'three';
import RoomSurroundings from './RoomSurroundings';
import DeskPlant from './DeskPlant';
import MergeStatic from './MergeStatic';
import { SurfaceMaterial } from './roomMaterials';

// Room dressing around the desk; the curtains hang still. Motion runs only while `animate` is true (desk overview, tab visible, motion allowed);
// DeskScene's ambient driver supplies the frames, so the demand-rendered scene still sleeps otherwise.

function foldedPanel(width, height) {
  const geometry = new PlaneGeometry(width, height, 24, 1);
  const position = geometry.attributes.position;
  for (let i = 0; i < position.count; i += 1) position.setZ(i, Math.sin(position.getX(i) * 38) * 0.045);
  geometry.computeVertexNormals();
  return geometry;
}

function Curtains({ colors }) {
  const panel = useMemo(() => foldedPanel(0.85, 2.9), []);
  useEffect(() => () => panel.dispose(), [panel]);
  return <MergeStatic deps={[colors]}><group position={[5.2, 6.35, -4.78]}>
    <mesh position={[0, 0.06, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.035, 0.035, 4.3, 12]} /><meshStandardMaterial color={colors.curtainRod} metalness={0.4} roughness={0.5} /></mesh>
    {[-1.55, 1.55].map(x => <mesh key={x} geometry={panel} position={[x, -1.45, 0]}><SurfaceMaterial kind="curtain" color={colors.curtain} side={DoubleSide} /></mesh>)}
  </group></MergeStatic>;
}

const BOOKS = [[0.12, 0.42, 0], [0.09, 0.36, 1], [0.14, 0.46, 2], [0.1, 0.4, 0], [0.13, 0.33, 1]];
const MORE_BOOKS = [[0.1, 0.44, 0], [0.13, 0.5, 2], [0.09, 0.4, 1], [0.12, 0.47, 0]];
function Books({ list, from, colors }) {
  let x = from;
  return list.map(([width, height, color], index) => {
    const book = <group key={index} position={[x + width / 2, 0.03 + height / 2, 0]}>
      <mesh><boxGeometry args={[width, height, 0.24]} /><meshStandardMaterial color={colors.books[color]} roughness={0.8} /></mesh>
      {[-0.3, 0.3].map(y => <mesh key={y} position={[0, height * y, 0.122]}><planeGeometry args={[width * 0.8, 0.015]} /><meshStandardMaterial color={colors.rugEdge} /></mesh>)}
    </group>;
    x += width + 0.015;
    return book;
  });
}

// Lying books with a small globe, a 1990s radio and a second row of books; decorative, nothing opens. Heights are from the shelf top.
const PILE = [[0.62, 0.1, 1, 0.05], [0.54, 0.09, 0, 0.145], [0.46, 0.08, 2, 0.23]];
function ShelfThings({ colors }) {
  return <group position={[0, 0.04, 0]}>
    {PILE.map(([width, height, color, y], index) => <group key={index} position={[index % 2 ? -1.07 : -1.1, y, 0]}>
      <mesh><boxGeometry args={[width, height, 0.42]} /><meshStandardMaterial color={colors.books[color]} roughness={0.8} /></mesh>
      <mesh position={[0, 0, 0.212]}><boxGeometry args={[width * 0.96, height * 0.6, 0.012]} /><meshStandardMaterial color={colors.paper} roughness={0.8} /></mesh>
    </group>)}
    <group position={[-1.08, 0.46, 0]}>
      <mesh><sphereGeometry args={[0.15, 20, 16]} /><meshStandardMaterial color={colors.curtain} roughness={0.45} /></mesh>
      <mesh rotation={[0, 0, 0.4]}><torusGeometry args={[0.175, 0.012, 8, 40, Math.PI * 1.25]} /><meshStandardMaterial color={colors.rugEdge} roughness={0.8} /></mesh>
      <mesh position={[0, -0.175, 0]}><cylinderGeometry args={[0.09, 0.11, 0.025, 20]} /><meshStandardMaterial color={colors.rugEdge} roughness={0.8} /></mesh>
    </group>
    <group position={[0.55, 0, 0]}>
      <mesh position={[0, 0.24, 0]}><boxGeometry args={[0.95, 0.44, 0.3]} /><meshStandardMaterial color={colors.paper} roughness={0.8} /></mesh>
      {[-0.29, 0.29].map(x => <group key={x} position={[x, 0.22, 0]}>
        <mesh position={[0, 0, 0.16]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.14, 0.14, 0.03, 24]} /><meshStandardMaterial color={colors.objectDark} roughness={0.8} /></mesh>
        <mesh position={[0, 0, 0.17]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.05, 0.05, 0.04, 16]} /><meshStandardMaterial color={colors.frame} roughness={0.8} /></mesh>
      </group>)}
      <mesh position={[0, 0.3, 0.16]}><boxGeometry args={[0.2, 0.1, 0.02]} /><meshStandardMaterial color={colors.objectDark} roughness={0.8} /></mesh>
      <mesh position={[0, 0.16, 0.16]}><boxGeometry args={[0.2, 0.025, 0.025]} /><meshStandardMaterial color={colors.pin} roughness={0.8} /></mesh>
      {[-0.23, 0.23].map(x => <mesh key={x} position={[x, 0.485, 0]}><boxGeometry args={[0.035, 0.05, 0.05]} /><meshStandardMaterial color={colors.objectDark} roughness={0.8} /></mesh>)}
      <mesh position={[0, 0.52, 0]}><boxGeometry args={[0.5, 0.035, 0.05]} /><meshStandardMaterial color={colors.objectDark} roughness={0.8} /></mesh>
      <mesh position={[0.55, 0.68, 0]} rotation={[0, 0, -0.55]}><cylinderGeometry args={[0.008, 0.008, 0.6, 8]} /><meshStandardMaterial color={colors.frame} roughness={0.8} /></mesh>
    </group>
    <group position={[0, -0.04, 0]}><Books list={MORE_BOOKS} from={1.33} colors={colors} /></group>
  </group>;
}

function WallShelf({ colors }) {
  return <group position={[-6, 1.62, -4.35]}>
    <mesh><boxGeometry args={[4.8, 0.08, 1.1]} /><SurfaceMaterial kind="desk" color={colors.board} /></mesh>
    <Books list={BOOKS} from={-2.32} colors={colors} />
    <ShelfThings colors={colors} />
    <group position={[-2.24, 0.17, 0.38]}>
      <mesh><cylinderGeometry args={[0.12, 0.09, 0.25, 10]} /><meshStandardMaterial color={colors.pot} roughness={0.9} /></mesh>
      {[0, 1, 2].map(vine => <group key={vine} position={[-0.04 + vine * 0.045, 0.07, 0.1]}>
        {[0, 1, 2, 3, 4].map(i => <mesh key={i} position={[Math.sin(i + vine) * 0.07, -i * 0.15, i * 0.025]} rotation={[0.1, 0, (i % 2 ? 1 : -1) * 0.6]} scale={[0.55, 1, 0.25]}><sphereGeometry args={[0.09, 6, 5]} /><meshStandardMaterial color={i % 2 ? colors.plant : colors.leafLight} roughness={0.9} /></mesh>)}
      </group>)}
    </group>
    <mesh position={[2.18, 0.2, -0.34]} rotation={[0, 0, -0.35]}><boxGeometry args={[0.12, 0.38, 0.24]} /><meshStandardMaterial color={colors.books[2]} roughness={0.8} /></mesh>
    {[-1.9, 1.9].map(x => <group key={x} position={[x, -0.14, -0.06]}>
      <mesh><boxGeometry args={[0.055, 0.25, 0.05]} /><meshStandardMaterial color={colors.curtainRod} /></mesh>
      <mesh position={[0, 0.04, 0.07]} rotation={[0.7, 0, 0]}><boxGeometry args={[0.055, 0.26, 0.04]} /><meshStandardMaterial color={colors.curtainRod} /></mesh>
    </group>)}
  </group>;
}

function Rug({ colors }) {
  return <group position={[0, -1.5, 0.6]}>
    <RoundedBox args={[9.6, 0.03, 5.6]} radius={0.01} smoothness={2}><SurfaceMaterial kind="rug" color={colors.rugEdge} /></RoundedBox>
    <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[9.1, 5.1]} /><SurfaceMaterial kind="rug" color={colors.rug} /></mesh>
    <mesh position={[0, 0.022, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[8.75, 4.75]} /><SurfaceMaterial kind="rug" color={colors.rugEdge} /></mesh>
    <mesh position={[0, 0.024, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[8.65, 4.65]} /><SurfaceMaterial kind="rug" color={colors.rug} /></mesh>
    {[-3.3, -1.65, 0, 1.65, 3.3].map(x => <mesh key={x} position={[x, 0.026, 1.85]} rotation={[-Math.PI / 2, 0, Math.PI / 4]}><planeGeometry args={[0.25, 0.25]} /><SurfaceMaterial kind="rug" color={colors.rugEdge} /></mesh>)}
  </group>;
}

const NOTES = [[-0.45, 0.12, -0.08], [0.12, 0.18, 0.06], [0.5, -0.12, -0.04], [-0.1, -0.2, 0.1]];
export function CorkBoard({ colors, onOpen }) {
  return <MergeStatic deps={[colors]}><group position={[4.4, 2.75, -4.9]} userData={{ label: 'Projects' }} onClick={event => { event.stopPropagation(); onOpen(); }}>
    <mesh><boxGeometry args={[1.7, 1.0, 0.06]} /><meshStandardMaterial color={colors.frame} roughness={0.7} /></mesh>
    <mesh position={[0, 0, 0.035]}><planeGeometry args={[1.56, 0.86]} /><SurfaceMaterial kind="cork" color={colors.cork} /></mesh>
    {NOTES.map(([x, y, turn], index) => <group key={index} position={[x, y, 0.04]} rotation={[0, 0, turn]}>
      <mesh><planeGeometry args={[0.36, 0.3]} /><meshStandardMaterial color={index % 2 ? colors.noteYellow : colors.paper} roughness={0.9} /></mesh>
      <mesh position={[0, 0.11, 0.02]}><sphereGeometry args={[0.025, 10, 8]} /><meshStandardMaterial color={colors.pin} /></mesh>
    </group>)}
  </group></MergeStatic>;
}

function Steam({ colors, animate }) {
  const puffs = useRef([]);
  useFrame(({ clock }) => {
    if (!animate) return;
    const t = clock.getElapsedTime();
    puffs.current.forEach((puff, index) => {
      if (!puff) return;
      const phase = (t * 0.25 + index / 3) % 1;
      puff.position.y = 0.5 + phase * 0.6;
      puff.position.x = Math.sin(t * 0.8 + index * 2) * 0.05;
      puff.material.opacity = Math.sin(phase * Math.PI) * 0.22;
    });
  });
  if (!animate) return null;
  return <group position={[3.55, 0.79, 1.65]}>
    {[0, 1, 2].map(index => <mesh key={index} ref={node => { puffs.current[index] = node; }}>
      <planeGeometry args={[0.12, 0.28]} /><meshBasicMaterial color={colors.paper} transparent opacity={0} depthWrite={false} />
    </mesh>)}
  </group>;
}

export default function DeskRoom({ colors, animate }) {
  return <>
    <RoomSurroundings colors={colors} />
    <Curtains colors={colors} />
    <DeskPlant colors={colors} animate={animate} />
    <MergeStatic deps={[colors]}><WallShelf colors={colors} /><Rug colors={colors} /></MergeStatic>
    <Steam colors={colors} animate={animate} />
  </>;
}
