import { describe, expect, it } from 'vitest';
import { duckWobble } from '../src/components/desktop/RubberDuck';

describe('desk duck wobble', () => {
  it('swings three times a second and dies out after 0.6 seconds', () => {
    expect(duckWobble(0, false).tilt).toBe(0);
    // A quarter of a swing in: 0.18 x 1 x (1 - 0.0833 / 0.6) = 0.155.
    expect(duckWobble(1 / 12, false).tilt).toBeCloseTo(0.155, 3);
    // Three quarters in, the other way: 0.18 x -1 x (1 - 0.25 / 0.6) = -0.105.
    expect(duckWobble(1 / 4, false).tilt).toBeCloseTo(-0.105, 3);
    expect(duckWobble(0.6, false).tilt).toBe(0);
    expect(duckWobble(0.7, false).tilt).toBe(0);
  });

  it('stays still with reduced motion', () => {
    expect(duckWobble(1 / 12, true).tilt).toBe(0);
  });
});
