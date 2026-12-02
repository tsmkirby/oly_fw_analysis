import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
const sha = (p) => createHash('sha256').update(readFileSync(p)).digest('hex');

function diffSteps(aPath, bPath) {
  const a = readJson(aPath);
  const b = readJson(bPath);
  const diffs = [];
  if (a.length !== b.length) diffs.push({ kind: 'length', a: a.length, b: b.length });
  const n = Math.max(a.length, b.length);
  for (let i = 0; i < n; i++) {
    const left = a[i], right = b[i];
    if (!left || !right) { diffs.push({ i, missing: !left ? 'ours' : 'opus' }); continue; }
    const keys = [...new Set([...Object.keys(left), ...Object.keys(right)])];
    for (const k of keys) {
      const av = JSON.stringify(left[k]);
      const bv = JSON.stringify(right[k]);
      if (av !== bv) diffs.push({ i, id: left.id, key: k, ours: left[k], opus: right[k] });
    }
  }
  return { n: a.length, diffs };
}

const fields = ['id', 'consumer', 'cons', 'mirror0', 'live', 'owner', 'screen'];
function project(row) {
  const o = {};
  for (const k of fields) if (k in row) o[k] = row[k];
  return o;
}

const q11 = diffSteps('work/out/qm/q11-cand/qm-steps.json', 'ref/tasks/T29-quick-move-link-prototype/prototype/out/q06-cand/qm-steps.json');
const q12 = diffSteps('work/out/qm/q12-cand/qm-steps.json', 'ref/tasks/T29-quick-move-link-prototype/prototype/out/q05-cand/qm-steps.json');
console.log('Q11 vs q06 diffs', JSON.stringify(q11));
console.log('Q12 vs q05 diffs', JSON.stringify(q12));

function sessionMoves(p) {
  const rows = readFileSync(p, 'utf8').trim().split(/\n/).map((l) => JSON.parse(l));
  return rows.filter((r) => r.role === 'behaviour' && (Array.isArray(r.step) || (typeof r.step === 'string' && r.step.startsWith('qm-')) || (typeof r.label === 'string' && r.label.includes('QM:'))));
}
console.log('Q11 moves', JSON.stringify(sessionMoves('work/out/qm/q11-cand/session.jsonl'), null, 0));
console.log('Q12 moves', JSON.stringify(sessionMoves('work/out/qm/q12-cand/session.jsonl'), null, 0));

const ARROW = new Set([
  0x100000a, 0x100000b, 0x100000e, 0x100000f, 0x1000012, 0x1000013, 0x1000016, 0x1000017,
]);
function hitSummary(p) {
  const hits = readJson(p);
  const counts = {};
  const arrowWrap = [];
  const byOp = {};
  for (const h of hits) {
    counts[h.name] = (counts[h.name] || 0) + 1;
    if (h.name === 'wrap_entry' || (h.name && h.name.startsWith('poster_call'))) {
      const key = h.op + '|' + h.name;
      byOp[key] = byOp[key] || [];
      const row = { op: h.op, name: h.name, n: h.n, d0: h.d0, a1: h.a1, starA1: h.starA1 };
      byOp[key].push(row);
      if (h.name === 'wrap_entry' && ARROW.has(h.d0 >>> 0)) arrowWrap.push(row);
    }
  }
  return { n: hits.length, names: counts, arrowWrap, wrapOps: Object.keys(byOp).filter((k) => k.includes('wrap_entry') || k.includes('poster')) };
}
for (const id of ['q11-cand', 'q12-cand', 'q13-stock']) {
  const s = hitSummary('work/out/qm/' + id + '/hits.json');
  console.log('HITS', id, 'n', s.n);
  console.log('  poster/wrap name counts', JSON.stringify(Object.fromEntries(Object.entries(s.names).filter(([k]) => k.startsWith('poster') || k.startsWith('wrap')))));
  console.log('  arrow wrap_entry', JSON.stringify(s.arrowWrap));
}

