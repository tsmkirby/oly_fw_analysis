// Deeper static reads: RTOS waits inside E147's touch driver, completion flag, gesture mask,
// slave/register, event-map candidate, and the three cursor bindings' rectangles.
import fs from 'node:fs';
import { callAt, imageBase } from '../../om-emu/emu/src/fw/facts.mjs';
import { insnLength } from '../../om-emu/emu/src/core/cpu.mjs';
import { PORTS } from '../../om-emu/emu/src/fw/ports.mjs';

const img = fs.readFileSync('inputs/00_0100_50000020.decoded.bin');
const res = fs.readFileSync('inputs/02_0106_458c0020.decoded.bin');
const lines = [];
const log = (s) => { lines.push(s); console.log(s); };
const h8 = (v) => '0x' + (v >>> 0).toString(16).padStart(8, '0');
const u32 = (b, o) => (b[o] | b[o + 1] << 8 | b[o + 2] << 16 | b[o + 3] << 24) >>> 0;
const u16 = (b, o) => b[o] | (b[o + 1] << 8);
const s16 = (b, o) => { const v = u16(b, o); return v & 0x8000 ? v - 0x10000 : v; };
const { base } = imageBase(img);
const ORIGIN = 0x50000000;
const off = (a) => a - ORIGIN;
const rt = (fileOff) => (base + fileOff) >>> 0;

const RTOS = new Map([
  [0x5002bd01, 'OlyEvSt'], [0x5002bd77, 'iOlyEvSt'], [0x5002bdd8, 'OlyEvWt'], [0x5002bedd, 'OlyEvCl'],
  [0x5002c067, 'OlyQeRd'], [0x5002c151, 'OlyQeWr'], [0x5002c33e, 'OlySmWt'], [0x5002c41f, 'OlySmSi'],
  [0x5002c48a, 'OlySmSi2'], [0x5002c546, 'OlyTaSt'], [0x5002c5da, 'OlyTaSp'], [0x5002c6a7, 'OlyTaWu'],
  [0x5002c6e5, 'OlyTaSS'], [0x5002c701, 'OlyTaSE'], [0x5002bc86, 'OlyEvDl'], [0x5002bfec, 'OlyQeDl'],
  [0x5002c2c3, 'OlySmDl'], [0x5002c4cb, 'OlyTaDl'], [0x5002c285, 'word-0x5002c285'],
  [0x5004e424, 'iicWait'], [0x50047a34, 'errlog'],
]);

function callsIn(start, span) {
  const out = [];
  let p = off(start);
  const end = p + span;
  while (p < end && p + 1 < img.length) {
    if (img[p] === 0xdf || img[p] === 0xde) break;
    const c = callAt(img, p);
    if (c) { out.push([ORIGIN + p, ORIGIN + c.to]); p += c.len; }
    else p += insnLength(img[p], img[p + 1]);
  }
  return out;
}

log(`image runtime base ${h8(base)} res bytes ${res.length}`);
log('port has OlySmWt key? ' + (0x5002c33e in PORTS.E147) + ' E146 ' + h8(PORTS.E146[0x5002c33e] ?? 0));
log('port has OlyTaSt key? ' + (0x5002c546 in PORTS.E147) + ' E146 ' + h8(PORTS.E146[0x5002c546] ?? 0));
log('port has OlyEvWt key? ' + (0x5002bdd8 in PORTS.E147) + ' E146 ' + h8(PORTS.E146[0x5002bdd8] ?? 0));

const fns = [0x501f1f31, 0x501f2021, 0x501f22c8, 0x501f23df, 0x501f2a65, 0x501f2c92, 0x501f2fc9, 0x501f3072, 0x501f319f, 0x501f3225, 0x501f3231, 0x501f323d, 0x501f34fd, 0x501f352f, 0x501f35fb, 0x501f36b4, 0x501f3a95, 0x5002c285, 0x5002c33e];
log('--- direct calls ---');
for (const f of fns) {
  const cs = callsIn(f, 0x180);
  const named = cs.map(([at, to]) => `${h8(at)}->${RTOS.get(to) ?? h8(to)}`);
  log(`${h8(f)} ${named.join(' | ')}`);
}

// halfword loads of candidate flags inside the driver
function halfLoads(word) {
  const b = [word & 255, (word >>> 8) & 255, (word >>> 16) & 255, (word >>> 24) & 255];
  const at = [];
  for (let p = img.indexOf(0xfc); p >= 0 && p + 6 <= img.length; p = img.indexOf(0xfc, p + 1)) {
    if ((img[p + 1] & 0xfc) === 0xac && img[p + 2] === b[0] && img[p + 3] === b[1] && img[p + 4] === b[2] && img[p + 5] === b[3]) at.push(ORIGIN + p);
  }
  return at;
}
log('--- loads of completion-candidate words ---');
for (const w of [0x60042e68, 0x60042f0a, 0x60043016, 0x60043018, 0x6004329a, 0x60042d76]) {
  const at = halfLoads(w);
  log(`${h8(w)} half-loads ${at.length} ${at.slice(0, 12).map(h8).join(' ')}`);
}

