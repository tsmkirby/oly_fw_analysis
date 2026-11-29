// navtitle_v1 (T15 v23, tasks/T15g-save-path-after-reset/decision.md): the bounded page-title seek of the menu save path.
// The menu reopens on the page stored at its last close (T15g, OBSERVED-EMU), so a fixed number of Left presses
// reaches 2.AF only from one start. seekTitle reads the page title before each press and presses one key pair
// (down, downIdle ms, up, upIdle ms: the old pair's timing) until the title equals the wanted one, at most max pairs.
// io: { texts() -> string[], key(k, dir), idle(ms) }. Pure apart from io. EMULATOR-ONLY harness.
import { pageTitle } from '../../ref/analysis/button-af/readiness/t5-afon-button-handoff/scripts/observe_c1.mjs';

export function seekTitle(io, key, title, max, downIdle, upIdle) {
  if (typeof title !== 'string' || !title) throw new Error('seekTitle: title');
  if (!Number.isInteger(max) || max < 0) throw new Error('seekTitle: max');
  const seen = [];
  for (let n = 0; n <= max; n++) {
    const got = pageTitle(io.texts() || []);
    seen.push(got);
    if (got === title) return { title: got, presses: n, seen };
    if (n < max) { io.key(key, 'down'); io.idle(downIdle); io.key(key, 'up'); io.idle(upIdle); }
  }
  throw new Error('seekTitle: page title ' + title + ' not reached after ' + max + ' ' + key + ' pairs (last ' + seen[seen.length - 1] + ')');
}
