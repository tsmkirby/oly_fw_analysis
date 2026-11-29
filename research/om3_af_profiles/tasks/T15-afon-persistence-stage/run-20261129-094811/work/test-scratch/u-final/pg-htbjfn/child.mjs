import fs from 'node:fs';
import { compareRun4 } from "file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/exec_v21.mjs";
import { createJudge } from "file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/relations_v4.mjs";
const j = createJudge();
const row = { before: {}, after: {}, ident: null };
const logRow = {"id":"o","session":"s","pass":true,"problems":[],"settle":null,"before":{},"after":{},"sourceMap":{"relations":[]}};
compareRun4(j, { dir: "C:\\Dev\\OM3-tasks\\T15-afon-persistence-stage\\ws\\work\\test-scratch\\u-final\\pg-htbjfn", sessions: ['s'], refresh: ['s'] }, { rows: { 'new:s:o': row }, planSha: 'new', log: [logRow], opsOf: () => ['o'], outDir: "C:\\Dev\\OM3-tasks\\T15-afon-persistence-stage\\ws\\work\\test-scratch\\u-final\\po-CLmhPt", sessionLines: { s: ['{"step":"x"}'] }, refreshBufs: { s: Buffer.from('r\n') } });
let refused = null;
try { fs.readFileSync("C:\\Dev\\OM3-tasks\\T15-afon-persistence-stage\\ws\\work\\test-scratch\\u-final\\po-CLmhPt\\session-s.jsonl"); refused = false; } catch (e) { refused = e.code; }
process.stdout.write(JSON.stringify({ failed: j.out.filter((x) => !x.ok).length, total: j.out.length, refused }));