// id word value
const idAt = 0x60042d76 - base;
log(`task id halfword at runtime 0x60042d76 file ${h8(idAt)} = ${u16(img, idAt)}`);

// gesture mask immediate 0x11f1 near mask function: search mov 0x11f1 in driver
log('--- imm 0x11f1 / 0x1f1 in driver ---');
{
  const a0 = off(0x501f1f00), a1 = off(0x501f4500);
  for (let p = a0; p < a1; p++) {
    if (img[p] === 0xfc && (img[p + 1] & 0xec) === 0xcc) {
      const v = u32(img, p + 2);
      if (v === 0x11f1 || v === 0x1f1 || v === 0x40) log(`  mov ${h8(v)} at ${h8(ORIGIN + p)}`);
    }
  }
}

// register byte 2 next to slave 0x70 sites
log('--- context of mov 0x70,d0 ---');
for (const a of [0x501f264a, 0x501f2685, 0x501f3249, 0x501f34e8]) {
  const p = off(a);
  const cs = [];
  for (let q = p; q < p + 24; ) {
    const c = callAt(img, q);
    if (c) { cs.push(h8(ORIGIN + c.to)); q += c.len; } else q += insnLength(img[q], img[q + 1]);
  }
  log(`  ${h8(a)} following calls ${cs.join(' ')} bytes ${[...img.subarray(p, p + 16)].map((b) => b.toString(16).padStart(2, '0')).join('')}`);
}

// who calls the completion wait 0x501f35fb and OlyEvSt/iOlyEvSt from the driver
log('--- callers of wait 0x501f35fb and of OlyEvSt inside 0x501e0000..0x50200000 ---');
{
  const targets = new Map([[off(0x501f35fb), 'wait35fb'], [off(0x5002bd01), 'OlyEvSt'], [off(0x5002bd77), 'iOlyEvSt'], [off(0x5002c546), 'OlyTaSt'], [off(0x5002c33e), 'OlySmWt']]);
  const hits = new Map([...targets.values()].map((n) => [n, []]));
  const lo = off(0x501d0000), hi = off(0x50210000);
  for (let p = lo; p < hi; p++) {
    const c = callAt(img, p);
    if (!c) continue;
    const name = targets.get(c.to);
    if (name) hits.get(name).push(h8(ORIGIN + p));
  }
  for (const [n, xs] of hits) log(`  ${n} ${xs.length} ${xs.slice(0, 20).join(' ')}`);
}

// event map: search both images for the E143 neighbourhood 39 f8 .. 3a f8 .. 00 91 at stride 8
function findMap(buf, label, origin) {
  const hits = [];
  for (let p = 0; p + 24 < buf.length; p++) {
    if (buf[p] === 0x39 && buf[p + 1] === 0xf8 && buf[p + 8] === 0x3a && buf[p + 9] === 0xf8 && buf[p + 16] === 0x00 && buf[p + 17] === 0x91) {
      hits.push(origin + p);
    }
  }
  log(`${label} f839/f83a/9100 stride-8 hits ${hits.length} ${hits.slice(0, 8).map(h8).join(' ')}`);
  // also plain 00 91 aligned as a u16 message in an 8-byte record: count clusters
  let n = 0;
  for (let p = 0; p + 2 < buf.length; p++) if (buf[p] === 0x00 && buf[p + 1] === 0x91) n++;
  log(`${label} raw 00 91 count ${n}`);
}
findMap(img, 'main', ORIGIN);
findMap(res, 'res', 0);

// bindings: class 0x8003 id 2017/2031/2034
function findBind(buf, origin, label) {
  const wants = [[0x07e1, 2017], [0x07ef, 2031], [0x07f2, 2034]];
  for (const [id, name] of wants) {
    const pat = Buffer.from([0x03, 0x80, id & 255, id >> 8]);
    let o = buf.indexOf(pat), n = 0;
    while (o >= 0 && n < 6) {
      const rectp = u32(buf, o + 4);
      log(`${label} UI ${name} at ${h8(origin + o)} rect-ptr ${h8(rectp)} next u32s ${h8(u32(buf, o + 8))} ${h8(u32(buf, o + 12))}`);
      // if rect pointer falls in this buffer, decode two s16 rects
      const ro = rectp - origin;
      if (ro > 0 && ro + 16 <= buf.length) {
        const r = [];
        for (let k = 0; k < 8; k++) r.push(s16(buf, ro + 2 * k));
        log(`  rects ${r.join(',')}`);
      }
      n++;
      o = buf.indexOf(pat, o + 1);
    }
    if (n === 0) log(`${label} UI ${name} pattern not found`);
  }
}
findBind(img, ORIGIN, 'main-disasm');
findBind(img, base, 'main-runtime');
findBind(res, 0x458c0020, 'res-458c');

// task id and a few words around the touch static data the init stores
log('--- init stores ---');
for (const a of [0x62a678a6, 0x62a67898, 0x62a6793c, 0x62a67984]) {
  log(`  ${h8(a)} runtime-in-image? ${a >= base && a < base + img.length}`);
}

fs.mkdirSync('work/out', { recursive: true });
fs.writeFileSync('work/out/touch-deep.txt', lines.join('\n') + '\n');
