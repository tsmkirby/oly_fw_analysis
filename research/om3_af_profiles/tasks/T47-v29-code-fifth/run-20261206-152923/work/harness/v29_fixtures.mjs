// v29_fixtures (v29, Opus 2026-12-06): computes the frozen literals the v29 persistence sessions embed in plan_v16.
// Run once by the generator; the output is pasted as literals, and test_v30 recomputes it from these sources.
// - V3SEED: the 13 unnamed 0x5b82 cell words of the codec v3 encoding (frozen T15 codec_v3) of the profile of the
//   given mirror (afon_hooks_v15 profileOf, the T15 profile <-> mirror map).
// - Words are little-endian u16 of the 26-byte record in T15_UNNAMED order (afon_hooks_v15 recordOfCells inverse).
import { encode as encodeV3 } from './codec_v3.mjs';
import { profileOf } from './afon_hooks_v15.mjs';

export function v3SeedWords(mirror71) {
  const rec = encodeV3(profileOf(mirror71));
  if (rec.length !== 26) throw new Error('v3 record length ' + rec.length);
  const words = [];
  for (let i = 0; i < 26; i += 2) words.push(rec[i] | (rec[i + 1] << 8));
  return words;
}
