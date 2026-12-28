import { Mesh } from 'three';
import { acceleratedRaycast, MeshBVH } from 'three-mesh-bvh';

const BITE_MS = 8;

const whenIdle = (job, wait = 0) => setTimeout(() => {
  if (window.requestIdleCallback) window.requestIdleCallback(() => job(), { timeout: 1000 }); else job();
}, wait);

// Finding what is under the pointer tested every triangle of every desk thing. A tree of boxes per geometry
// skips almost all of them. The trees are built a few at a time between frames, never inside a pointer move.
const waiting = new Set();
function indexBite() {
  const until = performance.now() + BITE_MS;
  for (const geometry of waiting) {
    if (performance.now() >= until) break;
    waiting.delete(geometry);
    // `indirect` leaves the geometry's own triangle order alone, so drawing is unchanged.
    geometry.boundsTree ??= new MeshBVH(geometry, { indirect: true });
  }
  if (waiting.size) whenIdle(indexBite);
}
export function indexSoon(geometry) {
  if (geometry.boundsTree || waiting.has(geometry)) return;
  if (!waiting.size) whenIdle(indexBite);
  waiting.add(geometry);
}

// Until its tree is there a mesh is tested triangle by triangle as before, so a mesh made later (a theme or lamp
// change merges anew) is hit at once and indexed a moment after.
export function indexedRaycast(raycaster, intersects) {
  indexSoon(this.geometry);
  acceleratedRaycast.call(this, raycaster, intersects);
}
Mesh.prototype.raycast = indexedRaycast;

// Runs a job with the lamp switched the other way. Flipped and put back in the same task, so the page never shows it.
export function withOtherLamps(lamps, job) {
  const shown = lamps.map(light => light.visible);
  lamps.forEach(light => { light.visible = !light.visible; });
  try { job(); } finally { lamps.forEach((light, i) => { light.visible = shown[i]; }); }
}

// What the room can be shown without, done quietly afterwards: the shaders for the other lamp state (when lamps are
// given), then the hit-test trees. Returns a function that stops it.
export function warmRoom(gl, scene, camera, lamps, delay = 1000) {
  let timer = 0, stopped = false;
  const later = (job, wait) => { timer = whenIdle(() => { if (!stopped) job(); }, wait); };
  const index = () => scene.traverse(node => { if (node.isMesh) indexSoon(node.geometry); });
  // A program's first use still costs a moment after it is built, so pay that here too and not at the lamp switch.
  const firstUse = programs => {
    const until = performance.now() + BITE_MS;
    const left = programs.filter(program => {
      // One freed meanwhile never becomes ready.
      if (!gl.info.programs.includes(program)) return false;
      if (performance.now() >= until || !program.isReady()) return true;
      program.getUniforms(); program.getAttributes();
      return false;
    });
    if (left.length) later(() => firstUse(left), 50); else index();
  };
  later(() => {
    if (!lamps.length) { index(); return; }
    const known = new Set(gl.info.programs);
    withOtherLamps(lamps, () => gl.compile(scene, camera));
    firstUse(gl.info.programs.filter(program => !known.has(program)));
  }, delay);
  return () => { stopped = true; clearTimeout(timer); };
}
