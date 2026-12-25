import React, { useMemo } from 'react';
import { RepeatWrapping } from 'three';
import { ObjectMaterial } from './roomMaterials';
import { useDrawing, useShapes } from './deskObjectParts';
import { BRUN_LEAN, afnanShapes, brunShapes, hawasShapes, jaguarShapes, paintByHeight } from './bottleShapes';

// Glass drawn once: clear in the middle, darker towards its edges, with the reflection on top. The room is not drawn again behind it.
const glassEdges = shader => {
  shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `#include <opaque_fragment>
    float edge = pow( 1.0 - abs( dot( normalize( normal ), normalize( vViewPosition ) ) ), 2.2 );
    gl_FragColor.a = clamp( opacity + edge * 0.75 + dot( totalSpecular, vec3( 0.4 ) ), 0.0, 1.0 );`);
};
const Glass = ({ geometry, color }) => <mesh geometry={geometry}><ObjectMaterial color={color} roughness={0.06} shine={1.3} transparent opacity={0.09} depthWrite={false} onBeforeCompile={glassEdges} /></mesh>;

// lines = [text, height from the top (0 to 1), font, letter spacing], drawn on a picture of width x height pixels.
function Label({ lines, pixels, size, color, ...props }) {
  const picture = useDrawing(...pixels, (context, width, height) => {
    context.textAlign = 'center'; context.textBaseline = 'middle'; context.fillStyle = color;
    lines.forEach(([text, at, font, spacing = 0]) => { context.font = font; context.letterSpacing = spacing + 'px'; context.fillText(text, width / 2 + spacing / 2, at * height); });
  }, [color]);
  return <mesh {...props}><planeGeometry args={size} /><meshStandardMaterial map={picture} transparent depthWrite={false} roughness={0.4} emissive="white" emissiveMap={picture} emissiveIntensity={0.3} /></mesh>;
}
// Perfume coloured by height. Its colours sit in the geometry, so they are painted again when the theme's tokens change.
function Juice({ geometry, stops, glow }) {
  const key = stops.join();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useMemo(() => paintByHeight(geometry, stops), [geometry, key]);
  return <mesh geometry={geometry}><ObjectMaterial vertexColors roughness={0.12} shine={0.7} emissive={glow} emissiveIntensity={0.35} /></mesh>;
}

function HawasIce({ colors }) {
  const shapes = useShapes(hawasShapes);
  return <>
    <Juice geometry={shapes.juice} stops={[[0.07, colors.hawasBase], [0.35, colors.hawasBlue], [0.74, colors.hawasTop]]} glow={colors.hawasBase} />
    <mesh geometry={shapes.base}><ObjectMaterial color={colors.hawasBase} roughness={0.08} /></mesh>
    <mesh geometry={shapes.collar}><ObjectMaterial color={colors.fragranceSilver} metalness={1} roughness={0.15} /></mesh>
    <mesh geometry={shapes.cap}><ObjectMaterial color={colors.hawasCap} roughness={0.55} grain={0.3} /></mesh>
    <Glass geometry={shapes.glass} color={colors.hawasBlue} />
    <Label position={[0, 0.43, 0.175]} size={[0.42, 0.5]} pixels={[256, 304]} color={colors.hawasInk} lines={[['HAWAS', 0.3, '400 41px Georgia, serif', 3], ['For Him', 0.44, '400 16px Arial'], ['ICE', 0.64, '700 23px Arial', 7]]} />
  </>;
}

