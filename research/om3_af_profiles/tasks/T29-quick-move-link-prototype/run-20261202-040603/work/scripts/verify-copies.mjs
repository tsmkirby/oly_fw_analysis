import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';

const pairs = [
  ['ref/tasks/T29-quick-move-link-prototype/prototype/afon_hooks_qm.mjs', 'work/scripts/afon_hooks_qm.mjs'],
  ['ref/tasks/T29-quick-move-link-prototype/prototype/qm_v1.mjs', 'work/scripts/qm_v1.mjs'],
];
mkdirSync('work/scripts', { recursive: true });
mkdirSync('work/out/cmd', { recursive: true });
let bad = 0;
for (const [src, dst] of pairs) {
  const before = readFileSync(src);
  copyFileSync(src, dst);
  const after = readFileSync(dst);
  const sha = createHash('sha256').update(before).digest('hex');
  const sha2 = createHash('sha256').update(after).digest('hex');
  const match = sha === sha2 && before.length === after.length && before.equals(after);
  if (!match) bad += 1;
  console.log(JSON.stringify({ src, dst, bytes: before.length, sha256: sha, copy_match: match }));
}
if (bad) process.exit(1);
console.log('HASH MATCH both copies');
