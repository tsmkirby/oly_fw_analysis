// Recompute caller-two-up from saved stacks. No emulator.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const WRITER = [0x609b3c79, 0x609b3d6d];
function slot(row, alloc) {
  const i = (row.callValue + alloc) / 4;
  if (!Number.isInteger(i) || i < 0 || i >= row.stack.length) return null;
  return row.stack[i];
}
function caller2(row) {
  const back = parseInt(row.back, 16);
  if (back >= WRITER[0] && back <= WRITER[1]) return { how: 'writer-frame+0x20', addr: slot(row, 0x20) };
  if (back === 0x6041a202) return { how: 'wrapper-frame+0x4', addr: slot(row, 0x4) };
  if (back === 0x60a8f789) return { how: 'reconcile-frame+0x30', addr: slot(row, 0x30) };
  if (back === 0x60a8f15f) return { how: 'single-overlay-caller', addr: '0x60a8f608' };
  return { how: 'unmapped', addr: null };
}
const sessions = ['disp-seed-a', 'disp-seed-b', 'disp-k2', 'disp-k1'];
const lines = ['# Caller two levels up, recomputed from saved stacks', ''];
for (const id of sessions) {
  const rows = JSON.parse(readFileSync(resolve('work/out/' + id + '/reads.json'), 'utf8'));
  const outside = rows.filter((r) => r.outside && !r.substituted);
  lines.push('## ' + id + ' outside ' + outside.length);
  const groups = new Map();
  for (const r of outside) {
    const c = caller2(r);
    const k = [r.key, r.back, r.answer, c.addr, c.how].join(' ');
    const g = groups.get(k) || { n: 0, idx: {}, ret: {}, cat: {} };
    g.n += 1;
    g.idx[r.index] = (g.idx[r.index] || 0) + 1;
    g.ret[r.ret] = (g.ret[r.ret] || 0) + 1;
    g.cat[r.category] = (g.cat[r.category] || 0) + 1;
    groups.set(k, g);
  }
  for (const [k, g] of groups) {
    lines.push('- ' + g.n + ' ' + k + ' idx ' + JSON.stringify(g.idx) + ' ret ' + JSON.stringify(g.ret) + ' cat ' + JSON.stringify(g.cat));
  }
  const subs = rows.filter((r) => r.substituted);
  lines.push('substitutions ' + subs.length);
  const sg = new Map();
  for (const r of subs) {
    const k = r.key + ' ' + r.back + ' ' + r.answer;
    sg.set(k, (sg.get(k) || 0) + 1);
  }
  for (const [k, n] of sg) lines.push('- sub ' + n + ' ' + k);
  lines.push('');
}
writeFileSync(resolve('work/out/caller2.md'), lines.join('\n'));
process.stdout.write('wrote caller2\n');
