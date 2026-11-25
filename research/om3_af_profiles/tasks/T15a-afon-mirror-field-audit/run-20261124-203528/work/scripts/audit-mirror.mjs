// T15a: mirror-byte audit from the accepted run-4 identity and the v9 hook.
// Reads ref only. Writes under work/out.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const ID_PATH = join(ROOT, 'ref/tasks/T13d-display-proof/run-20261124-192825/work/out/t13d4-identity/identity.json');
const HOOK = 'ref/tasks/T13d-display-proof/run-20261124-192825/work/harness/afon_hooks_v9.mjs';
const WRITER = 'ref/analysis/button-af/readiness/t8d-afon-target-record/out/disasm-writer-t8d2.txt';
const CONV = 'ref/analysis/button-af/readiness/t8d-afon-target-record/out/disasm-converter-t8d2.txt';
const OUT = join(ROOT, 'work/out');
mkdirSync(OUT, { recursive: true });

const codec = await import(pathToFileURL(join(ROOT, 'ref/analysis/button-af/readiness/t10b-afon-profile-codec/scripts/codec_v2.mjs')).href);
const { encode, decode } = codec;

// LAYOUT and FACTORY from afon_hooks_v9.mjs (LAYOUT) and lib_map_c1.mjs factorySlots().
const ROWS = [
  { key: 0x99a1, off: 0x00, n: 8, width: 1, factory: [2, 0, 2, 0, 2, 0, 5, 5] },
  { key: 0x9a41, off: 0x08, n: 2, width: 1, factory: [0, 1] },
  { key: 0x5962, off: 0x0a, n: 6, width: 2, factory: [526, 526, 526, 526, 526, 526] },
  { key: 0x1dd1, off: 0x16, n: 10, width: 1, factory: [3, 3, 3, 3, 3, 3, 3, 3, 3, 3] },
  { key: 0x84d1, off: 0x20, n: 1, width: 1, factory: [3] },
  { key: 0x88b2, off: 0x22, n: 1, width: 2, factory: [526] },
  { key: 0x90d1, off: 0x24, n: 8, width: 1, factory: [2, 2, 2, 2, 2, 2, 5, 5] },
  { key: 0x5a11, off: 0x2c, n: 11, width: 1, factory: [1, 1, 1, 0, 1, 0, 0, 0, 0, 1, 1] },
  { key: 0x1de1, off: 0x37, n: 8, width: 1, factory: [1, 1, 1, 1, 1, 1, 1, 1] },
  { key: 0x1df1, off: 0x3f, n: 8, width: 1, factory: [1, 1, 1, 1, 0, 0, 0, 0] },
];

function slotAt(offset) {
  for (const row of ROWS) {
    const end = row.off + row.n * row.width;
    if (offset >= row.off && offset < end) {
      const index = Math.floor((offset - row.off) / row.width);
      const byteIn = (offset - row.off) % row.width;
      const cell = row.factory[index];
      const factoryByte = row.width === 1 ? (cell & 0xff) : ((cell >> (8 * byteIn)) & 0xff);
      return { key: row.key, index, width: row.width, byteIn, factoryCell: cell, factoryByte };
    }
  }
  return null;
}

function u16(m, o) {
  return (m[o] | (m[o + 1] << 8)) >>> 0;
}

function profileOf(m) {
  return {
    zone: { landscape: m[0], exif6: m[4], exif8: m[2] },
    size: m[0x08],
    position: { landscape: u16(m, 0x0a), exif6: u16(m, 0x12), exif8: u16(m, 0x0e) },
    dim: Array.from(m.slice(0x16, 0x20)),
    step: Array.from(m.slice(0x37, 0x3f)),
  };
}

function encodeProfile(profile) {
  try {
    const bytes = Array.from(encode(profile));
    const back = decode(bytes);
    return { ok: true, bytes, hex: bytes.map((b) => b.toString(16).padStart(2, '0')).join(''), roundTrip: JSON.stringify(back) === JSON.stringify(profile) };
  } catch (e) {
    return { ok: false, error: e && e.name === 'RangeError' ? 'RangeError: ' + e.message : String(e && e.message || e) };
  }
}

