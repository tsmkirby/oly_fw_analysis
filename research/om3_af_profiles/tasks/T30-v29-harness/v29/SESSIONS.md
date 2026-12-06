# v29 session design — draft 2 (Opus, 2026-12-05; T40 decision, Sol corrections A1–A6)

Draft 1 is in git history. This implements `PLAN.md` v2 (as amended for R5) on the v29 build. Every session is
EMULATOR-ONLY.

## 0. Rules

1. **Expected values.** An expected value is one of:
   - a plan literal;
   - the value of the relation module's own arithmetic (`grid_v29.mjs`: the 39×27 grid, the T25 stop and the T34 ring)
     on plan literals;
   - an independent frozen fixture;
   - a named earlier recorded state, `{ session, op }`.

   Nothing is read back from the hook as an expectation. The hook's `qm.log` is *evidence* (that an event happened, and
   what it carried), and is always compared with an independent expectation.
2. **Which op is judged.**
   - An ordinary held move is judged on the **arrow-down** op, where it applies.
   - The arrow-up op is judged separately: no further move and no new claim of a press.
3. **Setup readbacks.** Every setup that a check depends on is read back, with a `cells` or `slots` check, at a named op
   immediately before the action.
4. **Ordering.**
   - Every `{ session, op }` reference names a session earlier in the identity order (§4), or an earlier op of the same
     session.
   - Op ids are unique across the plan. Paired candidate and stock ops share a **label** (`pairLabel`), not an id.
5. **The nine run-4 sessions** are not edited. Their equality is established only by the authenticated comparison at
   the real identity run (§5).

## 1. The `v29Check` op key (plan_v16) and `relations_v29_v1.mjs`