const pngMod = await import(pathToFileURL(resolve('om-emu/emu/checks/lib/png.mjs')).href);
const { read_png } = pngMod;

function marksOf(file) {
  const [w, h, rows] = read_png(file);
  const rgb = Buffer.concat(rows);
  const seen = new Uint8Array(w * h);
  const on = (x, y) => {
    const i = (y * w + x) * 3;
    return rgb[i] === 31 && rgb[i + 1] === 31 && rgb[i + 2] === 31;
  };
  const marks = [];
  let n31 = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (on(x, y)) n31 += 1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const si = y * w + x;
      if (seen[si] || !on(x, y)) continue;
      let minX = x, minY = y, maxX = x, maxY = y, n = 0;
      const stack = [[x, y]];
      seen[si] = 1;
      while (stack.length) {
        const [cx, cy] = stack.pop();
        n += 1;
        if (cx < minX) minX = cx;
        if (cy < minY) minY = cy;
        if (cx > maxX) maxX = cx;
        if (cy > maxY) maxY = cy;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nx = cx + dx, ny = cy + dy;
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          const ni = ny * w + nx;
          if (seen[ni] || !on(nx, ny)) continue;
          seen[ni] = 1;
          stack.push([nx, ny]);
        }
      }
      if (n >= 8) marks.push({ x: minX, y: minY, w: maxX - minX + 1, h: maxY - minY + 1, n });
    }
  }
  marks.sort((a, b) => a.y - b.y || a.x - b.x);
  let cx = null, cy = null;
  if (marks.length) {
    const minX = Math.min(...marks.map((m) => m.x));
    const minY = Math.min(...marks.map((m) => m.y));
    const maxX = Math.max(...marks.map((m) => m.x + m.w - 1));
    const maxY = Math.max(...marks.map((m) => m.y + m.h - 1));
    cx = (minX + maxX) / 2;
    cy = (minY + maxY) / 2;
  }
  return { file, w, h, n31, marks, center: cx == null ? null : [cx, cy] };
}

const shots = [
  ['after-moves', 'work/out/qm/screens/t28r2-q11-after-moves.png', 'ref/tasks/T29-quick-move-link-prototype/prototype/out/screens/t28r2-q06-after-moves.png', 391],
  ['afon-held2', 'work/out/qm/screens/t28r2-q11-afon-held2.png', 'ref/tasks/T29-quick-move-link-prototype/prototype/out/screens/t28r2-q06-afon-held2.png', 391],
  ['a1-held', 'work/out/qm/screens/t28r2-q12-a1-held.png', 'ref/tasks/T29-quick-move-link-prototype/prototype/out/screens/t28r2-q05-a1-held.png', 526],
  ['a2-held', 'work/out/qm/screens/t28r2-q12-a2-held.png', 'ref/tasks/T29-quick-move-link-prototype/prototype/out/screens/t28r2-q05-a2-held.png', 400],
];
for (const [name, ours, opus, index] of shots) {
  const m = marksOf(ours);
  const same = sha(ours) === sha(opus);
  const col = index % 39, row = Math.floor(index / 39);
  console.log('SHOT', name, 'index', index, 'col', col, 'row', row, 'png_match_opus', same, 'frame', m.w + 'x' + m.h, 'n31', m.n31, 'center', JSON.stringify(m.center), 'marks', JSON.stringify(m.marks));
}

const q13 = readJson('work/out/qm/q13-stock/samples.json');
const held = q13.filter((s) => s.id.startsWith('held-') || s.id === 'afon-held' || s.id === 'afon-up' || s.id === 'free-right-after' || s.id === 'boot');
console.log('Q13 samples', JSON.stringify(held.map((s) => ({
  id: s.id, live: s.live, owner: s.owner, screen: s.gui && s.gui.screen, gui: s.gui && s.gui.id, name: s.gui && s.gui.name, pressed: s.pressed,
})), null, 0));
