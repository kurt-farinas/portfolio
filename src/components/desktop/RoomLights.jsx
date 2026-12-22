import React, { useState } from 'react';
import { Object3D } from 'three';

// Always sunset, at every hour (DECISIONS.md). With the lamp off, the higher ambientLampOff keeps the room readable. sun is the beam through the window.
const ROOM_LIGHT = { ambient: 0.2, ambientLampOff: 0.65, key: 0.1, fill: 0.12, front: 0.28, window: 0.25, sun: 150, sunGlow: 9 };

function Spot({ to, ...props }) {
  const [target] = useState(() => new Object3D());
  return <><primitive object={target} position={to} /><spotLight target={target} castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.0006} shadow-normalBias={0.03} {...props} /></>;
}

// All room-wide lights. The lamp pool and the light through the window cast the shadows. A theme or monitor change
// alters only strength and colour, never the number of lights, so nothing recompiles; only the lamp switch hides lights,
// and SceneReady prepares both of those states.
export default function RoomLights({ theme, colors, lampOn, monitorOn }) {
  // The cream walls of the light theme need more base light to stay cream.
  const lift = theme === 'light' ? 2.6 : 1;
  return <>
    <ambientLight intensity={lampOn ? ROOM_LIGHT.ambient * lift : ROOM_LIGHT.ambientLampOff} color={colors.daylight} />
    <directionalLight position={[-4, 7, 3]} intensity={ROOM_LIGHT.key} color={colors.keyLight} />
    <directionalLight position={[0, 3, 6]} intensity={ROOM_LIGHT.fill * lift} color={colors.daylight} />
    <directionalLight position={[2, 4, 8]} intensity={ROOM_LIGHT.front * lift} color={colors.frontLight} />
    <directionalLight position={[6, 5, -4]} intensity={ROOM_LIGHT.window} color={colors.accent} />
    <Spot position={[-3.3, 2.05, -0.1]} to={[-2.1, 0.8, 1]} color={colors.lampLight} intensity={42} angle={1.05} penumbra={0.7} distance={9} decay={1.8} shadow-radius={5} visible={lampOn} userData={{ optionalLight: true }} />
    <Spot position={[5.4, 5.3, -4.3]} to={[-0.8, 0.8, 1.8]} color={colors.sunLight} intensity={ROOM_LIGHT.sun} angle={0.62} penumbra={0.55} distance={16} decay={1.6} shadow-radius={4} shadow-mapSize={[512, 512]} />
    <pointLight position={[5.2, 4.9, -3.9]} color={colors.sunLight} intensity={ROOM_LIGHT.sunGlow} distance={6} decay={2} />
    <pointLight position={[0, 2.5, 0.7]} color={colors.screenLight} intensity={monitorOn ? 3.2 : 0} distance={4.5} decay={2} />
  </>;
}
