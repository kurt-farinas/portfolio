import { describe, expect, it } from 'vitest';
import { judge } from '../scripts/speed-gate.mjs';

const runs = (busy, gap, long, canvas = 1440) => busy.map((value, i) => ({ busy: value, gap: gap[i], long: long[i], canvas }));
const steady = (busy, gap, long, canvas) => runs(Array(6).fill(busy), Array(6).fill(gap), Array(6).fill(long), canvas);
const live = steady(400, 20, 1);

describe('speed gate', () => {
  it('compares the middle of six runs, so one bad run does not decide', () => {
    // sorted busy 300 380 400 420 500 900: middle 410
    const result = judge(live, runs([900, 400, 380, 420, 300, 500], [20, 20, 20, 20, 20, 90], [1, 1, 1, 1, 1, 60]));
    expect(result.branch).toEqual({ busy: 410, gap: 20, long: 1, canvas: 1440 });
    expect(result.pass).toBe(true);
  });

  it('allows 15% more busy, 10% more gap and 2 more long frames, and nothing past that', () => {
    // 400 + 15% = 460, 20 + 10% = 22, 1 + 2 = 3
    expect(judge(live, steady(460, 22, 3)).limit).toEqual({ busy: 460, gap: 22, long: 3, canvas: 1440 });
    expect(judge(live, steady(460, 22, 3)).pass).toBe(true);
    expect(judge(live, steady(461, 20, 1)).pass).toBe(false);
    expect(judge(live, steady(400, 22.1, 1)).pass).toBe(false);
    expect(judge(live, steady(400, 20, 4)).pass).toBe(false);
  });

  it('fails when the branch canvas was ever narrower, even in a single run', () => {
    const branch = [...steady(400, 20, 1).slice(1), { busy: 400, gap: 20, long: 1, canvas: 1080 }];
    expect(judge(live, branch).pass).toBe(false);
  });
});
