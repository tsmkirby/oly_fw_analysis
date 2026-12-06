# v29 session design — draft 1 (Opus, 2026-12-05)

This implements `PLAN.md` v2 (R1–R14) on the v29 build: `plan_v16`, `gate_v17`, `exec_v23`, `real_v25`,
`relations_t29_v1`. Every session is EMULATOR-ONLY. Every v29 session is on the **identity** plan, after the T15
sessions. The T15 sessions and their order are unchanged, so the nine run-4 sessions keep their rows.

## 1. New judgement: `v29Check` (module `relations_v29_v1.mjs`)

**The judge.**
- An op may carry `v29Check: { kind, ... }`. exec_v23 calls `judgeV29(judge, opId, check, before, after, q, ctx)`, where
  `q` is the op's qmrec row (hook log since the op began, and named cells).
- Every expected value is a plan literal, a value computed by the module's own grid arithmetic from plan literals, or a
  recorded state from an earlier op or session (`ref:`). No expected value is read from the hook.
- The moves in a check are those logged during the operation whose settle applied them. That is a key's `up` op, or a
  `settle` op.

**Kinds.**

- **`move`**
  - Fields: `{ dir, from, step: [sx, sy], zone, bank, preset }`, all literals.
  - Requires exactly one `move` event with bank `bank`, from `from`, and to = `grid(from, dir, step, preset)`, where
    `grid` is the module's own arithmetic: the 39×27 grid, the T25 stop, and the preset ring.
  - Requires the event's `step` and `zone` to equal the literals.
  - Requires the published AF-ON target (`after.target`) to differ from `before.target`, which is the consumer change.
  - Requires the live standard cells `0x88b2[0]` and `0x5962[*]` to be unchanged: `before` equals `after` in state
    `live`.
- **`moveLinked`**
  - Fields: as `move`, but the standard point moves.
  - Requires a `move-linked` event.
  - Requires `after` live `0x88b2[0] = to` and `0x5962[bank] = to`.
  - Requires the mirror's position banks to be unchanged.
- **`noMove`**
  - Requires no `move` or `move-linked` event.
  - Requires the mirror, the live cells and `target` to be unchanged.
  - With `drop: reason`, requires exactly one `drop` event with that reason.
- **`edge`**
  - Requires an `edge` event, or a move whose `to` equals the literal stop.
  - Requires the stop to equal the matched stock control's recorded stop (`ref:` session and op).
- **`skip`**
  - Requires a `mode-skip` event for the expected key.
  - Requires the claims: a press claim at site `0x61081e41` and its queue flag.
- **`free`**
  - For a free arrow after a hold: requires no claim and no `mode-skip`.
  - Requires `after.screen` to be the direct screen, and the standard point to change by the stock step (literal).
- **`epoch`**
  - Requires one `drop` with reason `earlier-hold`, and exactly one applied move from the new hold.
- **`reloadDrop`**
  - Requires a `drop` with reason `record-reloaded`.
  - Requires the mirror, the live cells and `target` to equal the op's `before`, and the stored cells to equal the
    planted change.
- **`linkPub`**
  - Requires the published target to equal the stock target for the standard live index with AF-ON's zone.
  - That stock target is the recorded state of a stock control session with the same standard point and AF-ON's zone
    as its own zone.
- **`linkAll`**
  - Requires the published target to equal the AF-ON own-point publication: the recorded state of the unlinked
    control at the same mirror.
- **`cells`**
  - Fields: `{ live5871: [v, h], work1338, c2c, c3b69 }`, all literals.
  - Requires the qmrec named cells to equal them. This is used to prove the setup (distinct step pairs, bypass state).
- **`stored`**
  - Requires a completed store after the move: the persist stores count increased, the store event in qmrec has
    version 4, and the cells decode with `link` equal to the literal and `position[pose]` equal to the literal.

## 2. Seeding

- **Mirror seeding.** The existing `mirror` op writes a full 71-byte mirror built by the plan's `mirror71(fields)` from
  literals. Its fields are zone per bank, position per bank, step pairs C1–C4, size, dim, kind, and priority.
- **Live step.** The live step is set by `set 0x5871[0..1]`, for a pair distinct from every C-pair.
- **Linked standard point.** The live zone and point are set by `set 0x99a1[b]`, `0x84d1[0]` (kind) and
  `0x88b2[0]`/`0x5962[b]`.
- **Link On.**
  - Through the row in persistence sessions (R8, R9, R11): menu, then `seekTitle 2.AF`, then the AF Button walk, then
    the `0x3D70` row, then OK, Right and OK.
  - Otherwise through the plan op `set` on no key. The hook's `setLink` is the code under test, so link-On sessions
    outside R8/R9/R11 also use the row; that costs about 30 ops per session.
