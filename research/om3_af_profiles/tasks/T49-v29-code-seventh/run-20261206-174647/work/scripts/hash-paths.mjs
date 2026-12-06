import { createHash } from 'node:crypto';
import fs from 'node:fs';
const sha = (p) => {
  const b = fs.readFileSync(p);
  return createHash('sha256').update(b).digest('hex') + ' ' + b.length;
};
for (const p of process.argv.slice(2)) process.stdout.write(p + ' ' + sha(p) + '\n');
process.stdout.write('ref ' + fs.realpathSync.native('ref') + '\n');
