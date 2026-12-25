import { useEffect, useMemo } from 'react';
import { CanvasTexture, SRGBColorSpace } from 'three';

// Builds an object's geometries once and frees them with it. build must be a fixed function that returns { name: geometry }.
export function useShapes(build) {
  const shapes = useMemo(build, [build]);
  useEffect(() => () => Object.values(shapes).forEach(geometry => geometry.dispose()), [shapes]);
  return shapes;
}

// A small picture drawn on a canvas (letters, labels), redrawn when a value in deps changes and freed with its object.
export function useDrawing(width, height, draw, deps) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height;
    draw(canvas.getContext('2d'), width, height);
    const value = new CanvasTexture(canvas); value.colorSpace = SRGBColorSpace; value.anisotropy = 4;
    return value;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}