**Wiring.**
- `plan_v16` validates `v29Check` (a plain object with a known `kind` and that kind's typed fields), allowed only in
  `v29` sessions.
- `exec_v23` calls `judgeV29(judge, opId, check, before, after, q, refs)`. Its results are relations of the op, and so
  decide its row's pass.
- `refs` gives earlier recorded states and earlier qmrec rows, by `{ session, op }`.

**State the checks read.**
- **From the capture (`before`/`after`):** `target`, `halfTarget`, `screen`, `mirror71`, `owner`, the live slots
  (`0x99a1`, `0x84d1`, `0x88b2`, `0x5962`, `0x9a41`, `0x1dd1`, `0x1df1`), `persist`, and `cells5b82`.
- **From the v29 qmrec row (`q`):**
  - `q.qm`: the hook events of this op;
  - `q.cells`: `0x5871[0..1]`, `0x8b54[1338]`, `0x2c`, `0x3b69`; with `subjectFrom`, also `0xc021[0,2]`, `0x1e71[0]`
    and publics 25, 536 and 1712;
  - `q.ui` (§1a).

### 1a. New v29 observations (real_v25, v29 sessions only)

- **`q.ui.rows`.** The ids of the AF Button page's rows, read from the page's row source in order. This is the row-id
  witness.
- **`q.ui.chooser`.** For an open chooser, read from the chooser object:
  - the title id, from the title array's entry 0, so the T37 override or the stock face record;
  - the help id, from face +`0xdb8` entry 0;
  - the selected index.
- **`q.ui.strings`.** The session's GetString substitutions in this op (`ctx.stringLog`): the full owner label and help
  text.
- **`q.ui.evf`.** The public property 1947 (EVF auto switch) through `ctx.s.get`.
- **`q.producer`.** The T33 side-effect witnesses: `_DAT_62b7f9b8` (word, before and after the op) and the count of
  `FUN_61086a44` entries in the op (an observe-only probe).

### 1b. Kinds

Every kind fails when its event, state or reference is absent.

**`move`** — fields `{ dir, bank, from, step: [sx, sy], zone, preset, ref }`.
- **Event:** exactly one `move` event in `q.qm`, with `bank`, `from`, `to = grid(from, dir, step, preset).to`,
  `step = [sx, sy]` and `zone` equal to the literals. `to ≠ from`, so the literals must not be a stop.
- **Mirror:** `after.mirror71`'s position at `bank` is `to`. Every other position bank equals `before`. `0x22` is `to`.
- **Consumer:** `after.target` equals the target recorded at `ref` (`{ session, op }`), the stock reference for AF-ON's
  zone at `to`.
- **Untouched:**
  - the live `0x88b2[0]` and `0x5962[0..5]` equal `before`;
  - `after.screen` is `shooting`;
  - `after.owner` is 2.

**`moveLinked`** — fields `{ dir, bank, from, step, zone, preset, ref }`, where `zone` is the standard zone.
- **Event:** exactly one `move-linked` event, as `move`.
- **Live cells:** `after` live `0x88b2[0] = to` and `0x5962[bank] = to`.
- **Mirror:** every position bank equals `before`.
- **Consumer:** `after.target` equals `ref`, the reference for AF-ON's zone at the standard point `to` (`v-k-linkpub`).

**`noMove`** — fields `{ trigger }`, the expected positive witness of this op.
- **Trigger:** one of:
  - `releaseClaimless`: an arrow release passed to stock, with no claim of a press;
  - `afonUp`: owner 2 → non-2;
  - `free`: no claim.
- **Unchanged:** no `move` or `move-linked` event; the mirror, the live slots and `target` equal `before`.

**`edge`** — fields `{ dir, bank, from, stop, form, ref }`.
- **Stop:** `stop` is the literal stop, and equals the captured stop at `ref`. The stock reference records the
  **observed** start and the stock stop.
- **Form:** `form` is one of:
  - `event`: an `edge` event with this `dir` and `pos = from`;
  - `move`: a move with `to = stop`;
  - `clamp`: no event, and the mirror unchanged.

**`skip`** — fields `{ key }`, the arrow press code.
- **Mode skip:** one `mode-skip` event with `key`.
- **Claims:** a press claim at `0x61081e41` with `queued: true`, and a press claim at `0x61081e59` with `queued: false`,
  both carrying this direction's code.

**`free`** — fields `{ from, to, screen, ref }`.
- **No claim:** no claim and no `mode-skip` in `q.qm`.
- **Standard point:** `before` live `0x88b2[0] = from`, `after` `= to`. `to` equals the stock delta at `ref`, which
  recorded the same `from`.
- **Screen:** `after.screen` is the literal `screen`.

**`linkPub`** — fields `{ standard: { kind, pos }, own: { zone, pos }, ref, other }`, with `standard.pos ≠ own.pos`.
- **Setup:** `before` live `0x84d1[0]` and `0x88b2[0]` equal `standard`; the mirror's own zone and point equal `own`.
- **Distinct references:** `ref` (AF-ON's zone at `standard.pos`) and `other` (AF-ON's zone at `own.pos`) must differ,
  and that is checked.
- **Consumer:** `after.target` equals `ref`.
- **Event:** the `link-cache` event in `q.qm` carries `standard.pos`.
- **Negative form** (`negate: true`), for link Off: `after.target` equals `other`.

**`linkAll`** — as `linkPub`, with standard kind 2 (All). `after.target` equals `other`.

**`cells`** — the named readbacks in `q.cells` or the live slots equal the literals. It is used immediately before the
action.

**`stored`** — fields `{ link, legacy: { fixture } | { session, op }, position?: { pose, value } }`.
- **Store event:** `after.persist.stores` exceeds `before.persist.stores`. A `store` event in `q.qm` has version 4.
- **Cells:** `cells5b82` decode (codec v4) to `link` and to legacy fields equal to the fixture or reference profile,
  except `position[pose] = value` where it is given.

**`rowIds`** — `q.ui.rows` equals the literal list, in order.

**`chooser`** — fields `{ title, help, selected }`. `q.ui.chooser.title` and `.help` equal the literal ids, and
`.selected` equals the literal.

**`strings`** — every literal `{ id, text }` occurs in `q.ui.strings` with that full text.

**`producer`** — `q.producer` equals the matched stock op's `q.producer` (`{ session, op }`).

### 1c. Persist-check additions (relations_t29_v1)

- `decodesTo` and `load` may carry `link` and `version` literals. plan_v16's NESTED is extended to allow them.
- A new `factory` fixture is added (§2).

## 2. Fixtures (frozen; checked in test_v30)

- **`A`, `B`.** The T15 fixtures, unchanged.
- **`factory`.** The mirror the editor fills when the profile is unset: the T8b `lib_map_c1` FACTORY table applied to an
  all-`0xff` mirror.
  - Provenance: T8b, an accepted task.
  - `test_v30` checks it against an independent computation from the FACTORY table.
- **`v3seed`.** The codec v3 encoding of fixture A, as 13 cell words. `test_v30` checks it equals
  `codec_v3.encode(A.profile)` from the frozen T15 codec.
- **The page-27 baseline.** The sealed T15 run-11 candidate's AF Button page:
  - the row ids `0x086A`, `0x086B`, `0x3D6F`;
  - its screen texts at the candidate's `page27` shot.

  These are an authenticated input: hash-pinned in the freeze.

## 3. Sessions

Abbreviations:
- **boot**: `bootFor`.
- **AF-ON hold**: AF-ON down … AF-ON up.

Every candidate session is `v29: true` with `linkRow: true` and `linkText` (owner text). The stock sessions are
`image: 'stock'`, `hooks: false` and `v29: true`; they get qmrec cells, but `q.qm` is null.

### R1, R3 — `v-k-steps` (stock), then `v-q-steps` (candidate)

**Shared setup** (both sessions, identical ops with distinct ids):
1. Boot.
2. Live step `0x5871 = [3, 5]` (set). This is distinct from every C pair.
3. `cells`: the live step reads `[3, 5]`.

**`v-k-steps` (stock).**
- For each AF-ON zone used below, the standard zone is set to that zone at the start point, the standard point is read
  back (`slots`), and S1 down records the reference target for "that zone at that point".
- This is repeated at each `to` the candidate will reach. These are the consumer references for `move`.

**`v-q-steps` (candidate).**
- For each zone Z in C1–C4, with pairs `(1,2)`, `(2,4)`, `(4,1)`, `(5,3)` (V,H), and then the preset Mid:
  1. Mirror seed: AF-ON zone Z at the mid-grid start `at(19,13)` in bank 0. Banks 2 and 4 get distinct points. The
     C1–C4 pairs are set.
  2. `cells`: the mirror readback of the seed, and the live step.
  3. For each direction:
     - AF-ON down: the publication equals the reference for Z at its start;
     - arrow down: `move` with Z's pair (the live pair for Mid);
     - arrow up: `noMove releaseClaimless`;
     - AF-ON up: `target` equals the standard publication recorded before the hold.
  4. Between directions the mirror is reseeded to the start.

### R2 — `v-k-edges` (stock), then `v-q-edges` (candidate)

- **Cases** (T34 decision, correction 1):
  - for each preset, the start one step from each edge;
  - Small's four rewrite starts and Large's two row-rewrite starts, as T34 scoped them;
  - for C1, starts at columns 1 and 37 and rows 1 and 25, with step 1.
- **Stock.** The standard zone is set to the preset, then the start point. The **observed** start is read back (`slots`
  `0x88b2[0]`), because T34 showed the direct editor can ignore a raw seed. A free arrow on the direct screen follows,
  and the stop is recorded. If the observed start differs from the literal, the case uses the observed start in both
  arms; the candidate is seeded from the stock-observed start.
- **Candidate.** The same start (mirror seed), then an AF-ON hold with the arrow toward the edge: `edge` against the
  stock op.
- **C1.** The stops are the literal columns 0 and 38 and rows 0 and 26, also checked against stock.

### R4 — portrait: `v-q-pose`, and `v-k-bypass` then `v-q-bypass`

**`v-q-pose`.**
1. Seed distinct points: bank 0 `at(10,10)`, bank 2 `at(20,5)`, bank 4 `at(30,20)`.
2. Pose `exif6`, with no `refreshAfter` and no op between it and the hold.
3. AF-ON down, then Right down: `move` with bank 4 and `from = at(30,20)`, and the consumer reference for AF-ON's zone at
   `to` taken in EXIF 6 (`v-k-steps`, EXIF 6 part).
4. Repeat with `exif8`: bank 2.

**`v-k-bypass` and `v-q-bypass`.**
- `0x2c` and `0x3b69` are set to 1 and read back (`cells`). Then pose `exif6`.
- **Stock:** a free Right on the direct screen. The moved bank is recorded: which `0x5962[b]` changed.
- **Candidate:** the AF-ON hold Right. The moved bank must equal stock's.
- **Selection.** The saved-versus-change selection (`0x2c`/`0x3b69` combinations) is driven the same way. A case whose
  stock arm cannot be driven (no readback of the intended state) is recorded **OPEN**, not passed. PLAN R4 already
  says this.

### R5 — hold boundaries: `v-k-holds` (stock), then `v-q-holds` (candidate)

Standard setup: zone Single at `at(19,13)`; AF-ON zone C2 at `at(10,10)`.

- **(a) AF-ON up before the arrow release.** AF-ON down; Right down (`skip`, `move`); AF-ON up (`noMove afonUp`); Right
  up (`noMove releaseClaimless`); then a free Right down and up (`free`, against stock's free Right from the same
  standard point).
- **(b) AF-ON over the open direct screen** (T33's entry state).
  1. A free Right opens the direct screen (`free`).
  2. AF-ON down.
  3. Right down: `skip`, then `move` on AF-ON's point.
  4. Right up.
  5. AF-ON up.
  6. A free Right: `free`, opening the direct screen and moving the standard point, against the stock reference.
- **Orphan release.** Right up with no down (`noMove releaseClaimless`, with the passed release as its witness), then a
  free Right (`free`).
- **Drop paths.** BOUNDARY (T40 decision 2): not produced by key delivery. Tested in `test_v30`.

### R6, R7 — link: `v-k-linkpub`, `v-k-link` (stock), then `v-p-link` (candidate, persistence)

**`v-k-linkpub`.** S1 down records the reference targets for:
- the standard zone set to AF-ON's zone C2 at each standard point P1 `at(25,8)` and P2 (P1 moved by the stock step);
- C2 at AF-ON's own point `at(10,10)`.

**`v-k-link`.** The standard zone C3 (pair `(4,1)`, selected through the stock direct editor so that the live step is
the stock one; `cells` reads it back) at P1. Then free arrows in four directions. Each records `0x88b2[0]`,
`0x5962[*]`, `0x8b54[1338]` and the stock write order (the `0x88b2`/`0x5962`/`0x8b54` write log), up to the native
commit at the direct screen's close (OK). That commit is the named comparison point.

**`v-p-link`.**
1. Boot and load (none). Row-on, which creates the profile: `stored` with link true and legacy = factory. The
   `set-link` event has `created: true`.
2. Seed AF-ON zone C2 at own point `at(10,10)` (mirror). Set the standard to Small at P1 (`set` kind and point; `cells`
   readback).
3. AF-ON down: `linkPub` (standard Small P1, own C2 `at(10,10)`).
4. **Point-zone to point-zone.** The standard zone changes to Mid at the same P1, then AF-ON down: `linkPub` again. The
   zone change is the discriminator: AF-ON's zone C2 is unchanged.
5. **Standard All.** AF-ON down: `linkAll`. Then a linked-All hold in four directions: `move` on the own point, with
   the standard point unchanged.
6. **Back to a point zone.** AF-ON down: `linkPub` at P1, which is retained.
7. **Standard point change.** A free stock Right moves the standard point to P2 (`free`). AF-ON down: `linkPub` at P2,
   the first publication after the change.
8. **R7.** The standard zone C3 at P1 is selected through the direct editor, as in `v-k-link`. AF-ON hold arrows in
   four directions: `moveLinked` with the live pair `[1,4]` (H,V) and the C3 bound. At the matching commit point,
   `0x8b54[1338]`, `0x88b2[0]` and `0x5962[*]` equal `v-k-link`'s.
   - The ordered writes are compared and recorded.
   - A difference in the order or in the intermediate working copy fails unless the values are equal at the named
     commit, in which case it is recorded as explained (PLAN R7 rule).

### R8, R14 — the row: `v-p-row` (policy, `linkMap` absent, so stock 0) and `v-p-row-map` (control, `linkMap: 1`)

Both sessions run the same ops, with distinct ids:
1. Menu, `seekTitle 2.AF`, the AF Button walk. Check `rowIds`: `0x086A`, `0x086B`, `0x3D6F`, `0x3D70`. The screen texts
   for rows 1–3 equal the page-27 baseline (§2).
2. Down to row 4; the label text is the owner's label (`strings`, id `0x12f0`).
3. OK opens the chooser:
   - `chooser`: title id `0x12f0`, help id `0x12f1`, selected 0 (Off);
   - `strings`: the full help text.
4. Right, OK: `stored` with link true. Reopen: `chooser` selected 1.
5. Left, OK: `stored` with link false. Reopen: selected 0.
6. **EVF Auto Switch.**
   1. Home, menu, `seek` "Eye Sensor Settings", walk "EVF Auto Switch", OK.
   2. `chooser`: title id `0x0cac`, help id the stock one (a literal from `v-k-evf`), selected equal to `q.ui.evf`.
   3. Toggle: `q.ui.evf` changes 1 → 0 → 1, and equals `v-k-evf`'s values at the paired ops.
- **`v-k-evf` (stock).** The same EVF walk and toggles. It supplies the literals.
- **R14.** The policy session must pass 1–5. If it fails and the control passes, the plan is amended to the control
  before sealing (PLAN R14).

### R9 — `v-p-save`, then `v-p-open`

**`v-p-save`.**
1. Row-on: `stored`, link true.
2. Seed own C2 at `at(10,10)`; standard All (`cells`).
3. AF-ON down: `linkAll`.
4. Right down: `move` from `at(10,10)` to `at(14,10)` with C2's pair.
5. AF-ON up.
6. `settle`: `stored` with link true and `position.landscape = at(14,10)`. The store is owed by the move and completed in
   this settle.
7. `saveOps`, then `saved`.
8. A final-document check: the saved NVRAM document's `0x5b82` key image decodes to the same profile. The existing
   `storeCompare` with K2 locates it.

**`v-p-open`** (`nvramFrom: v-p-save`).
1. `load`: `decodesTo` with link true, version 4 and the mirror reference `v-p-save` step 6.
2. Standard All; AF-ON down: `linkAll` with own `at(14,10)`.

### R10 — `v-p-v3`, then `v-p-v3-open`

**`v-p-v3`.**
1. Boot. `plantRecord v3seed`: `cells5b82` equal the fixture words.
2. `load`: `mirrorFixture A`, and `load` decoded.
3. **Link Off witness.** Standard Single at P1; AF-ON down: `linkPub` with `negate`, so the publication is AF-ON's own
   point, not P1.
4. Row-on: `stored` with link true and legacy = A, every field.
5. Row-off: `stored` with link false and legacy = A.
6. Save.

**`v-p-v3-open`.** `load`: `decodesTo` with version 4, link false and the mirror equal to A.

### R11 — `v-p-new`, then `v-p-new-open`

**`v-p-new`.**
1. Boot. `load` with decoded false.
2. Row-on:
   - the `set-link` event has `created: true`;
   - `mirrorFixture factory`;
   - `stored` with link true and legacy = factory.
3. Save.

**`v-p-new-open`** (`nvramFrom: v-p-new`). `load`: `decodesTo` with link true, version 4 and mirror = factory.

### R12 — `v-k-sd` (stock persistence), then `v-p-sd` (candidate persistence)

**Both arms.**
1. The T39 menu setup. The `subjectFrom` anchor is the Subject Detection OK op; the next op is `sdcafCheck`.
2. Then the identical key route:
   1. AF-ON down;
   2. Right down;
   3. Right up;
   4. AF-ON up;
   5. S1 down;
   6. S1 up.

   On stock, the Right edges reach the direct screen, which is stock's own behaviour.

**Per paired op.**
- `producer` against stock.
- `cells`: `0xc021[0,2]`, `0x1e71[0]` and publics 25, 536 and 1712 are unchanged from the setup literals.
- `0x90a1` is recorded, but it is not a Human check (T39).
- **Targets.** The candidate's S1 `halfTarget` equals stock's. The candidate's AF-ON publication equals the reference
  for AF-ON's zone at the moved point.

### R13 — `v-k-reg` (genuine stock, `image: 'stock'`, no hook, no row), then `v-q-reg` (candidate, link Off, AF-ON never pressed)

Identical operations with paired labels:
1. Free arrows in four directions.
2. Direct-screen open and close.
3. S1 down and up (`halfTarget` equal).
4. Menu walk across `1.AF`–`4.AF` and the AF Button page.

Every paired op's `target`, `halfTarget`, `screen` and screen texts are equal. On the AF Button page, the comparison
excludes the row whose id is `0x3D70` (from `q.ui.rows`) and its texts, and nothing else.

## 4. Identity order and plans

**Identity order.**
1. The T15 list, unchanged.
2. The stock sessions: `v-k-steps`, `v-k-edges`, `v-k-bypass`, `v-k-holds`, `v-k-linkpub`, `v-k-link`, `v-k-evf`,
   `v-k-sd`, `v-k-reg`.
3. The candidate sessions: `v-q-steps`, `v-q-edges`, `v-q-pose`, `v-q-bypass`, `v-q-holds`, `v-p-link`, `v-p-row`,
   `v-p-row-map`, `v-p-save`, `v-p-open`, `v-p-v3`, `v-p-v3-open`, `v-p-new`, `v-p-new-open`, `v-p-sd`, `v-q-reg`.

**Plans.** These run their sessions against the identity seal, as the T15 plans do:
- `v29-moves`;
- `v29-link`;
- `v29-row`;
- `v29-persist`;
- `v29-sd`;
- `v29-reg`.

## 5. Construction still to build (PLAN v2)

- **Modules:** `relations_v29_v1`, `grid_v29`, the plan_v16 sessions and `v29Check` validation, and the exec_v23
  `judgeV29` call.
- **real_v25 observations:** `q.ui`, `q.producer` and the `0x5871` setup reads.
- **Authenticated chain:** `run_v29` (with `run4` supplied), `launch_v29`, `make_freeze_v29` (pinning the page-27
  baseline and fixtures) and `exitcheck_v29`, which requires the authenticated nine-session comparison at the real
  identity completion.
- **`test_v30`:**
  - the drop paths through the production settle wrapper;
  - the grid arithmetic;
  - every `v29Check` kind, positive and negative;
  - the v3 seed and factory fixtures;
  - the v4 cascade against independent fixtures.
