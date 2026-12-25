import { describe, expect, it } from 'vitest';
import { judge } from '../scripts/speed-gate.mjs';

describe('speed gate', () => {
  it('compares the middle of six runs, so one bad run does not decide', () => {
    // sorted 3.0 3.8 4.0 4.2 5.0 9.0: middle 4.1
    expect(judge(Array(6).fill(4), [9, 4, 3.8, 4.2, 3, 5])).toEqual({ live: 4, branch: 4.1, limit: 4.4, pass: true });
  });

  it('allows 10% more and nothing past that', () => {
    expect(judge([4, 4], [4.4, 4.4]).pass).toBe(true);
    expect(judge([4, 4], [4.41, 4.41]).pass).toBe(false);
  });

  it('allows 15% more on the processor line of the moving pointer only', () => {
    expect(judge([4, 4], [4.6, 4.6], 'sweep', 'cpu')).toEqual({ live: 4, branch: 4.6, limit: 4.6, pass: true });
    expect(judge([4, 4], [4.61, 4.61], 'sweep', 'cpu').pass).toBe(false);
    for (const [phase, measure] of [['idle', 'cpu'], ['idle', 'gpu'], ['sweep', 'gpu']]) expect(judge([4, 4], [4.41, 4.41], phase, measure).pass).toBe(false);
  });
});
