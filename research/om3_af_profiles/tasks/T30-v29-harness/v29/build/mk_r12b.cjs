// Fourth step: the qmRec/sdcaf block runs before the relations are collected, so sdcaf results are relations of the op
// and decide its log row's pass (not judged after the row is written).
const fs = require('fs');
const f = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/exec_v23.mjs';
let s = fs.readFileSync(f, 'utf8');
const a = s.indexOf('        if (observe.qmRec) {\n');
const b = s.indexOf('        if (problems.length) throw new Error(s.id + \':\' + op.id', a);
if (a < 0 || b < 0) throw new Error('anchors');
let block = s.slice(a, b).replace(" if (!ok) problems.push('sdcaf ' + name + ' ' + got);", '');
s = s.slice(0, a) + s.slice(b);
const at = "        if (s.id === 'zk1e') zone.states[op.id] = r.after;\n        const rels = judge.out.slice(mark);";
if (s.split(at).length !== 2) throw new Error('at');
s = s.replace(at, "        if (s.id === 'zk1e') zone.states[op.id] = r.after;\n" + block + "        const rels = judge.out.slice(mark);");
fs.writeFileSync(f, s);
console.log('ok');
