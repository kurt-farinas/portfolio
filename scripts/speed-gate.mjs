// Does one frame of the 3D room cost more than on the live version? Runs profile-desk-performance.mjs on both in turns and compares the middle of the runs.
// Serve the live build on 4181 and the branch build on 4182 first; nothing else heavy may run meanwhile.
// Usage: node scripts/speed-gate.mjs 1440x900:6 2560x1440:6   (window : pairs of runs)
// EXTRA_MS (see the profile script) slows only the branch side down on purpose, to check that the gate can see a real slowdown.
import { execFileSync, spawn } from 'node:child_process';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const URLS = { live: 'http://localhost:4181', branch: 'http://localhost:4182' };
const PHASES = ['idle', 'sweep'];
const MEASURES = ['cpu', 'gpu'];
const RUN_LIMIT_MS = 100000;
const CALM_LIMIT_MS = 30 * 60000;

const middle = values => {
  const sorted = [...values].sort((a, b) => a - b), half = sorted.length / 2;
  return (sorted[Math.ceil(half) - 1] + sorted[Math.floor(half)]) / 2;
};
const round = value => Math.round(value * 1000) / 1000;

// Pointer moves land unevenly between frames, so live against itself already differs by 11% on that one line (standards/realtime-3d.md).
export function judge(liveRuns, branchRuns, phase, measure) {
  const allowed = phase === 'sweep' && measure === 'cpu' ? 1.15 : 1.1;
  const live = round(middle(liveRuns)), branch = round(middle(branchRuns)), limit = round(live * allowed);
  return { live, branch, limit, pass: branch <= limit };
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

export async function calm() {
  const until = Date.now() + CALM_LIMIT_MS;
  for (;;) {
    const load = await pcLoad();
    if (load <= 40 && !game()) return load;
    if (Date.now() > until) throw new Error(`The PC stayed busy for 30 minutes (load ${load}%, game ${game() || 'none'})`);
  }
}

function profile(side, viewport) {
  const env = { ...process.env, CPU_THROTTLE: '1', VIEWPORT: viewport, ROOM_ONLY: '1' };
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

// '-' means the graphics chip gave no timings.
const read = (text, phase) => {
  const found = text.match(new RegExp(`^${phase} .*cpu ([\\d.]+)ms  gpu ([\\d.]+|-)ms`, 'm'));
  return found && { cpu: +found[1], gpu: found[2] === '-' ? null : +found[2] };
};

async function run(side, viewport, number) {
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    const load = await calm();
    const [code, text] = await profile(side, viewport);
    const result = Object.fromEntries(PHASES.map(phase => [phase, read(text, phase)]));
    if (code === 0 && PHASES.every(phase => result[phase])) {
      console.log(`${side.padEnd(6)} ${viewport} run ${number} load ${load}% | ${PHASES.map(phase => `${phase}: cpu ${result[phase].cpu}  gpu ${result[phase].gpu ?? '-'}`).join(' | ')}`);
      return result;
    }
    console.log(`${side} ${viewport} run ${number} try ${attempt} did not finish (${code}): ${text.slice(-400)}`);
  }
  throw new Error('A run failed 3 times');
}

async function main(setups) {
  let failed = 0;
  for (const [viewport, pairs] of setups.map(setup => setup.split(':'))) {
    const runs = { live: [], branch: [] };
    // live-branch, branch-live, ...: a PC that slowly gets busier hurts both sides alike.
    for (let i = 0; i < Number(pairs); i += 1) for (const side of i % 2 ? ['branch', 'live'] : ['live', 'branch']) runs[side].push(await run(side, viewport, i + 1));
    for (const phase of PHASES) for (const measure of MEASURES) {
      const [liveRuns, branchRuns] = [runs.live, runs.branch].map(side => side.map(r => r[phase][measure]));
      if ([...liveRuns, ...branchRuns].includes(null)) { console.log(`GATE ${viewport} ${phase} ${measure}: NOT MEASURED, the graphics chip gave no timings`); continue; }
      const { live, branch, limit, pass } = judge(liveRuns, branchRuns, phase, measure);
      if (!pass) failed += 1;
      console.log(`GATE ${viewport} ${phase} ${measure}: ${pass ? 'PASS' : 'FAIL'}  live ${live}  branch ${branch}  limit ${limit}`);
    }
  }
  console.log(failed ? `${failed} line(s) FAILED` : 'All lines passed');
  process.exitCode = failed ? 1 : 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.length < 3) { console.error('Usage: node scripts/speed-gate.mjs <window:pairs ...>'); process.exitCode = 1; } else await main(process.argv.slice(2));
}