// Named AF-ON consume paths. Editor-open MODE===1 slotAddr is recorded separately.
function consume(offset) {
  const paths = [];
  if (offset === 0 || offset === 2 || offset === 4) {
    paths.push('reader-back-zone');
    paths.push('display-zone');
  }
  if (offset === 0x08) {
    paths.push('reader-back-size');
    paths.push('writer-slot');
  }
  if ([0x0a, 0x0b, 0x0e, 0x0f, 0x12, 0x13].includes(offset)) {
    paths.push('reader-back-pos');
    paths.push('writer-88b2-substitute');
    paths.push('display-pos');
  }
  if (offset === 0x16 || offset === 0x17) paths.push('writer-slot');
  if (offset >= 0x16 && offset <= 0x1f) paths.push('display-dim');
  if (offset >= 0x18 && offset <= 0x1f) paths.push('reader-conv-dim');
  if (offset === 0x20) paths.push('writer-slot');
  if (offset === 0x3f) paths.push('writer-slot');
  return paths;
}

function encodedField(offset) {
  if (offset === 0) return 'zone.landscape';
  if (offset === 2) return 'zone.exif8';
  if (offset === 4) return 'zone.exif6';
  if (offset === 0x08) return 'size';
  if (offset === 0x0a || offset === 0x0b) return 'position.landscape';
  if (offset === 0x0e || offset === 0x0f) return 'position.exif8';
  if (offset === 0x12 || offset === 0x13) return 'position.exif6';
  if (offset >= 0x16 && offset <= 0x1f) return 'dim[' + (offset - 0x16) + ']';
  if (offset >= 0x37 && offset <= 0x3e) return 'step[' + (offset - 0x37) + ']';
  return '';
}

const PATH_CITE = {
  'reader-back-zone': 'afon_hooks_v9.mjs:272-278 reads EXT+bank(), bank() in {0,2,4}',
  'reader-back-size': 'afon_hooks_v9.mjs:280-285 reads EXT+0x08',
  'reader-back-pos': 'afon_hooks_v9.mjs:287-293 reads u16 at EXT+0x0a+2*bank()',
  'reader-conv-dim': 'afon_hooks_v9.mjs:296-301 reads EXT+0x16+index while inConv and key is 0x1dd1; converter indices 2..9 at disasm-converter-t8d2.txt:33-89',
  'writer-slot': 'afon_hooks_v9.mjs:261-265 reads slotAddr while inWriterForAfon; writer getter keys disasm-writer-t8d2.txt:2-34 (0x9a41[0], 0x1dd1[0], 0x1dd1[1], 0x84d1[0], 0x1df1[0]; 0x1e01[0] is not a mirror cell)',
  'writer-88b2-substitute': 'afon_hooks_v9.mjs:254-259 answers 0x88b2[0] from u16 at EXT+0x0a+2*bank(); writer requests 0x88b2[0] at disasm-writer-t8d2.txt:21-24',
  'display-zone': 'afon_hooks_v9.mjs:562-569 CALL 0x6041935b key 0x99a1 index 0 reads EXT+bank()',
  'display-pos': 'afon_hooks_v9.mjs:553-560 CALL 0x6041935b key 0x88b2 reads u16 at EXT+0x0a+2*bank()',
  'display-dim': 'afon_hooks_v9.mjs:573-583 SIZE_CALL 0x6041a1fb reads EXT+0x16+index for 0x1dd1 index 0..9',
};

const raw = readFileSync(ID_PATH);
const idHash = createHash('sha256').update(raw).digest('hex');
const body = JSON.parse(raw.toString('utf8'));
const sessions = { candidate: [], zcand: [] };
for (const key of Object.keys(body.rows)) {
  const parts = key.split(':');
  const session = parts[1];
  if (session !== 'candidate' && session !== 'zcand') continue;
  const op = parts.slice(2).join(':');
  const row = body.rows[key];
  sessions[session].push({ op, before: row.before, after: row.after });
}

