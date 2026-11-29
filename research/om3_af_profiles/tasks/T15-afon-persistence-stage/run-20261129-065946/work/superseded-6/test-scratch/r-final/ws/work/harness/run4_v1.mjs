// T15 run-4 regression inputs (design v5 §5.6): authenticates the accepted run-4 identity files against the run-4
// evidence manifest, whose SHA-256 is pinned in fixtures/references.json (recorded by the coordinator from the
// archived research tree; Sol verified all 308 manifest entries in run-20261124-200357-review). EMULATOR-ONLY.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const sha256 = (b) => createHash('sha256').update(b).digest('hex');

// refs: the parsed references.json run4 block; root: the directory 'base' is relative to (the workspace root).
export function authenticateRun4(refs, root = '.') {
  const base = path.join(root, refs.base);
  const manBytes = fs.readFileSync(path.join(base, refs.manifest));
  if (sha256(manBytes) !== refs.manifestSha256) throw new Error('run-4 manifest digest differs from the pin');
  const man = JSON.parse(manBytes.toString('utf8'));
  const checked = [];
  for (const f of refs.files) {
    const rel = refs.dir + '/' + f;
    const entry = (man.outputs || []).find((o) => o.path === rel);
    if (!entry) throw new Error('run-4 manifest has no entry ' + rel);
    const b = fs.readFileSync(path.join(base, rel));
    if (sha256(b) !== entry.sha256 || b.length !== entry.bytes) throw new Error('run-4 input differs from its manifest entry: ' + rel);
    checked.push({ path: rel, sha256: entry.sha256, bytes: entry.bytes });
  }
  return { dir: path.join(base, refs.dir), sessions: refs.sessions.slice(), refresh: refs.refresh.slice(), checked };
}
