import { createHash } from 'node:crypto';
import fs from 'node:fs';
const b = fs.readFileSync(process.execPath);
const doc = {
  path: process.execPath,
  version: process.version,
  sha256: createHash('sha256').update(b).digest('hex'),
  bytes: b.length,
};
process.stdout.write(JSON.stringify(doc) + '\n');
