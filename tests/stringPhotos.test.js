import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { snapshotsDeckData } from '../src/data/projectData';
import { STRING_PHOTOS } from '../src/data/stringPhotos';

describe('photos on the fairy lights', () => {
  it('each has its small copy, without which the 3D room fails to load', () => {
    for (const index of STRING_PHOTOS) expect(existsSync('public/optimized/string' + snapshotsDeckData[index].src + '.webp')).toBe(true);
  });
});
