// Read-only extract of seed-a e8/e9 records and the T9d seed-a edge targets.
import { createReadStream, existsSync, readFileSync } from 'node:fs';
import { createInterface } from 'node:readline';

const RUN = 'ref/tasks/T13d-display-proof/run-20261121-104914/work/out/t13d2-identity';
const T9D = 'ref/tasks/T9d-afon-display-size-inputs/run-20261119-202459/work/out';

function pick(state) {
  if (!state) return null;
  return {
    owner: state.owner,
    target: state.target,
    halfTarget: state.halfTarget,
    readBank: state.readBank,
    flag: state.flag,
    subject: state.subject,
    poseWord: state.poseWord,
    edge: state.edge,
    frame: state.frame ? {
      sha256: state.frame.sha256,
      pixels: state.frame.pixels,
      n31: state.frame.n31,
      boxes: state.frame.boxes,
    } : null,
  };
}

const logPath = RUN + '/log.jsonl';
const rows = [];
let lineNo = 0;
const rl = createInterface({ input: createReadStream(logPath), crlfDelay: Infinity });
for await (const line of rl) {
  lineNo += 1;
  if (!line) continue;
  const row = JSON.parse(line);
  if (typeof row.id === 'string' && (row.id.startsWith('seed-a') || row.id === 'disp-seed-a' || row.session === 'disp-seed-a')) {
    rows.push({
      line: lineNo,
      id: row.id,
      session: row.session || null,
      pass: row.pass,
      problems: row.problems || null,
      keys: Object.keys(row),
      settle: row.settle || null,
      before: pick(row.before),
      after: pick(row.after),
    });
  }
}

const sessionPath = RUN + '/session-disp-seed-a.jsonl';
const session = [];
let sLine = 0;
const rl2 = createInterface({ input: createReadStream(sessionPath), crlfDelay: Infinity });
for await (const line of rl2) {
  sLine += 1;
  if (!line) continue;
  const row = JSON.parse(line);
  const brief = {
    line: sLine,
    step: row.step,
    role: row.role,
    op: row.op || null,
    ok: row.ok,
    bytes: row.bytes || null,
    bank: row.bank,
    entryD0: row.entryD0,
    predicted: row.predicted,
    actual: row.actual,
    overNs: row.overNs,
  };
  session.push(brief);
}

const t9dPath = T9D + '/obs-seed-a.jsonl';
const t9d = [];
let tLine = 0;
const rl3 = createInterface({ input: createReadStream(t9dPath), crlfDelay: Infinity });
for await (const line of rl3) {
  tLine += 1;
  if (!line) continue;
  const row = JSON.parse(line);
  t9d.push({
    line: tLine,
    id: row.id,
    step: row.step,
    pass: row.pass,
    problems: row.problems,
    key: row.actual && row.actual.key,
    dir: row.actual && row.actual.dir,
    owner: row.actual && row.actual.owner,
    target: row.actual && row.actual.target,
    expectOwner: row.expect && row.expect.owner,
    expectTarget: row.expect && row.expect.target,
    ref: row.expect && row.expect.ref,
    cell: row.actual && row.actual.cell,
    subject: row.actual && row.actual.subject,
    pixels: row.actual && row.actual.pixels,
    marks: row.actual && row.actual.marks,
  });
}

const refreshCandidates = [
  RUN + '/refresh-disp-seed-a.jsonl',
  RUN + '/refresh.jsonl',
];
const refresh = refreshCandidates.map((p) => ({ path: p, exists: existsSync(p) }));

const out = { logLines: lineNo, sessionLines: sLine, t9dLines: tLine, refresh, rows, session, t9d };
process.stdout.write(JSON.stringify(out, null, 2));
