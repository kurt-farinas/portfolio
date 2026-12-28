import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { warmRoom, withOtherLamps } from './warmRoom';

// Mounts only after every suspended desk asset (e.g. the photo texture) has loaded. Shaders are compiled and
// textures uploaded behind the loading panel, so the first frames and first camera turns do not stall on them.
// Only the lamp state being shown is prepared first; warmRoom prepares the other once the room is up.
export default function SceneReady({ onReady }) {
  const gl = useThree(state => state.gl);
  const scene = useThree(state => state.scene);
  const camera = useThree(state => state.camera);
  const advance = useThree(state => state.advance);
  useEffect(() => {
    let cancelled = false, stopWarming = () => {};
    scene.traverse(node => [node.material].flat().forEach(material => {
      if (material) Object.values(material).forEach(value => { if (value?.isTexture) gl.initTexture(value); });
    }));
    gl.compileAsync(scene, camera).catch(() => {}).finally(() => {
      if (cancelled) return;
      const lamps = [];
      scene.traverse(node => { if (node.userData.optionalLight) lamps.push(node); });
      // A browser that cannot compile beside the page would freeze the shown room later, so it prepares both states here.
      const beside = gl.extensions.has('KHR_parallel_shader_compile');
      if (!beside) withOtherLamps(lamps, () => { gl.shadowMap.needsUpdate = true; gl.render(scene, camera); });
      // One whole frame, unseen: the camera takes its place, the shadow passes get their shaders and everything in
      // view is drawn for the first time, so nothing is left to freeze the page while the picture fades.
      gl.shadowMap.needsUpdate = true;
      advance(0);
      onReady();
      stopWarming = warmRoom(gl, scene, camera, beside ? lamps : []);
    });
    return () => { cancelled = true; stopWarming(); };
  }, [gl, scene, camera, advance, onReady]);
  return null;
}
