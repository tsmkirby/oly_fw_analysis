// T13g correction, observation process 04.
// Faithful disp-seed-a through the e8 after-state only.
// gate.perform(op, value) uses the accepted value argument. No watches.
// Stops before e9 so the e8 live cells and half buffer can be checked first.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import {
  WS, rewriteHarnessRef, acceptedValue, namedReads, sameBytes, runDispSeedA,
  WANT_LIVE, WANT_HALF, hex,
} from './lib-drive-v2.mjs';

const OUT = path.join(WS, 'work/out/v2');
const CMD = path.join(OUT, 'cmd');
const SESSION = path.join(OUT, 'session-fid');

function log(line) {
  fs.mkdirSync(OUT, { recursive: true });
  fs.appendFileSync(path.join(OUT, 'progress-fid.txt'), line + '\n');
  process.stdout.write(line + '\n');
}

function openCmd() {
  fs.mkdirSync(CMD, { recursive: true });
  fs.writeFileSync(path.join(CMD, '04.cmd.txt'), 'node26 work/scripts/obs-fidelity-v2.mjs\n');
  process.on('exit', (code) => {
    try { fs.writeFileSync(path.join(CMD, '04.exit'), String(code ?? 0) + '\n'); } catch { /* the shell can still record it */ }
  });
}

async function main() {
  openCmd();
  rewriteHarnessRef();
  const edges = [];
  const plants = [];
  log('start ' + new Date().toISOString() + ' valuePassing=exec_v3');
  const { result } = await runDispSeedA({
    outDir: SESSION,
    sessionFile: path.join(SESSION, 'session-disp-seed-a.jsonl'),
    tag: 'disp-seed-a',
    async drive(ctx, kit) {
      const modelMod = await kit.use('src/fw/model.mjs');
      const menuMod = await kit.use('src/lab/menu.mjs');
      const display = await kit.use('src/lab/display.mjs');
      const png = await kit.use('checks/lib/png.mjs');
      const vscMod = await kit.use('src/dev/vsc.mjs');
      const c1 = await kit.use('src/dev/vsccompose.mjs');
      const c2 = await kit.use('src/dev/vsccompose2.mjs');
      const board = await kit.use('src/fw/board.mjs');
      const env = {
        modelMod, menuMod,
        wordsToRgb: display.words_to_rgb,
        writePng: png.write_png,
        refs: { idlePeriodMs: kit.k1eA.idlePeriodMs, boundMs: kit.k1eA.boundMs },
        outDir: SESSION,
        passive: { compose: c1.compose, compose2: c2.compose2, kind: board.BOARD.vsc.kind, DEVICE: display.DEVICE, D: vscMod.D },
        presence: () => ({ ok: true, problems: [] }),
      };
      if (modelMod.MODEL !== 'E147') throw new Error('model ' + modelMod.MODEL);
      await kit.driveSession(ctx, kit.spec, async ({ gate }) => {
        for (const op of kit.spec.ops) {
          const value = acceptedValue(op);
          if (op.action === 'set') {
            plants.push({
              id: op.id, setterKey: hex(op.setterKey), index: op.index,
              declared: op.value, passed: value,
            });
            log('plant ' + op.id + ' key=' + hex(op.setterKey) + ' index=' + op.index + ' passed=' + value);
          }
          log('op ' + op.id);
          const before = { id: op.id, when: 'before', named: namedReads(ctx.l.sim) };
          edges.push(before);
          await gate.perform(op, value);
          const after = { id: op.id, when: 'after', named: namedReads(ctx.l.sim) };
          edges.push(after);
          const live = after.named.live1dd1.bytes.join(',');
          const half = after.named.half.bytes.join(',');
          log('done ' + op.id + ' live=' + live + ' half=' + half + ' consumer=' + after.named.consumer.bytes.join(','));
          if (op.id === 'seed-a-e8') {
            log('stop after seed-a-e8 before e9');
            break;
          }
        }
      }, env);
    },
  });
  const e8 = edges.find((e) => e.id === 'seed-a-e8' && e.when === 'after');
  const live = e8 ? e8.named.live1dd1.bytes : null;
  const half = e8 ? e8.named.half.bytes : null;
  const liveMatch = sameBytes(live, WANT_LIVE);
  const halfMatch = sameBytes(half, WANT_HALF);
  const body = {
    valuePassing: 'gate.perform(op, op.value)',
    stoppedAfter: 'seed-a-e8',
    runZoneOk: !!(result && result.ok),
    plants,
    e8After: e8 || null,
    live: { addr: '0x62920982', bytes: live, want: WANT_LIVE, match: liveMatch },
    half: { addr: '0xa33f2ce0', bytes: half, want: WANT_HALF, match: halfMatch },
    match: liveMatch && halfMatch,
  };
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, 'fidelity.json'), JSON.stringify(body, null, 2) + '\n');
  log('FIDELITY live ' + (live ? live.join(',') : 'missing') + ' ' + (liveMatch ? 'MATCH' : 'MISMATCH'));
  log('FIDELITY half ' + (half ? half.join(',') : 'missing') + ' ' + (halfMatch ? 'MATCH' : 'MISMATCH'));
  log('FIDELITY ' + (body.match ? 'MATCH' : 'MISMATCH') + ' runZoneOk=' + body.runZoneOk);
  if (!body.match) process.exitCode = 2;
}

main().catch((e) => {
  log('FATAL ' + String(e && e.stack || e));
  process.exitCode = 1;
});
