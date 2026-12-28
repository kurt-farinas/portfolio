import { Mesh } from 'three';
import { acceleratedRaycast, MeshBVH } from 'three-mesh-bvh';

// Finding what is under the pointer tested every triangle of every desk thing. A tree of boxes per geometry
// skips almost all of them. `indirect` leaves the geometry's own triangle order alone, so drawing is unchanged.
export function indexGeometry(geometry) {
  geometry.boundsTree ??= new MeshBVH(geometry, { indirect: true });
}

// A mesh made later (a theme or lamp change merges anew) is indexed the first time it is tested.
export function indexedRaycast(raycaster, intersects) {
  indexGeometry(this.geometry);
  acceleratedRaycast.call(this, raycaster, intersects);
}
Mesh.prototype.raycast = indexedRaycast;

const BITE_MS = 8;

// What the room can be shown without, done quietly afterwards: the shaders for the other lamp state, then the
// hit-test trees. Returns a function that stops it.
export function warmRoom(gl, scene, camera, lights, delay = 1000) {
  let timer = 0, stopped = false;
  const later = (job, wait = 0) => {
    timer = setTimeout(() => {
      const run = () => { if (!stopped) job(); };
      if (window.requestIdleCallback) window.requestIdleCallback(run, { timeout: 1000 }); else run();
    }, wait);
  };
  const meshes = [];
  const index = () => {
    const until = performance.now() + BITE_MS;
    while (meshes.length && performance.now() < until) indexGeometry(meshes.pop().geometry);
    if (meshes.length) later(index);
  };
  // A program's first use still costs a moment after it is built, so pay that here too and not at the lamp switch.
  const firstUse = programs => {
    const until = performance.now() + BITE_MS;
    const left = programs.filter(program => {
      if (performance.now() >= until || !program.isReady()) return true;
      program.getUniforms(); program.getAttributes();
      return false;
    });
    if (left.length) { later(() => firstUse(left), 50); return; }
    scene.traverse(node => { if (node.isMesh) meshes.push(node); });
    index();
  };
  later(() => {
    const known = new Set(gl.info.programs);
    const shown = lights.map(light => light.visible);
    // Flipped and put back in the same task, so no frame is ever drawn with the wrong lights.
    lights.forEach(light => { light.visible = !light.visible; });
    try { gl.compile(scene, camera); } finally { lights.forEach((light, i) => { light.visible = shown[i]; }); }
    firstUse(gl.info.programs.filter(program => !known.has(program)));
  }, delay);
  return () => { stopped = true; clearTimeout(timer); };
}
