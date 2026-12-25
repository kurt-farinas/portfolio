// The room's material pictures, shared by the scene and scripts/make-room-textures.mjs.
// tile = the real size in room units that one picture covers; gain = how far a picture may brighten its token colour
// (the picture stores tint / gain, because it cannot hold values above 1).
export const SURFACES = {
  desk: { size: 1024, tile: [12, 6.8], gain: 1.3, roughness: 0.63 },
  floor: { size: 512, tile: [4.6, 10], gain: 1.6, roughness: 0.6 },
  wall: { size: 512, tile: [8, 8], gain: 1.2, roughness: 0.88 },
  rug: { size: 512, tile: [2.4, 2.4], gain: 1.45, roughness: 1 },
  curtain: { size: 512, tile: [1, 1], gain: 1.2, roughness: 1 },
  cork: { size: 512, tile: [1.6, 1.6], gain: 1.35, roughness: 1 }
};
export const SURFACE_FILES = Object.fromEntries(Object.keys(SURFACES).map(kind => [kind, [`/textures/${kind}.webp`, `/textures/${kind}-normal.webp`]]));
export const SHADE_FILE = '/textures/shade.webp';
// What the shiny desk objects reflect: the room as seen from the middle of the desk, already blurred for every roughness in the
// layout three.js uses for reflections. Its colours are stored divided by the gain, because the window is brighter than 1.
export const REFLECTION_FILE = '/textures/reflection.webp';
export const REFLECTION_GAIN = 8;
