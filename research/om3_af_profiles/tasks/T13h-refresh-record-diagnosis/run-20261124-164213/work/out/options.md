# Recorder rule options

Description only. Nothing here is implemented. The intent of `refresh_v4` (`refresh_v4.mjs` lines 1–3 and `problems()`, lines 123–137), kept:

- every getter call inside a refresh window is recorded with its return;
- harness getters (MDR `0xa2100007`) stay separated, at entry, before recording (`real_v7.mjs` lines 185–198; T13c finding 3);
- substitutions stay recorded (`substituted: true`);
- firmware getter calls stay in the record (T13c finding 3).

Live firmware has to be able to meet the failure rule. This session shows two independent reasons it cannot meet today's `problems()`:

1. `phase === 'edges'` has no category (`real_v7.mjs` line 128), and the twelve edges call the getter 40,305 times outside `0x61184dd6`. Those rows are orphans. They have returns. They are firmware calls.
2. The shared `h.finish` wrapper writes 23,662 extra orphan rows and all 20,937 null returns (`work/out/nulls.md`). Those rows are stub finishes.

The in-window rule, read against the real getter calls only, already holds: 173 in-window calls whose preceding instruction reaches `0x60063380`, 0 nulls, and 6 substitutions with `ret` 3. The sample is stamped on all 33 windows.

## Option A — category `frame` while `phase` is `edges`

While no window is open and `phase` is `edges`, record the getter callback under a declared category `frame` (the advancing steps are `frame('boundary')`, `kernel.deliver` and `idle(25)`). Keep the rows. `problems()` treats `frame` as outside, the way it treats `seed` and `assert`.

What it would no longer catch: a getter call during the edges, outside `0x61184dd6`, as a failed run. The row stays in the outside list with category `frame`. The 40,305 getter orphans, the 114 display-key orphans (`0x1dd1`, `0x1e01`, `0x1e71`) and the 34 substitution orphans (`0x99a1`, `0x88b2`) would land there.

Risk for display acceptance: the in-window sample and the six in-window size substitutions are unchanged, and an unclosed or unstamped window still fails. A display-key read that happens outside the refresh function would no longer fail the run. This session has 114 of those, all with returns, including 38 of key `0x1e71` at `0x6041a202`, the same return site the windows use. A reviewer can still see them under `frame`. If a later acceptance rule requires those keys to be read only inside `0x61184dd6`, this option stops that rule from failing here. Option A does not remove the nulls. Alone, the run still fails on the stub finishes.

## Option B — stop failing on orphans; keep failing in-window nulls of real getter calls

`problems()` fails on an unclosed window, an unstamped window, a refused return hook, and a null `ret` on an in-window call whose `back` is a call to `0x60063380`. Orphans stay in the record and do not fail the run. Combined with the mechanism fix below, the in-window nulls in this record disappear, because they are stub finishes, and the 173 real in-window getter calls already have returns.

What it would no longer catch: every out-of-window getter, as a failure, including one during setup if a future phase also has no category. The rows remain in `orphans`.

Risk for display acceptance: the same as option A for the 114 display-key rows, with one difference. Option A gives them a name (`frame`) that matches the advancing step. Option B leaves them in the orphan list, so a reader can mistake a live-view getter for a missing category. The frame link does not use that list: `sampleNow` runs inside the window (`refresh_v4.mjs` lines 37–40). A wrong value outside the window would not fail.

## Option C — fail orphans and nulls only for keys `0x1dd1`, `0x1e01`, `0x1e71`

What it would no longer catch: every other key, including the 40,191 getter orphans that are not those three keys, and the stub nulls whose keys are memcpy lengths and memset fill bytes (`0x0`, `0x8`, and the other stub `d0` values).

Risk for display acceptance: a new display key would not fail. The 114 rows that do use the three keys would still fail the orphan rule, because they sit outside the windows. This session's live firmware would still fail. Option C does not meet the requirement on its own.

## Mechanism fix (cause d)

The counts for causes (a) and (c) are 0 (`work/out/nulls.md`). The one-shot return hook already filled every direct getter return in this record. The smallest change to the null mechanism:

Do not replace `h.finish` on the shared HLE object. Record a passthrough getter entry and its one-shot return exactly as `afon_hooks_v7.mjs` lines 303–324 do now. On each path inside the getter hook that already knows `d0` and calls `h.finish`, call `onGetter` with that `d0` first. Leave the display-hook callbacks (lines 547–583) as they are; they already pass `ret` and `substituted: true`.

What this removes from the record: the 20,937 nulls and the other stub finishes that currently look like getter calls (core-id and the 66 in-window calls at `0x6041aee8` among them). What it keeps: the 41,475 direct getter calls with their returns, the sentinel separation, and the 40 substitutions.

Risk for display acceptance: low. The six in-window substitutions and the 173 in-window getter calls are the calls the window rule is about, and they already have returns. The drawn-frame sample does not read the memcpy rows. This fix alone still leaves the 40,305 real getter orphans, so the run still fails until option A or option B is adopted as well.

## What live firmware can meet

Option A together with the mechanism fix. Firmware getter calls during the edges stay in the record under `frame`. In-window getter calls keep their returns. Substitutions stay recorded, in the window when they happen inside it and under `frame` when they happen outside it. Harness `l.call` entries stay dropped at the sentinel. `problems()` still fails an unclosed window, an unstamped window, a null return on a real in-window getter call, and a refused return hook.

What that pair would no longer catch, as a failure, is a getter during `phase === 'edges'` outside the refresh function. The row is still in the record. The display-acceptance risk is the one stated under option A: the 114 out-of-window display-key reads would be visible and would not fail.
