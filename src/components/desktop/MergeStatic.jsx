import React, { useLayoutEffect, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import { Matrix4, Mesh } from 'three';
import { projectUv } from './roomMaterials';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

function materialKey(material) {
  return [material.type, material.color?.toArray().join(), material.emissive?.getHexString(), material.emissiveIntensity,
    material.roughness, material.metalness, material.map?.uuid, material.envMap?.uuid, material.envMapIntensity, material.normalScale?.x, material.vertexColors, material.userData.surface, material.side, material.toneMapped].join('|');
}
// Meshes merge only within their nearest interactive ancestor, so hover labels and click handlers keep their targets.
function ownerOf(node, root) {
  for (let parent = node.parent; parent && parent !== root; parent = parent.parent) {
    if (parent.userData?.label || parent.__r3f?.eventCount) return parent;
  }
  return root;
}

// Draws a static, non-animated subtree as one mesh per distinct material instead of one per JSX mesh.
// The originals stay mounted (React keeps owning them) but are detached from the scene graph, so three.js no longer
// walks them each frame or raycasts them; the merged mesh reuses the first original's material, so hover tint still works.
// The subtree's matrices are then frozen, so three.js stops recomputing them every frame; freeze={false} keeps them live for an owner that moves as a whole.
// Meshes with a material picture (SurfaceMaterial, or ObjectMaterial with grain) also get their picture coordinates here, by their real size in the room.
// Only wrap subtrees whose meshes never move inside their owner; pass every value that changes their materials in `deps`.
export default function MergeStatic({ children, deps = [], freeze = true }) {
  const group = useRef(null);
  const invalidate = useThree(state => state.invalidate);
  useLayoutEffect(() => {
    const root = group.current;
    if (!root) return undefined;
    root.updateWorldMatrix(true, true);
    const buckets = new Map();
    root.traverse(node => {
      const material = node.material;
      if (!node.isMesh || node.isInstancedMesh || !node.visible || !material || Array.isArray(material) || material.transparent) return;
      if (node.__r3f?.eventCount) return;
      const owner = ownerOf(node, root);
      const key = owner.uuid + '|' + materialKey(material);
      if (!buckets.has(key)) buckets.set(key, { owner, meshes: [] });
      buckets.get(key).meshes.push(node);
    });
    const added = [];
    const detached = [];
    buckets.forEach(({ owner, meshes }) => {
      const { tile } = meshes[0].material.userData;
      if (meshes.length < 2 && !tile) return;
      const inverse = new Matrix4().copy(owner.matrixWorld).invert();
      const parts = meshes.map(mesh => {
        const source = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
        Object.keys(source.attributes).forEach(name => { if (!['position', 'normal', 'uv'].includes(name)) source.deleteAttribute(name); });
        source.applyMatrix4(mesh.matrixWorld);
        if (tile) projectUv(source, tile);
        return source.applyMatrix4(inverse);
      });
      const names = part => Object.keys(part.attributes).sort().join();
      const geometry = parts.every(part => names(part) === names(parts[0])) ? mergeGeometries(parts) : null;
      parts.forEach(part => part.dispose());
      if (!geometry) return;
      const merged = new Mesh(geometry, meshes[0].material);
      merged.castShadow = true; merged.receiveShadow = true;
      owner.add(merged);
      added.push(merged);
      meshes.forEach(mesh => { detached.push([mesh, mesh.parent]); mesh.removeFromParent(); });
    });
    root.updateWorldMatrix(false, true);
    const frozen = [];
    if (freeze) root.traverse(node => {
      if (node === root) return;
      frozen.push(node);
      node.matrixAutoUpdate = false; node.matrixWorldAutoUpdate = false;
    });
    invalidate();
    return () => {
      frozen.forEach(node => { node.matrixAutoUpdate = true; node.matrixWorldAutoUpdate = true; });
      added.forEach(mesh => { mesh.removeFromParent(); mesh.geometry.dispose(); });
      // Re-attach only meshes React still owns; one it unmounted meanwhile stays gone.
      detached.forEach(([mesh, parent]) => { if (mesh.__r3f?.parent) parent.add(mesh); });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return <group ref={group}>{children}</group>;
}
