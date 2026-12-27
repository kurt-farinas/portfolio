import React from 'react';
import { CylinderGeometry, RepeatWrapping, TorusGeometry } from 'three';
import MergeStatic from './MergeStatic';
import { ObjectMaterial } from './roomMaterials';
import { useDrawing, useShapes } from './deskObjectParts';
import { join, tube, turned } from './objectShapes';
import { MICROPHONE } from './wallWork';

// Kurt's FIFINE K678, from the Gear photo: pierced metal head, satin body, side knobs. It stands on a short foot, because the printer
// is where its boom arm would clamp.
export function microphoneShapes() {
  const head = geometry => geometry.rotateY(0.06).translate(0, 0.2, 0);
  const dome = [[0.165, 0.56], [0.165, 0.63], [0.165, 0.7]];
  for (let i = 1; i <= 8; i += 1) { const angle = i / 8 * Math.PI / 2; dome.push([Math.cos(angle) * 0.165, 0.7 + Math.sin(angle) * 0.165]); }
  const knobs = [-1, 1].flatMap(side => [new CylinderGeometry(0.045, 0.045, 0.06, 16).rotateZ(Math.PI / 2).translate(side * 0.235, 0.33, 0), new CylinderGeometry(0.02, 0.02, 0.06, 10).rotateZ(Math.PI / 2).translate(side * 0.19, 0.33, 0)]);
  return {
    grille: head(turned(dome, 36)),
    satin: join([
      head(turned([[0, 0.1], [0.07, 0.1], [0.1, 0.115], [0.155, 0.2], [0.17, 0.25], [0.172, 0.5], [0.168, 0.515], [0.158, 0.52], [0.158, 0.535], [0.171, 0.54], [0.171, 0.56], [0.165, 0.562]], 36)), ...knobs.map(head),
      head(new CylinderGeometry(0.017, 0.017, 0.012, 14).rotateX(Math.PI / 2).translate(0, 0.37, 0.178)),
      turned([[0, 0], [0.29, 0], [0.3, 0.012], [0.295, 0.03], [0.26, 0.045], [0.06, 0.06], [0.05, 0.075], [0, 0.075]], 40)
    ]),
    steel: join([
      head(new TorusGeometry(0.17, 0.005, 6, 36).rotateX(Math.PI / 2).translate(0, 0.56, 0)),
      head(tube([[-0.21, 0.36, 0], [-0.21, 0.2, 0], [-0.17, 0.08, 0], [0, 0.035, 0], [0.17, 0.08, 0], [0.21, 0.2, 0], [0.21, 0.36, 0]], 0.017, 32).scale(1, 1, 1.7)),
      new CylinderGeometry(0.022, 0.022, 0.22, 12).translate(0, 0.13, 0)
    ]),
    light: head(new CylinderGeometry(0.012, 0.012, 0.006, 12).rotateX(Math.PI / 2).translate(0, 0.44, 0.172))
  };
}

export default function DeskMicrophone({ colors, onOpen }) {
  const shapes = useShapes(microphoneShapes);
  const holes = useDrawing(256, 128, (context, width, height) => {
    context.fillStyle = colors.hardwareEdge; context.fillRect(0, 0, width, height); context.fillStyle = colors.hardwareBlack;
    for (let y = 0; y < 8; y += 1) for (let x = 0; x < 16; x += 1) { context.beginPath(); context.arc(x * 16 + (y % 2 ? 8 : 0) + 4, y * 16 + 8, 5.6, 0, 7); context.fill(); }
  }, [colors.hardwareEdge, colors.hardwareBlack]);
  holes.wrapS = holes.wrapT = RepeatWrapping; holes.repeat.set(4, 4);
  return <MergeStatic deps={[colors]}><group position={[3.05, 0.782, -1.15]} rotation={[0, -0.25, 0]} userData={{ label: MICROPHONE.title }} onClick={event => onOpen(MICROPHONE, event)}>
    <mesh geometry={shapes.grille}><ObjectMaterial map={holes} bumpMap={holes} bumpScale={1.5} metalness={0.7} roughness={0.4} /></mesh>
    <mesh geometry={shapes.satin}><ObjectMaterial color={colors.hardwareBlack} roughness={0.38} /></mesh>
    <mesh geometry={shapes.steel}><ObjectMaterial color={colors.hardwareEdge} metalness={0.8} roughness={0.35} /></mesh>
    <mesh geometry={shapes.light}><meshBasicMaterial color={colors.led} /></mesh>
  </group></MergeStatic>;
}
