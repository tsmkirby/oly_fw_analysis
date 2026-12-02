// Static walk of FUN_6041931e. No Player, no session.
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

process.env.OM_EMU_MODEL = 'E147';
process.env.OM_EMU_NVRAM = 'off';
const ROOT = resolve('.');
const tree = resolve(ROOT, 'om-emu-touch');
const { loadImage } = await import(pathToFileURL(resolve(tree, 'emu/checks/lib/env.mjs')).href);
const { IMAGE_BASE } = await import(pathToFileURL(resolve(tree, 'emu/src/fw/model.mjs')).href);
const { insnLength } = await import(pathToFileURL(resolve(tree, 'emu/src/core/cpu.mjs')).href);
const rom = loadImage();
const start = 0x6041931e;
const end = 0x60419363;
const rows = [];
let a = start;
while (a < end) {
  const i = a - IMAGE_BASE;
  const op = rom[i];
  const len = insnLength(op, rom[i + 1] ?? 0);
  const bytes = [...rom.subarray(i, i + len)].map((b) => b.toString(16).padStart(2, '0')).join(' ');
  rows.push({ addr: '0x' + a.toString(16), op: '0x' + op.toString(16), len, bytes });
  a += len;
}
console.log(JSON.stringify({ endReached: a === end, stopped: '0x' + a.toString(16), rows }, null, 2));