function auditSession(name, ops) {
  const entry = ops.find((o) => o.before && o.after && o.before.flag !== 1 && o.after.flag === 1);
  if (!entry) throw new Error('no first editor entry in ' + name);
  const base = entry.after.mirror71;
  if (!base || base.length !== 71) throw new Error(name + ' mirror71 ' + (base && base.length));
  const transitions = Array.from({ length: 71 }, () => []);
  let seenEntry = false;
  for (const o of ops) {
    if (o.op === entry.op) { seenEntry = true; continue; }
    if (!seenEntry) continue;
    const b = o.before.mirror71;
    const a = o.after.mirror71;
    for (let i = 0; i < 71; i++) {
      if (b[i] !== a[i]) {
        transitions[i].push({
          op: o.op,
          before: b[i],
          after: a[i],
          flagBefore: o.before.flag,
          flagAfter: o.after.flag,
          pose: o.after.poseWord,
          vsBase: a[i] !== base[i],
        });
      }
    }
  }
  const exits = [];
  for (let n = 0; n < ops.length; n++) {
    const o = ops[n];
    if (o.before.flag === 1 && o.after.flag === 0) {
      const profile = profileOf(o.after.mirror71);
      const enc = encodeProfile(profile);
      const next = ops[n + 1];
      let nextDiff = null;
      if (next) {
        const d = [];
        for (let i = 0; i < 71; i++) if (next.after.mirror71[i] !== o.after.mirror71[i]) d.push(i);
        nextDiff = { op: next.op, offsets: d };
      }
      exits.push({
        op: o.op,
        poseWord: o.after.poseWord,
        mirror71: o.after.mirror71,
        profile,
        encode: enc,
        cell88b2: u16(o.after.mirror71, 0x22),
        kind: o.after.mirror71[0x20],
        priority: o.after.mirror71[0x3f],
        nextDiff,
      });
    }
  }
  return { entryOp: entry.op, baseline: base, baselineProfile: profileOf(base), transitions, exits, opCount: ops.length };
}

const audited = {
  candidate: auditSession('candidate', sessions.candidate),
  zcand: auditSession('zcand', sessions.zcand),
};

