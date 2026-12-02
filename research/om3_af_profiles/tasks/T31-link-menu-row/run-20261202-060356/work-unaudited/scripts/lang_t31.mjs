// Read English UI strings from resource 0101. No emulator session.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

process.env.OM_EMU_MODEL = 'E147';
const res = await import(pathToFileURL(resolve('om-emu/emu/src/lab/resources.mjs')).href);
const image = readFileSync(resolve('inputs/00_0100_50000020.decoded.bin'));
const block = readFileSync(resolve('om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin'));
const langs = res.languages(image, block);
const lines = [];
const P = (s = '') => lines.push(s);
P('languages ' + langs.map((l) => l.win + ':' + l.lang + ' rec ' + l.strings_record).join(', '));
const en = langs.find((l) => l.win === 'enu');
if (!en) throw new Error('no enu');
const table = new res.StringTable(en.strings_record, res.raw_record(en.strings_record, block));
P('enu count ' + table.count + ' tag ' + table.tag);

const show = (id) => {
  let t = null;
  let err = null;
  try { t = table.text(id).replaceAll('\r', '\\r').replaceAll('\n', '\\n'); }
  catch (e) { err = String(e && e.message || e); }
  P(`  ${id.toString(16)} ${err ? 'ERR ' + err : JSON.stringify(t)}`);
};

for (const id of [0x5b4, 0xc6, 0x01a8, 0x0dd2, 0x124f, 0x127b, 0x1279, 0x127c, 0x127d, 0xf2a, 0xf29, 5226, 5364, 6745]) show(id);

// exact Off / On
const exact = { Off: [], On: [], OFF: [], ON: [] };
for (let id = 0; id < table.count; id++) {
  let t;
  try { t = table.text(id); } catch { continue; }
  if (Object.hasOwn(exact, t)) exact[t].push(id);
}
for (const [k, v] of Object.entries(exact)) P(`exact ${JSON.stringify(k)} n ${v.length} ${v.slice(0, 12).map((x) => '0x' + x.toString(16)).join(' ')}`);

writeFileSync(resolve('work/out/strings-enu.txt'), lines.join('\n') + '\n');
console.log(lines.join('\n'));
