import { createHash } from 'node:crypto';
import fs from 'node:fs';

const b = fs.readFileSync(process.execPath);
const head = fs.readFileSync('om-emu/.git/HEAD', 'utf8').trim();
let revision = head;
if (head.startsWith('ref:')) revision = fs.readFileSync('om-emu/.git/' + head.slice(5).trim(), 'utf8').trim();
const refSt = fs.lstatSync('ref');
const doc = {
  path: process.execPath,
  version: process.version,
  sha256: createHash('sha256').update(b).digest('hex'),
  bytes: b.length,
  omEmuHead: head,
  omEmuRevision: revision,
  refIsJunction: refSt.isSymbolicLink(),
  refRealpath: fs.realpathSync.native('ref'),
  omEmuIsLink: fs.lstatSync('om-emu').isSymbolicLink(),
  inputsIsLink: fs.lstatSync('inputs').isSymbolicLink(),
};
fs.mkdirSync('work/out', { recursive: true });
fs.writeFileSync('work/out/node.json', JSON.stringify(doc, null, 2) + '\n');
process.stdout.write(JSON.stringify(doc) + '\n');
