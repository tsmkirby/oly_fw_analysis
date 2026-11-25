// T15a correction round. Reads ref only. Writes under work/out.
// Does not write command logs. The caller captures stdout, stderr, and the exit code.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const ID_DIR = 'ref/tasks/T13d-display-proof/run-20261124-192825/work/out/t13d4-identity';
const ID_PATH = join(ROOT, ID_DIR, 'identity.json');
const OUT = join(ROOT, 'work/out');
mkdirSync(OUT, { recursive: true });

const codec = await import(pathToFileURL(join(ROOT, 'ref/analysis/button-af/readiness/t10b-afon-profile-codec/scripts/codec_v2.mjs')).href);
const { encode, decode, SPARE_BITS } = codec;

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

const KIND_OF_LANDSCAPE = { 0: 2, 1: 0, 2: 3, 3: 6, 5: 3, 6: 7, 10: 3 };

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

function hexOff(off) {
  return '0x' + off.toString(16).padStart(2, '0');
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
    return {
      ok: true,
      bytes,
      hex: bytes.map((b) => b.toString(16).padStart(2, '0')).join(''),
      roundTrip: JSON.stringify(back) === JSON.stringify(profile),
    };
  } catch (e) {
    return { ok: false, error: e && e.name === 'RangeError' ? 'RangeError: ' + e.message : String(e && e.message || e) };
  }
}

// Writer, converter, and display listings. The 0x88b2 request reads the bank
// position word, not offsets 0x22-0x23. Reader return sites are separate.
function nativePaths(offset) {
  const paths = [];
  if (offset === 0x08) paths.push('writer 0x9a41[0] disasm-writer-t8d2.txt:2-4 hook:261-265');
  if (offset === 0x16) paths.push('writer 0x1dd1[0] disasm-writer-t8d2.txt:6-9 hook:261-265');
  if (offset === 0x17) paths.push('writer 0x1dd1[1] disasm-writer-t8d2.txt:11-14 hook:261-265');
  if (offset === 0x20) paths.push('writer 0x84d1[0] disasm-writer-t8d2.txt:16-19 hook:261-265');
  if (offset === 0x3f) paths.push('writer 0x1df1[0] disasm-writer-t8d2.txt:26-29 hook:261-265');
  if ([0x0a, 0x0b, 0x0e, 0x0f, 0x12, 0x13].includes(offset)) {
    paths.push('writer 0x88b2[0] substitute disasm-writer-t8d2.txt:21-24 hook:254-259 reads EXT+0x0a+2*bank()');
    paths.push('display 0x6041935b key 0x88b2 hook:553-560 disasm-thunk-t9d.txt:17');
  }
  if (offset === 0x00 || offset === 0x02 || offset === 0x04) {
    paths.push('display 0x6041935b key 0x99a1 index 0 reads EXT+bank() hook:562-569 disasm-thunk-t9d.txt:17');
  }
  if (offset >= 0x16 && offset <= 0x1f) {
    paths.push('display 0x6041a1fb key 0x1dd1 index 0..9 hook:573-583 disasm-getfn-t9d.txt:3');
  }
  if (offset >= 0x18 && offset <= 0x1f) {
    paths.push('converter 0x1dd1 index 2..9 disasm-converter-t8d2.txt:33-89 hook:296-301');
  }
  return paths;
}