- **Settle.** Every judged move is followed by a `settle` op before any persistence check.

## 3. Sessions

Abbreviations:
- **boot**: `bootFor`.
- **hold(d)**: AF-ON down; arrow `d` down and up; AF-ON up.
- **row-on**: the Position Link row walk ending in On.

**Unlinked moves (R1, R3)**

- **`v-q-steps` (candidate, R1/R3).**
  - Setup: boot; set the live step to `0x5871 = [3, 5]`; seed C1–C4 pairs (1,2), (2,4), (4,1), (5,3); AF-ON zone C1
    at a mid-grid point.
  - For each of C1–C4, hold Up, Down, Left and Right, with a `move` check on each.
  - Seed a preset zone (Mid), hold Right, and check the step is the live pair.
  - After each hold, AF-ON up: `target` equals the standard publication recorded before the hold (`ref:self`).
- **`v-k-free` (stock K1).** Free arrows on the same live setup. This is the stock-step reference for `free` and R13.

**Edges (R2)**

- **`v-q-edges` (candidate).** For each preset (Single, Small, Cross, Mid, Large), and for C1:
  - seed the start one step from each outer edge;
  - hold toward the edge twice;
  - check with `edge`.
- **`v-k-edges` (stock).** The same starts as the standard zone; stock direct-screen arrows record the stops. For C1,
  the literal stops are columns 0 and 38 and rows 0 and 26.

**Portrait (R4)**

- **`v-q-pose` (candidate).**
  - Seed distinct positions in banks 0, 2 and 4.
  - Pose EXIF 6, hold Right with no op between the pose and the hold: `move` with bank 4.
  - Pose EXIF 8 and do the same: bank 2.
- **`v-q-bypass` (candidate) and `v-k-bypass` (stock).**
  - `0x2c`/`0x3b69` = 1, set and verified by `cells`.
  - Pose EXIF 6, hold Right (candidate) or a free arrow (stock).
  - The bank moved must equal stock's: the stock bank is recorded and the candidate is compared with it.
  - Saved-versus-change selection uses the same pair with its own setting. If stock cannot be driven into a case, the
    case is recorded open.

**Hold boundaries (R5)**

- **`v-q-holds` (candidate).**
  - **(a)** AF-ON down, Right down, AF-ON up, Right up: `skip`, the claim, `noMove` drop hold-ended. Then a free Right:
    `free`.
  - **(b)** With the standard zone All, AF-ON down, Right down and up (claimed), the direct screen not opened
    (`after.screen`), AF-ON up: free Right then `free`.
  - **Orphan release.** Right up with no down, then a free Right: `free`.
  - **One settle.** AF-ON down, Right down, AF-ON up, AF-ON down, Left down, all with idle 0 so that no settle runs
    between them; then `settle`: `epoch`.
  - **Reload.** In a persistence variant (`v-p-reload`): load profile A; AF-ON down, Right down; `plantRecord` with
    profile A′ (one changed position, frozen v4 cells); `settle`: `reloadDrop`.

**Link (R6, R7)**

