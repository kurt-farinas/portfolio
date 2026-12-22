// The desk room follows the visitor's local clock: daylight 7-17h, dusk 5-7h and 17-20h, night otherwise.
export function roomPhase(date) {
  const hour = date.getHours();
  if (hour >= 7 && hour < 17) return 'day';
  if ((hour >= 17 && hour < 20) || (hour >= 5 && hour < 7)) return 'dusk';
  return 'night';
}

// With the lamp off, the higher ambientLampOff keeps the room readable. sun is the beam through the window (the moon at night).
export const ROOM_LIGHT = {
  day: { ambient: 0.5, ambientLampOff: 0.8, key: 1.4, fill: 0.12, front: 0.28, window: 0.25, sun: 150, sunGlow: 9 },
  dusk: { ambient: 0.2, ambientLampOff: 0.65, key: 0.1, fill: 0.12, front: 0.28, window: 0.25, sun: 150, sunGlow: 9 },
  night: { ambient: 0.2, ambientLampOff: 0.58, key: 0.1, fill: 0.12, front: 0.28, window: 0.25, sun: 35, sunGlow: 2 }
};