function AfnanSupremacy({ colors }) {
  const shapes = useShapes(afnanShapes);
  // Speckled stone: many small specks, a few large ones, the same every time.
  const stone = useDrawing(256, 256, (context, width, height) => {
    let seed = 7;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    context.fillStyle = colors.fragranceStone; context.fillRect(0, 0, width, height);
    for (let i = 0; i < 620; i += 1) {
      const reach = random() ** 5 * 3.5 + 0.4;
      context.fillStyle = random() > 0.25 ? colors.objectDark : colors.hardwareEdge;
      context.beginPath(); context.ellipse(random() * width, random() * height, reach, reach * (0.5 + random() * 0.6), random() * 3, 0, 7); context.fill();
    }
  }, [colors.fragranceStone, colors.objectDark, colors.hardwareEdge]);
  stone.wrapS = stone.wrapT = RepeatWrapping;
  return <>
    <mesh geometry={shapes.body}><ObjectMaterial map={stone} roughness={0.42} userData={{ tile: [0.56, 0.56] }} /></mesh>
    <mesh geometry={shapes.black}><ObjectMaterial color={colors.objectDark} roughness={0.12} metalness={0.3} /></mesh>
    <mesh geometry={shapes.seal}><ObjectMaterial color={colors.objectDark} roughness={0.35} metalness={0.5} /></mesh>
    <Label position={[0, 0.17, 0.1515]} size={[0.5, 0.2]} pixels={[512, 204]} color={colors.fragranceInk} lines={[['SUPREMACY', 0.22, '400 50px Georgia, serif', 7], ["COLLECTOR'S EDITION", 0.52, '700 32px Arial', 1], ['AFNAN', 0.82, '400 38px Georgia, serif', 2]]} />
  </>;
}

function LiquidBrun({ colors }) {
  const shapes = useShapes(brunShapes);
  const font = '400 31px "Gill Sans", "Trebuchet MS", sans-serif';
  return <>
    <mesh geometry={shapes.body}><ObjectMaterial color={colors.fragranceBrown} metalness={0.55} roughness={0.36} /></mesh>
    <mesh geometry={shapes.gold}><ObjectMaterial color={colors.fragranceGold} metalness={1} roughness={0.16} /></mesh>
    <mesh geometry={shapes.cap}><ObjectMaterial color={colors.fragranceWine} roughness={0.1} /></mesh>
    <mesh geometry={shapes.stone}><ObjectMaterial color={colors.fragranceWine} roughness={0.1} /></mesh>
    <Label position={[0, 0.2, 0.1615]} rotation={[BRUN_LEAN, 0, 0]} size={[0.3, 0.16]} pixels={[256, 136]} color={colors.fragranceGold} lines={[['LIQUID', 0.3, font, 3], ['BRUN', 0.72, font, 3]]} />
  </>;
}

function JaguarClassicRed({ colors }) {
  const shapes = useShapes(jaguarShapes);
  return <>
    <mesh geometry={shapes.chrome}><ObjectMaterial color={colors.fragranceSilver} metalness={1} roughness={0.07} /></mesh>
    <mesh geometry={shapes.cap}><ObjectMaterial color={colors.fragranceSilver} metalness={1} roughness={0.07} /></mesh>
    <Juice geometry={shapes.juice} stops={[[0.12, colors.fragranceRedDeep], [0.55, colors.fragranceRed]]} glow={colors.fragranceRedDeep} />
    <Glass geometry={shapes.glass} color={colors.fragranceRedDeep} />
    <Label position={[0, 0.47, 0.128]} size={[0.4, 0.16]} pixels={[256, 102]} color={colors.hawasInk} lines={[['JAGUAR', 0.32, '700 36px "Trebuchet MS", Arial', 4], ['CLASSIC RED', 0.74, '400 21px Arial', 1]]} />
  </>;
}

const BOTTLES = { 'hawas-ice': HawasIce, 'afnan-sce': AfnanSupremacy, 'liquid-brun': LiquidBrun, 'jaguar-red': JaguarClassicRed };
export default function PerfumeBottle({ item, colors, position, turn, onOpen }) {
  const Bottle = BOTTLES[item.id];
  return <group position={position} rotation={[0, turn, 0]} scale={0.75} userData={{ label: item.title }} onClick={event => { event.stopPropagation(); onOpen(item); }}><Bottle colors={colors} /></group>;
}
