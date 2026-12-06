// Print the freeze fields the result cites. Does not recompute omEmuDiffDigest.
import fs from 'node:fs';
import { createHash } from 'node:crypto';

const raw = fs.readFileSync('work/freeze/freeze_v1.json');
const freeze = JSON.parse(raw.toString('utf8'));
const sha = createHash('sha256').update(raw).digest('hex');
const want = ['inputs/00_0100_50000020.decoded.bin', 'inputs/02_0106_458c0020.decoded.bin', 'ref/tooling/node-v26.12.1-win-x64/node.exe'];
const lines = [];
lines.push('sha256 ' + sha);
lines.push('bytes ' + raw.length);
lines.push('files ' + freeze.files.length);
lines.push('runtime ' + JSON.stringify(freeze.runtime));
lines.push('pins ' + JSON.stringify(freeze.pins));
lines.push('captures ' + JSON.stringify(freeze.captures));
for (const p of want) {
  const e = freeze.files.find((x) => x.path === p);
  lines.push('entry ' + (e ? e.path + ' ' + e.sha256 + ' ' + e.bytes : p + ' MISSING'));
}
const text = lines.join('\n') + '\n';
fs.mkdirSync('work/out', { recursive: true });
fs.writeFileSync('work/out/freeze-notes.txt', text);
process.stdout.write(text);