- **`v-p-link` (persistence candidate, R6/R7).**
  - Setup: boot; load nothing; row-on, which creates the profile (R11 also covers this).
  - Standard zone Single, at point P1.
  - Then:
    1. AF-ON down: `linkPub` (AF-ON's zone at P1).
    2. Standard zone All: `linkAll`.
    3. A linked-All hold in each of four directions: `move` (unlinked arithmetic on the own point) with the standard
       point unchanged.
    4. Standard zone back to Single: `linkPub` at P1, which is retained.
    5. Move the standard point with stock free arrows to P2; AF-ON down: `linkPub` at P2.
    6. A linked hold in each of four directions: `moveLinked` with the standard zone's step and bound.
  - `0x8b54[1338]` and the ordered writes are compared with `v-k-link`.
- **`v-k-link` (stock).** The same standard setup; free arrows of the same deltas. It records `0x8b54[1338]` and the
  live cells.
- **`v-k-linkpub` (stock).** The standard zone set to AF-ON's zone at P1 and then P2; S1 down records the reference
  targets for `linkPub`.

**Row (R8, R14)**

- **`v-p-row` (persistence candidate, `linkRow`, `linkText`).**
  1. Menu walk to AF Button, with `screenText` checks: four rows with the ids, and the label at row 4.
  2. Open the chooser: title, help and label text literals (`screenText`).
  3. Right and OK: link stored (`stored`, link true).
  4. Reopen: the highlight is On.
  5. Left and OK: link false stored.
  6. Reopen: Off.
  7. `seek` to Eye Sensor Settings, then EVF Auto Switch, OK: title "EVF Auto Switch" and the stock help (`screenText`
     literals). Toggle Off and On, and check the stock key `0x0cac` row value through the getter.
- **`v-p-row-map` (persistence candidate, `linkMap` non-zero).** Steps 1–6 above, as the R14 control.
- **Baseline for `0x3D6F`.** `v-p-row` records the rows' screen texts; they are compared with the sealed T15
  candidate's page-27 texts, ignoring row 4 by id.

**Persistence (R9, R10, R11)**

- **`v-p-save` (candidate).**
  - row-on, standard All, then a held Right on the own point: `move`.
  - `settle`, then `stored` (link true, moved position).
  - The stock menu save (`saveOps`), then `saved`.
- **`v-p-open` (candidate, `nvramFrom: v-p-save`).** `load`, then `decodesTo` (link true), then AF-ON down: the
  publication equals `v-p-save`'s after-move publication (`ref:`).
- **`v-p-v3` (candidate).**
  - `plantRecord` with a v3 seed, whose cells are a frozen literal and whose fixture is profile A, then `load`:
    - mirror equals profile A (`mirrorFixture`);
    - link Off: AF-ON down publishes the own point while the standard zone is Single (not linked).
  - A held move, then `settle` and `stored`: version 4, link false, and every legacy field equal to profile A except the
    moved position.
  - Save.
- **`v-p-v3-open` (candidate, `nvramFrom: v-p-v3`).** `load`, then `decodesTo`: version 4.
- **`v-p-new` (candidate).**
  - Fresh: `load` decodes nothing.
  - row-on, then `cells` equal to mirror factory slots (`mirrorFixture` FACTORY), then `stored` (link true).
  - Save.
- **`v-p-new-open`.** Reload decodes link true.

**Subject Detect (R12)**

- **`v-p-sd` (persistence candidate, `subjectFrom`) and `v-k-sd` (persistence stock).** Setup as in the T39 decision,
  ending in an `sdcafCheck` op. Then:
  - candidate: hold Right, AF-ON up, S1 down and up;
  - stock: AF-ON down and up, S1 down and up.
- **Per op:** the detection, AF-mode and producer observations named in T35 (`0x90a1`, `0xc021[0,2]`, `0x1e71[0]`,
  publics 25, 536 and 1712, `target`, `halfTarget`) must equal stock at the matching op.

**Stock regression (R13)**

- **`v-k-reg` (stock) and `v-q-reg` (candidate, link Off, AF-ON never pressed).**
  - Free arrows, the direct screen, S1, and the menu walk across the AF pages.
  - Every op's `target`, `screen` and screen texts are equal, except page 27's row 4 (ignored by id).

## 4. Order and plan names

- **identity:** the T15 list, then `v-k-free`, `v-k-edges`, `v-k-bypass`, `v-k-link`, `v-k-linkpub`, `v-k-sd`,
  `v-k-reg`, then the candidate sessions. Stock references come first, so every `ref:` names an earlier session.
- **New plans:** `v29-moves` (R1–R7), `v29-row` (R8, R14), `v29-persist` (R9–R11), `v29-sd` (R12), `v29-reg` (R13).

## 5. Decided points (Opus) and open points for review

1. **The link toggle (decided).** The link is turned On only through the row (row-on), in `v-p-link`, `v-p-row`,
   `v-p-save` and `v-p-new`. The construction option `opts.link` is not used by any session.
2. **The one-settle hold (decided).** Every key edge settles in OM-Emu: `key()` pushes the UI_IN group, and both
   `push_group` (`emu/src/lab/play.mjs:1578`) and `event()` (`emu/src/lab/nav.mjs:297`) call `settle`. An AF-ON up
   therefore always settles, and drops the pending moves as hold-ended, before a new hold starts. So the earlier-hold
   path is not reachable through the stock key delivery.
   - The one-settle case is tested in `test_v30` on the production path: the hook's settle wrapper with a scripted
     owner and queue.
   - In acceptance, R5 records it as a BOUNDARY: not reachable through the delivery.
   - No new `keys` op.
3. **`v-q-bypass` (open).** Whether stock can be driven into bypass-on, and into saved-versus-change selection, is
   unknown until it is tried; those cases may be recorded open.
4. **For review.** Is each `v29Check` kind strong enough and non-vacuous? Are any controls missing? Is the session split
   too coarse or too fine for the T15 bar?
