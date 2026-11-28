// Coordinator tool (recorded; T15 design v5 §3): freezes the profile fixtures from the accepted run-4 identity.
// Usage (cwd = T15 workspace root): node26 <this> ; writes work/harness/fixtures/profile_a.json, profile_b.json.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { profileOf, mirrorOf } from 'file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/afon_hooks_v10.mjs';
import { encode, decode } from 'file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/codec_v3.mjs';

const REL = 'ref/tasks/T13d-display-proof/run-20261124-192825/work/out/t13d4-identity/identity.json';
const PIN = '3d82b5026600fd0443b0bf07b3782ff0db5b01d4076243b8bb6f649d217dc748';
const buf = fs.readFileSync(REL);
const sha = createHash('sha256').update(buf).digest('hex');
if (sha !== PIN) throw new Error('identity.json hash ' + sha);
const id = JSON.parse(buf.toString('utf8'));
const pick = (session, op) => {
  const key = id.planSha + ':' + session + ':' + op;
  const row = id.rows[key];
  if (!row || !Array.isArray(row.after.mirror71) || row.after.mirror71.length !== 71) throw new Error('row ' + key);
  const mirror = row.after.mirror71;
  const profile = profileOf(mirror);
  const canonical = mirrorOf(profile);
  if (JSON.stringify(canonical) !== JSON.stringify(mirror)) throw new Error('canonical mirror differs at ' + key);
  const bytes = encode(profile);
  if (JSON.stringify(decode(bytes)) !== JSON.stringify(profile)) throw new Error('round trip ' + key);
  return {
    provenance: { file: REL, sha256: sha, planSha: id.planSha, rowKey: key, field: 'after.mirror71', script: 'make_fixtures_v13.mjs (coordinator, recorded in work/out/cmd)' },
    profile, mirror71: mirror,
  };
};
const a = pick('candidate', 'candidate-p-menu-down');
const b = pick('zcand', 'custom-flag-clear');
fs.mkdirSync('work/harness/fixtures', { recursive: true });
fs.writeFileSync('work/harness/fixtures/profile_a.json', JSON.stringify({ name: 'profile A (T8d candidate after the landscape and EXIF 6 edits)', note: 'For p-a-save the EXIF 8 position and current are replaced by the p-k1e-x8 results (decision-design-v5 amendment 1).', ...a }, null, 1) + '\n');
fs.writeFileSync('work/harness/fixtures/profile_b.json', JSON.stringify({ name: 'profile B (zone candidate at custom-flag-clear)', ...b }, null, 1) + '\n');
console.log(JSON.stringify({ ok: true, identity: sha, a: a.profile, b: b.profile }));