function csvEscape(s) {
  const t = String(s);
  if (/[",\n]/.test(t)) return '"' + t.replaceAll('"', '""') + '"';
  return t;
}

const header = [
  'offset', 'addr', 'key', 'index', 'width', 'byte_in_cell', 'factory_cell', 'factory_byte',
  'baseline_candidate', 'baseline_zcand', 'changed', 'transitions', 'consumed', 'consumed_paths',
  'encoded', 'encoded_field', 'gap',
];
const lines = [header.join(',')];
const gap = [];
const changed = [];
for (let off = 0; off < 71; off++) {
  const slot = slotAt(off);
  const paths = consume(off);
  const field = encodedField(off);
  const trans = [];
  for (const name of ['candidate', 'zcand']) {
    for (const t of audited[name].transitions[off]) {
      trans.push(name + ':' + t.op + '=' + t.after + '(from ' + t.before + ')');
    }
  }
  const isChanged = trans.length > 0;
  const isGap = isChanged && paths.length > 0 && !field;
  if (isChanged) changed.push(off);
  if (isGap) gap.push(off);
  const row = [
    '0x' + off.toString(16).padStart(2, '0'),
    '0x' + (0xa031eeb0 + off).toString(16),
    slot ? '0x' + slot.key.toString(16) : '',
    slot ? String(slot.index) : '',
    slot ? String(slot.width) : '',
    slot ? String(slot.byteIn) : '',
    slot ? String(slot.factoryCell) : '',
    slot ? String(slot.factoryByte) : '',
    String(audited.candidate.baseline[off]),
    String(audited.zcand.baseline[off]),
    isChanged ? 'yes' : 'no',
    trans.join('; '),
    paths.length ? 'yes' : 'no',
    paths.join('|'),
    field ? 'yes' : 'no',
    field,
    isGap ? 'yes' : 'no',
  ];
  lines.push(row.map(csvEscape).join(','));
}
writeFileSync(join(OUT, 'mirror-bytes.csv'), lines.join('\n') + '\n');

function deriv88(exit) {
  const v = exit.cell88b2;
  const p = exit.profile.position;
  const eq = [];
  if (v === p.landscape) eq.push('position.landscape');
  if (v === p.exif6) eq.push('position.exif6');
  if (v === p.exif8) eq.push('position.exif8');
  if (v === 526) eq.push('factory-526');
  return { value: v, equals: eq };
}

const projections = {
  identity_sha256: idHash,
  planSha: body.planSha,
  freezeSha: body.freezeSha,
  sessions: {},
  gap_offsets: gap.map((o) => '0x' + o.toString(16)),
  changed_offsets: changed.map((o) => '0x' + o.toString(16)),
  path_citations: PATH_CITE,
  bank: '0 landscape, 4 exif6, 2 exif8 (afon_hooks_v9.mjs bank() lines 221-228)',
};
for (const name of ['candidate', 'zcand']) {
  const a = audited[name];
  projections.sessions[name] = {
    opCount: a.opCount,
    firstEditorEntry: a.entryOp,
    baselineProfile: a.baselineProfile,
    baseline88b2: u16(a.baseline, 0x22),
    baselineKind: a.baseline[0x20],
    baselinePriority: a.baseline[0x3f],
    exits: a.exits.map((e) => ({
      op: e.op,
      poseWord: e.poseWord,
      profile: e.profile,
      encode: e.encode,
      cell88b2: deriv88(e),
      kind_0x84d1: e.kind,
      priority_0x1df1_0: e.priority,
      nextMirrorDiff: e.nextDiff,
    })),
    transitions: {},
  };
  for (let off = 0; off < 71; off++) {
    if (a.transitions[off].length) {
      projections.sessions[name].transitions['0x' + off.toString(16)] = a.transitions[off];
    }
  }
}

// Derivability of each gap byte against encoded fields at every exit and every transition.
projections.gap_derivability = {};
for (const off of gap) {
  const notes = [];
  for (const name of ['candidate', 'zcand']) {
    const a = audited[name];
    for (const t of a.transitions[off]) {
      const op = sessions[name].find((o) => o.op === t.op);
      const profile = profileOf(op.after.mirror71);
      notes.push({
        session: name,
        op: t.op,
        value: t.after,
        zone: profile.zone,
        size: profile.size,
        position: profile.position,
        dim0: profile.dim[0],
        dim1: profile.dim[1],
        equals_zone_landscape: t.after === profile.zone.landscape,
        equals_size: t.after === profile.size,
        equals_dim0: t.after === profile.dim[0],
        equals_position_lo: t.after === (profile.position.landscape & 0xff),
      });
    }
  }
  projections.gap_derivability['0x' + off.toString(16)] = notes;
}

// 0x88b2 word across transitions, even when the byte is not a gap.
function wordTransitions(name, lo) {
  const a = audited[name];
  const out = [];
  const seen = new Set();
  for (const t of a.transitions[lo].concat(a.transitions[lo + 1] || [])) {
    const id = t.op;
    if (seen.has(id)) continue;
    seen.add(id);
    const op = sessions[name].find((o) => o.op === id);
    const m = op.after.mirror71;
    const v = u16(m, 0x22);
    const profile = profileOf(m);
    out.push({
      op: id,
      value: v,
      poseWord: op.after.poseWord,
      flagAfter: op.after.flag,
      position: profile.position,
      equals: [
        v === profile.position.landscape ? 'landscape' : null,
        v === profile.position.exif6 ? 'exif6' : null,
        v === profile.position.exif8 ? 'exif8' : null,
        v === 526 ? 'factory' : null,
      ].filter(Boolean),
    });
  }
  return out;
}
projections.cell_88b2 = {
  candidate: wordTransitions('candidate', 0x22),
  zcand: wordTransitions('zcand', 0x22),
};

writeFileSync(join(OUT, 'edit-projections.json'), JSON.stringify(projections, null, 2) + '\n');

const summary = {
  identity_sha256: idHash,
  expected_identity: '3d82b5026600fd0443b0bf07b3782ff0db5b01d4076243b8bb6f649d217dc748',
  match: idHash === '3d82b5026600fd0443b0bf07b3782ff0db5b01d4076243b8bb6f649d217dc748',
  candidate_ops: sessions.candidate.length,
  zcand_ops: sessions.zcand.length,
  candidate_entry: audited.candidate.entryOp,
  zcand_entry: audited.zcand.entryOp,
  candidate_exits: audited.candidate.exits.map((e) => e.op),
  zcand_exits: audited.zcand.exits.map((e) => e.op),
  changed: projections.changed_offsets,
  gap: projections.gap_offsets,
  candidate_exit_profiles: audited.candidate.exits.map((e) => ({
    op: e.op,
    profile: e.profile,
    encode: e.encode.ok ? e.encode.hex : e.encode.error,
    roundTrip: e.encode.roundTrip,
    b2: e.cell88b2,
    kind: e.kind,
    pri: e.priority,
    next: e.nextDiff,
  })),
  zcand_exit_profiles: audited.zcand.exits.map((e) => ({
    op: e.op,
    profile: e.profile,
    encode: e.encode.ok ? e.encode.hex : e.encode.error,
    roundTrip: e.encode.roundTrip,
    b2: e.cell88b2,
    kind: e.kind,
    pri: e.priority,
  })),
};
writeFileSync(join(OUT, 'audit-summary.json'), JSON.stringify(summary, null, 2) + '\n');
console.log(JSON.stringify(summary, null, 2));
console.log('hook', HOOK);
console.log('writer', WRITER);
console.log('conv', CONV);
