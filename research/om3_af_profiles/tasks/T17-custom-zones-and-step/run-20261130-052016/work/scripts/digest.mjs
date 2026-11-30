import { readFileSync } from 'node:fs';
import { decode } from '../../ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/codec_v3.mjs';

function show(id) {
  const e = JSON.parse(readFileSync('work/out/r2/04-reopen-' + id + '/extra.json', 'utf8'));
  const rec = e.loaded && e.loaded.stored && e.loaded.stored.record;
  const dec = rec ? decode(Uint8Array.from(rec)) : null;
  const line = {
    id,
    zone: dec && dec.zone.landscape,
    pos: dec && dec.position.landscape,
    kind: dec && dec.kind,
    dim: dec && dec.dim,
    liveDim: e.loaded && e.loaded.dim,
    live: e.loaded && e.loaded.zoneLive,
    mir: e.loaded && e.loaded.mirrorZone,
    down: e.afterAfDown && e.afterAfDown.consumer,
    up: e.afterAfUp && e.afterAfUp.consumer,
    s1: e.afterS1 && e.afterS1.consumer,
  };
  console.log(JSON.stringify(line));
}
for (const id of ['c1', 'c2', 'c4', 'c3']) show(id);