function readerPaths(offset) {
  const paths = [];
  if (offset === 0 || offset === 2 || offset === 4) paths.push('reader-back-zone hook:272-278');
  if (offset === 0x08) paths.push('reader-back-size hook:280-285');
  if ([0x0a, 0x0b, 0x0e, 0x0f, 0x12, 0x13].includes(offset)) paths.push('reader-back-pos hook:287-293');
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

function loadWriterRows(rel) {
  const text = readFileSync(join(ROOT, rel), 'utf8');
  const rows = [];
  const steps = {};
  text.split(/\n/).forEach((line, i) => {
    if (!line) return;
    const o = JSON.parse(line);
    const step = o.step || '';
    steps[step] = (steps[step] || 0) + 1;
    if (step === 'writer') rows.push({ line: i + 1, bank: o.bank, bytes: o.bytes });
  });
  return { rows, steps };
}

function writerObserved(rows) {
  const set = new Set();
  if (!rows.length) return set;
  for (const off of [0x08, 0x16, 0x17, 0x20, 0x3f]) set.add(off);
  for (const row of rows) {
    if (!Number.isInteger(row.bank) || row.bank < 0 || row.bank > 5) continue;
    set.add(0x0a + row.bank * 2);
    set.add(0x0a + row.bank * 2 + 1);
  }
  return set;
}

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
        transitions[i].push({ op: o.op, before: b[i], after: a[i] });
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
      const z = profile.zone.landscape;
      exits.push({
        op: o.op,
        poseWord: o.after.poseWord,
        mirror71: o.after.mirror71,
        profile,
        encode: enc,
        cell88b2: u16(o.after.mirror71, 0x22),
        kind: o.after.mirror71[0x20],
        priority: o.after.mirror71[0x3f],
        b24: o.after.mirror71[0x24],
        predictedKind: Object.hasOwn(KIND_OF_LANDSCAPE, z) ? KIND_OF_LANDSCAPE[z] : null,
        predictedPriority: z === 6 ? 0 : 1,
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

const writerLogs = {
  candidate: loadWriterRows(ID_DIR + '/session-candidate.jsonl'),
  zcand: loadWriterRows(ID_DIR + '/session-zcand.jsonl'),
};
const observed = writerObserved(writerLogs.candidate.rows.concat(writerLogs.zcand.rows));

function csvEscape(s) {
  const t = String(s);
  if (/[",\n]/.test(t)) return '"' + t.replaceAll('"', '""') + '"';
  return t;
}

const header = [
  'offset', 'addr', 'key', 'index', 'width', 'byte_in_cell', 'factory_cell', 'factory_byte',
  'baseline_candidate', 'baseline_zcand', 'changed', 'transitions', 'encoded', 'encoded_field',
  'hook_can_answer', 'native_call_site', 'observed_in_trace', 'editor_read', 'reader_back',
  'bank_reads', 'substitution_exception', 'gap_native_call', 'gap_hook_can_answer', 'gap_editor_visible',
  'native_paths', 'reader_paths', 'observed_note',
];
const lines = [header.join(',')];
const gapNative = [];
const gapHook = [];
const gapEditor = [];
const changed = [];
let hookYes = 0;
let editorYes = 0;
let nativeYes = 0;
let observedYes = 0;

for (let off = 0; off < 71; off++) {
  const slot = slotAt(off);
  const field = encodedField(off);
  const subst = !!(slot && slot.key === 0x88b2);
  const hookCan = !!(slot && !subst);
  const editor = !!slot;
  const native = nativePaths(off);
  const reader = readerPaths(off);
  const seen = observed.has(off);
  const trans = [];
  for (const name of ['candidate', 'zcand']) {
    for (const t of audited[name].transitions[off]) {
      trans.push(name + ':' + t.op + '=' + t.after + '(from ' + t.before + ')');
    }
  }
  const isChanged = trans.length > 0;
  const isNativeGap = isChanged && native.length > 0 && !field;
  const isHookGap = isChanged && hookCan && !field;
  const isEditorGap = isChanged && editor && !field;
  if (hookCan) hookYes += 1;
  if (editor) editorYes += 1;
  if (native.length) nativeYes += 1;
  if (seen) observedYes += 1;
  if (isChanged) changed.push(off);
  if (isNativeGap) gapNative.push(off);
  if (isHookGap) gapHook.push(off);
  if (isEditorGap) gapEditor.push(off);
  const row = [
    hexOff(off),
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
    field ? 'yes' : 'no',
    field,
    hookCan ? 'yes' : 'no',
    native.length ? 'yes' : 'no',
    seen ? 'yes' : 'no',
    editor ? 'yes' : 'no',
    reader.length ? 'yes' : 'no',
    'no',
    subst ? 'yes' : 'no',
    isNativeGap ? 'yes' : 'no',
    isHookGap ? 'yes' : 'no',
    isEditorGap ? 'yes' : 'no',
    native.join(' | '),
    reader.join(' | '),
    seen ? 'writer-record' : '',
  ];
  lines.push(row.map(csvEscape).join(','));
}
writeFileSync(join(OUT, 'mirror-bytes.csv'), lines.join('\n') + '\n');

function budget(offsets) {
  const bits = offsets.length * 8;
  return {
    offsets: offsets.map(hexOff),
    bytes: offsets.length,
    raw_bits: bits,
    spare_bits: SPARE_BITS,
    remaining_spare_bits: SPARE_BITS - bits,
  };
}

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

const nine = [];
for (const name of ['candidate', 'zcand']) {
  for (const e of audited[name].exits) {
    const z = e.profile.zone.landscape;
    nine.push({
      session: name,
      op: e.op,
      zone_landscape: z,
      kind: e.kind,
      predicted_kind: e.predictedKind,
      kind_rule_fits: e.kind === e.predictedKind,
      priority: e.priority,
      predicted_priority: e.predictedPriority,
      priority_rule_fits: e.priority === e.predictedPriority,
      b24: e.b24,
      b24_equals_zone_landscape: e.b24 === z,
      b24_equals_size: e.b24 === e.profile.size,
      b24_equals_dim0: e.b24 === e.profile.dim[0],
      cell88b2: deriv88(e),
      encode_ok: e.encode.ok,
      roundTrip: e.encode.roundTrip === true,
      encode: e.encode.ok ? e.encode.hex : e.encode.error,
    });
  }
}

const projections = {
  identity_sha256: idHash,
  planSha: body.planSha,
  freezeSha: body.freezeSha,
  consumption_columns: {
    hook_can_answer: 'afon_hooks_v9.mjs:261-265 slotAddr for every valid LAYOUT cell, after the 0x88b2 return at 254-259. Offsets 0x22-0x23 are the substitution exception.',
    native_call_site: 'writer disasm-writer-t8d2.txt:2-34, converter disasm-converter-t8d2.txt:33-89 for 0x1dd1 indices 2..9, display disasm-thunk-t9d.txt:17 and disasm-getfn-t9d.txt:3 as filtered by hook 553-583. The 0x88b2 call reads the bank position, not offsets 0x22-0x23.',
    observed_in_trace: 'session-candidate.jsonl and session-zcand.jsonl writer rows. No getter-read event is in those files. yes means the writer record stores that read. Banks present select the position word.',
    editor_read: 'MODE===1 getter afon_hooks_v9.mjs:303-328 and initMirror 155-163. Every LAYOUT cell, including 0x88b2. Separate from the AF-ON paths.',
    reader_back: 'hook 272-293. Not folded into native_call_site.',
    bank_reads: 'bank() hook 221-228 reads no mirror byte.',
  },
  gap_native_call: budget(gapNative),
  gap_hook_can_answer: budget(gapHook),
  gap_editor_visible: budget(gapEditor),
  changed_offsets: changed.map(hexOff),
  sessions: {},
  nine_exit_rules: nine,
  nine_exit_kind_and_priority_fit: nine.every((e) => e.kind_rule_fits && e.priority_rule_fits),
  nine_exit_b24_equals_zone: nine.filter((e) => e.b24_equals_zone_landscape).map((e) => e.op),
  nine_exit_b24_not_zone: nine.filter((e) => !e.b24_equals_zone_landscape).map((e) => ({ op: e.op, b24: e.b24, zone: e.zone_landscape })),
  writer_rows: {
    candidate: writerLogs.candidate.rows,
    zcand: writerLogs.zcand.rows,
    steps: { candidate: writerLogs.candidate.steps, zcand: writerLogs.zcand.steps },
  },
  counts: { hook_can_answer: hookYes, native_call_site: nativeYes, observed_in_trace: observedYes, editor_read: editorYes },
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
    baseline90d1: a.baseline[0x24],
    exits: a.exits.map((e) => ({
      op: e.op,
      poseWord: e.poseWord,
      profile: e.profile,
      encode: e.encode,
      cell88b2: deriv88(e),
      kind_0x84d1: e.kind,
      priority_0x1df1_0: e.priority,
      cell90d1_0: e.b24,
      nextMirrorDiff: e.nextDiff,
    })),
    transitions: {},
  };
  for (let off = 0; off < 71; off++) {
    if (a.transitions[off].length) {
      projections.sessions[name].transitions[hexOff(off)] = a.transitions[off];
    }
  }
}

const problems = [];
if (idHash !== '3d82b5026600fd0443b0bf07b3782ff0db5b01d4076243b8bb6f649d217dc748') problems.push('identity hash');
if (hookYes !== 68) problems.push('hook_can_answer ' + hookYes);
if (editorYes !== 70) problems.push('editor_read ' + editorYes);
if (lines.length !== 72) problems.push('csv rows ' + lines.length);
if (SPARE_BITS !== 40) problems.push('spare ' + SPARE_BITS);
for (const e of nine) {
  if (!e.encode_ok || !e.roundTrip) problems.push('encode ' + e.op);
}
const slot22 = slotAt(0x22);
const slot23 = slotAt(0x23);
if (!slot22 || slot22.key !== 0x88b2 || slotAt(0x21) || !slot23 || slot23.key !== 0x88b2) problems.push('layout 0x21-0x23');
if (gapHook.map(hexOff).join(',') !== '0x20,0x24,0x3f') problems.push('hook gap ' + gapHook.map(hexOff).join(','));
if (gapNative.map(hexOff).join(',') !== '0x20,0x3f') problems.push('native gap ' + gapNative.map(hexOff).join(','));
if (gapEditor.map(hexOff).join(',') !== '0x20,0x22,0x23,0x24,0x3f') problems.push('editor gap ' + gapEditor.map(hexOff).join(','));

projections.problems = problems;
writeFileSync(join(OUT, 'edit-projections.json'), JSON.stringify(projections, null, 2) + '\n');

const summary = {
  identity_sha256: idHash,
  match: problems.length === 0,
  problems,
  candidate_ops: sessions.candidate.length,
  zcand_ops: sessions.zcand.length,
  candidate_entry: audited.candidate.entryOp,
  zcand_entry: audited.zcand.entryOp,
  candidate_exits: audited.candidate.exits.map((e) => e.op),
  zcand_exits: audited.zcand.exits.map((e) => e.op),
  changed: projections.changed_offsets,
  counts: projections.counts,
  gap_native_call: projections.gap_native_call,
  gap_hook_can_answer: projections.gap_hook_can_answer,
  gap_editor_visible: projections.gap_editor_visible,
  nine_exit_kind_and_priority_fit: projections.nine_exit_kind_and_priority_fit,
  nine_exit_b24_not_zone: projections.nine_exit_b24_not_zone,
  nine_exit_rules: nine,
  writer_rows: projections.writer_rows,
  spare_bits: SPARE_BITS,
};
writeFileSync(join(OUT, 'audit-summary.json'), JSON.stringify(summary, null, 2) + '\n');
process.stdout.write(JSON.stringify(summary, null, 2) + '\n');
if (problems.length) process.exitCode = 1;
