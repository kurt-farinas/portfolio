// Is the branch slower than the live version? Runs profile-desk-performance.mjs on both in turns and compares the middle of the runs.
// Serve the live build on 4181 and the branch build on 4182 first; nothing else heavy may run meanwhile.
// Usage: node scripts/speed-gate.mjs 4:1440x900:6 6:1440x900:6 4:2560x1440:6   (CPU slowdown : window : pairs of runs)
// EXTRA_MS=2 slows only the branch side down on purpose, to check that the gate can see a real slowdown.
import { execFileSync, spawn } from 'node:child_process';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const URLS = { live: 'http://localhost:4181', branch: 'http://localhost:4182' };
const PHASES = ['idle', 'sweep'];
const RUN_LIMIT_MS = 100000;
const CALM_LIMIT_MS = 30 * 60000;

const middle = values => {
  const sorted = [...values].sort((a, b) => a - b), half = sorted.length / 2;
  return (sorted[Math.ceil(half) - 1] + sorted[Math.floor(half)]) / 2;
};
// The canvas is the narrowest of all runs, not the middle: a room that lowered its resolution even once hides a slowdown.
const summary = runs => ({ busy: middle(runs.map(r => r.busy)), gap: middle(runs.map(r => r.gap)), long: middle(runs.map(r => r.long)), canvas: Math.min(...runs.map(r => r.canvas)) });
const round = value => Math.round(value * 100) / 100;

export function judge(liveRuns, branchRuns) {
  const live = summary(liveRuns), branch = summary(branchRuns);
  const limit = { busy: round(live.busy * 1.15), gap: round(live.gap * 1.1), long: live.long + 2, canvas: live.canvas };
  return { live, branch, limit, pass: branch.busy <= limit.busy && branch.gap <= limit.gap && branch.long <= limit.long && branch.canvas >= limit.canvas };
}

const cpuTimes = () => os.cpus().reduce(([busy, all], { times }) => {
  const total = Object.values(times).reduce((a, b) => a + b);
  return [busy + total - times.idle, all + total];
}, [0, 0]);
async function pcLoad() {
  const before = cpuTimes();
  await new Promise(done => setTimeout(done, 3000));
  const after = cpuTimes();
  return Math.round(100 * (after[0] - before[0]) / (after[1] - before[1]));
}
const game = () => process.platform === 'win32' && execFileSync('tasklist', { encoding: 'utf8' }).match(/VALORANT-Win64|LeagueClient|cs2\.exe|RobloxPlayer/i)?.[0];

async function calm() {
  const until = Date.now() + CALM_LIMIT_MS;
  for (;;) {
    const load = await pcLoad();
    if (load <= 40 && !game()) return load;
    if (Date.now() > until) throw new Error(`The PC stayed busy for 30 minutes (load ${load}%, game ${game() || 'none'})`);
  }
}

function profile(side, cpu, viewport) {
  const env = { ...process.env, CPU_THROTTLE: cpu, VIEWPORT: viewport, ROOM_ONLY: '1' };
  if (side === 'live') delete env.EXTRA_MS;
  return new Promise(done => {
    const child = spawn(process.execPath, [fileURLToPath(new URL('./profile-desk-performance.mjs', import.meta.url)), URLS[side]], { env });
    let text = '';
    const timer = setTimeout(() => {
      text += '\nstopped: over the time limit';
      // The browser is a child of the run, so stop the whole tree.
      if (process.platform === 'win32') execFileSync('taskkill', ['/PID', String(child.pid), '/T', '/F'], { stdio: 'ignore' }); else child.kill();
    }, RUN_LIMIT_MS);
    child.stdout.on('data', data => { text += data; });
    child.stderr.on('data', data => { text += data; });
    child.on('close', code => { clearTimeout(timer); done([code, text]); });
  });
}

const read = (text, phase) => {
  const found = text.match(new RegExp(`^${phase} .*busy ([\\d.]+)ms/s  gap ([\\d.]+)ms  long (\\d+)  canvas (\\d+)px`, 'm'));
  return found && { busy: +found[1], gap: +found[2], long: +found[3], canvas: +found[4] };
};
const show = r => `busy ${r.busy.toFixed(0)}  gap ${r.gap.toFixed(2)}  long ${r.long}  canvas ${r.canvas}`;

async function run(side, cpu, viewport, number) {
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    const load = await calm();
    const [code, text] = await profile(side, cpu, viewport);
    const result = Object.fromEntries(PHASES.map(phase => [phase, read(text, phase)]));
    if (code === 0 && PHASES.every(phase => result[phase])) {
      console.log(`${side.padEnd(6)} ${cpu}x ${viewport} run ${number} load ${load}% | ${PHASES.map(phase => `${phase}: ${show(result[phase])}`).join(' | ')}`);
      return result;
    }
    console.log(`${side} ${cpu}x ${viewport} run ${number} try ${attempt} did not finish (${code}): ${text.slice(-400)}`);
  }
  throw new Error('A run failed 3 times');
}

async function main(setups) {
  let failed = 0;
  for (const [cpu, viewport, pairs] of setups.map(setup => setup.split(':'))) {
    const runs = { live: [], branch: [] };
    // live-branch, branch-live, ...: a PC that slowly gets busier hurts both sides alike.
    for (let i = 0; i < Number(pairs); i += 1) for (const side of i % 2 ? ['branch', 'live'] : ['live', 'branch']) runs[side].push(await run(side, cpu, viewport, i + 1));
    for (const phase of PHASES) {
      const { live, branch, limit, pass } = judge(runs.live.map(r => r[phase]), runs.branch.map(r => r[phase]));
      if (!pass) failed += 1;
      console.log(`GATE ${cpu}x ${viewport} ${phase}: ${pass ? 'PASS' : 'FAIL'}\n  live   ${show(live)}\n  branch ${show(branch)}\n  limit  ${show(limit)}`);
    }
  }
  console.log(failed ? `${failed} line(s) FAILED` : 'All lines passed');
  process.exitCode = failed ? 1 : 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.length < 3) { console.error('Usage: node scripts/speed-gate.mjs <cpu:viewport:pairs ...>'); process.exitCode = 1; } else await main(process.argv.slice(2));
}
