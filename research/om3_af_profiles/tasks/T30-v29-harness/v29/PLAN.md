# v29 acceptance plan — v2 (Opus, 2026-12-05; T38 corrections A1–A5 applied)

The v1 draft is in git history (archive). This version supersedes it.

## Scope

The v29 harness extends the sealed T15 v28 harness (run 11) with quick move, the position link, the Position Link row
and codec v4. It uses `afon_hooks_v15`, `session_v6` and `codec_v4`. Every T15 v28 plan (identity, proof, display,
persist) must still pass, under the v4 cascade below. Every session is EMULATOR-ONLY.

## Owner inputs (decided 2026-12-03)

- Label "AF-ON Position Link"; help "Use the AF target position for AF-ON. AF-ON keeps its own target mode." Shown by
  GetString substitution plus the T37 title override.
- Turning the link On with no profile creates the profile.

## Policy decided by Opus (T38 decision)

- A linked held arrow moves the shared standard point by the standard zone's step and bound.
- The link cache refreshes at every owed publication.
- The `0x3D70` mapped getter is stock 0. A non-zero key is the recorded control (R14).

## Evidence rules (all sessions)

- **v29-only records.** New evidence goes in v29-only per-operation records (`qmrec`), written by the v15 hook and the
  v6 session. The shared run-4 capture rows stay byte-identical, so the nine-session run-4 comparison stays
  authenticated. `qmrec` carries:
  - each claim (site, D0, `*A1`, owner, MODE, bank);
  - each T33 skip;
  - the queue, each move (bank, from, to, `stepXY`, zone, preset), and each drop with its reason (hold-ended,
    record-reloaded, earlier-hold);
  - the hold epoch;
  - the link cache, `set-link` (with `created`), every store (version, link), and every load;
  - the `0x5871` pair, `0x8b54[1338]`, `0x2c` and `0x3b69` at named points.
- **No vacuous pass.** A move witness requires a move record **and** the published consumer change. A store witness
  requires a completed store record after the move, the native save, and the final NVRAM document. A trailing check is
  preceded by a settle operation.
- **Matched stock controls.** Every behaviour compared with stock has one, on the stock image, with the same
  operations and named outcomes.

## Requirements and pass conditions

**R1 — Quick move, unlinked, four directions.**
- Pass: each held Up, Down, Left and Right moves the AF-ON point by exactly the zone's step on its axis (per-edge
  delta asserted). The standard live point, and every bank other than `bank()`, are unchanged. The screen stays on
  shooting. AF-ON up restores the standard publication exactly.

**R2 — Edges.** Starts reach the outer ring.
- Pass: for each preset (Single, Small, Cross, Mid, Large) the stops equal the matched stock control. This includes
  the per-preset snaps carried from T34 (Small's four rewrites, Large's row rewrites). C1 reaches exactly columns 0 and
  38 and rows 0 and 26.

**R3 — Steps.**
- Pass: for each of C1–C4 with an unequal V/H pair, AF-ON on that zone moves V rows and H columns. A live (standard)
  pair distinct from all of them is in effect, which proves the AF-ON zone's own pair is the one used. A preset AF-ON
  zone uses the live pair.

**R4 — Portrait.**
- Pass: EXIF 6 moves bank 4 and EXIF 8 moves bank 2 **on the first move without a prior refresh**, with distinct seeds
  per bank, and the publication shows that bank.
- Bypass-on (`0x2c`/`0x3b69` = 1) and saved-versus-change selection get matched stock controls, and the candidate
  must equal stock. If stock cannot be driven into a case, that case is recorded as open, not passed.
- **Built (Opus, 2026-12-06; `dev/v29-d17`).**
  - `0x3b69` takes a write. At 0 and at 1 under EXIF 6, the K2 control's free Right changes `0x5962[4]`, and the
    candidate's held Right moves bank 4 (`bankMatch`).
  - `0x2c` does not take a setter write (T41). The `0x2c` cases and the change-bank selection are **OPEN**.

**R5 — Hold boundaries.**
- Pass, for each of (a) AF-ON up before the arrow release, (b) AF-ON over the open direct screen, and an orphan
  release:
  - `qmrec` shows the T33 skip and the claims;
  - the first free Right afterwards opens the direct screen and moves the standard point, with no recovery operation
    in between.
- **Drop paths (amended, T40 decision 2).** Every key edge settles and a held move applies at the arrow-down settle,
  so the `hold-ended`, `earlier-hold` and `record-reloaded` drops are not produced by key delivery. They are tested in
  `test_v30` through the production settle wrapper with scripted state: the epoch advances, only the new move applies,
  and a reload drop has no side effect. Acceptance records one BOUNDARY for them.

**R6 — Link cycle.**
- Pass, in all four directions:
  - linked publication equals the standard live index with AF-ON's own zone;
  - standard All gives AF-ON's own saved point;
  - a linked-All held move changes only the AF-ON saved point;
  - back on a point zone, the link resumes at the retained standard point;
  - the first publication after a standard point or zone change uses the new point.

**R7 — Linked quick move.**
- Pass: a held arrow moves the shared standard point (`0x88b2[0]` and `0x5962[bank]`) by the standard zone's step and
  bound. `0x8b54[1338]` and the ordered writes are compared with a stock free move of the same delta.
- Pass rule: the final values are equal. A difference in write order or in the working copy is recorded and must be
  explained (accepted only if stock's own later commit makes them equal).

- **Built (Opus, 2026-12-06; T43 W2; dev runs `v29-d22`, `v29-d23`).** `v-q-r7` against the K2 arm `v-k-r7`, both
  starting from the bring-up standard point (Small, 526).
  - **The candidate.** A linked held Right moves the shared point to 529 (`0x88b2[0]`, `0x5962[0]`). It does **not**
    write the working copy: `0x8b54[1338]` stays 526, where stock's arrow writes it first (T42). That is the recorded
    difference.
  - **The next native commit.** A free Right continues from 529 to 532 and writes `0x8b54[1338] = 532`. S1 then
    publishes 532, equal (`pair`) to the control after two free Rights.
  - **Accepted under the R7 rule:** the next native commit makes the values equal.
  - **Open for the owner hardware stage:** what a user would see if the direct editor reads the working copy before
    any free arrow, for example on a menu-driven editor entry.

**Route and fixture amendments (Opus, 2026-12-06; T44 decision W7; dev `v29-d26` to `d32`)**

- **R2 is matched on every arm.** The K2 control selects each zone by the main dial on the direct screen: Small from
  bring-up, then Cross, Mid, Large, Single, and C1 with `0x5a11[5..8] = 1`. It then walks to each edge and one press
  past it. The candidate makes the same presses from the control's start. Every stop must be equal (`edgeMatch`).
- **R5 controls.** `v-k-holds` is the K2 arm of the holds keys: the first free Right is matched. `v-k-orphan` and
  `v-q-orphan` are a release with no press followed by an immediate free Right, matched.
- **R9 route.**
  - `v-p-save` makes no direct standard setup. Setting the standard zone and point directly put six extra M differences
    into the saved document (`d26`).
  - The session order: an unlinked own-point move, its store, then link On through the row, then the menu save. The
    final document is compared with the K2 store control `p-k2-save`, which the `v29-persist` plan includes.
- **R10 fixture.** The v3 seed is the frozen codec v3 encoding of the plan's C2 seed mirror (`V29_V3SEED`), not T15
  fixture A, because it carries distinct unequal step pairs that fixture A does not. The initial load is judged with
  literal version 3 and link false, and with the seed mirror itself.
- **R8 baseline.** The sealed T15 run-11 AF Button page title band (`pk2-sv-nav2-up`, cursor on row 1). Rows and texts
  are compared with the fresh K2 page (added `0x3D70` only) and with genuine stock (added `0x3D6F`, `0x3D70`).

**R8 — Row.**
- `linkText` is frozen and passed.
- Pass:
  - four rows, with ids `0x086A`, `0x086B`, `0x3D6F`, `0x3D70`;
  - the cursor reaches the row;
  - the chooser title, the row label and the full two-line help are the owner's text;
  - On and Off both commit, and each survives a reopen.
- The sealed three-row candidate page is the baseline for `0x3D6F` and the two original rows.
- EVF Auto Switch (setup menu, Monitor/Sound/Connection, Eye Sensor Settings, reached with `seek` on visible row text) keeps title `0x0cac` "EVF Auto Switch", its stock help and its Off/On behaviour.

**R9 — Persistence through a new session.**
- One witness: with the link On and standard All, a held move changes the AF-ON own point (exact pre- and post-move
  values).
- Pass:
  - a completed v4 store after the move;
  - the native save and the final document;
  - a fresh session on that document decodes `link` true and the moved point, and publishes it.

**R10 — v3 upgrade.**
- Setup: a known-good frozen v3 seed is planted (new op `plantRecord`, labelled).
- Pass:
  - load gives link Off and every legacy field;
  - the first v4 store preserves every legacy field (compared field by field);
  - a fresh session decodes v4.

**R11 — Link before any profile.**
- Pass:
  - the profile is initially absent (`null` decode);
  - link On fills the mirror with exactly the editor's factory slots;
  - a v4 store with `link` true follows;
  - a fresh session reloads it.

**R12 — The T33 skip's side effects.**
- Subject Detect (Human) and C-AF are set through the stock menus, as T39 established (a direct cell write is not
  equivalent). Preconditions: a blank stills screen, the landscape bank, lever 0.
  1. Menu, then `@A02C@AF Mode` (not `@A027@`), Up onto C-AF, then OK, with a raised confirmation budget (documented).
  2. Page `2. AF`, `Subject Detection`, Right onto the face, then OK.
  Both commits must complete. The `0x1e71[0] === 0` invariant is relaxed for R12 sessions only, and that is recorded.
- In each arm, immediately before the action, assert `0xc021[0] = 2`, `0xc021[2] = 2`, public 25 = 1, public 536 = 1,
  `0x1e71[0] = 6` and public 1712 = 6. Every one of these is false on a blank boot.
- **Amended (Opus, 2026-12-06; dev runs `dev/v29-d10` to `d13`).**
  - **The literals depend on the bring-up.** In the harness bring-up (T8 setup: lever 1, S-AF set through the focus
    API), the stills AF Mode commit writes `0xc021[0]` and public 25. The T39 literals for index 2 and public 536 came
    from T39's lever-0 boot. The harness assertions are therefore `0xc021 = [2, 1]` (index 0 and index 2), public 25 = 1,
    `0x1e71[0] = 6` and public 1712 = 6. The screenshot shows C-AF and the face icon.
  - **The route.** C-AF is selected with one Down from the S-AF highlight; OM-Emu's menu walk does not model the
    popup. Both confirmation OKs carry the documented budget, which covers each key's settle time.
  - **BOUNDARY: Subject Detect Human.** With Human active, the candidate (`d11`) and the K2 control (`d12`) both stop at
    the first AF-ON release with the OM-Emu S-CPU3 ring error, the CPU3 limit recorded in T5. It is matched in both arms
    and is not a v29 effect.
  - **What acceptance runs.** R12 runs with C-AF and Subject Detect Off: `v-p-caf` (candidate) and `v-k-caf` (K2
    control), on the T30 edge route with the active T33 skip and S1. C-AF must stay set at every op.
  - **Still to add:** the producer comparison (`_DAT_62b7f9b8`, the `FUN_61086a44` count) between the two arms.
  - **Owner hardware stage.** Subject Detect Human with the T33 skip active remains to be checked there.
- Pass: through the held quick move, AF-ON up and S1, the named detection, AF-mode and producer observations equal a
  matched stock control.

- **Built (T42–T45).** `v-p-caf` against the K2 control `v-k-caf`.
  - **Producer.** `_DAT_62b7f9b8` before and after every paired op is equal. The `FUN_61086a44` entry counts are equal
    on every op except the decisive skip op `c-right-down`, where the pair is the literal `[0, 1]` (candidate,
    control).
  - **S1** (`s1Std`). Each arm publishes its own standard cells, and the candidate's standard point is the control's
    minus 3: the control's held Right of route (c) moved the standard point, while the candidate's moved the AF-ON
    point.

**R13 — Stock regression.**
- The genuine stock image (no hook, no row) is compared with the candidate.
- Pass: free arrows, the direct screen, S1 publication and the menus are identical, apart from page 27's added row
  (the comparison ignores that row by id).
- **Split (T43, accepted).**
  - Against genuine stock (`v-k-reg`): free arrows, the direct screen and the menu pages are compared by screen and
    texts. The AF Button page adds exactly `0x3D6F` and `0x3D70`, and its extra texts are exactly
    `'@A040@AF Target Mode', 'AF-ON Position Link', 'Off'`, in order.
  - Against K2 (`v-k2-reg`): S1 and the publication it carries are compared, because the accepted T8 overlay publishes
    the live zone on S1 where genuine stock does not. The page adds exactly `0x3D70`.
  - The `0x3D70` label is bound to its row record (`rowLabel`).

**R14 — Mapped-key policy.**
- Two sessions with distinct ids: stock 0 (policy) and a non-zero control.
- Pass: the policy session passes R8's open, commit (both values) and reopen. If it fails and the control passes, the
  plan is amended to the control before sealing.

## Construction (T15 cascade, versioned)

- **Entry points.**
  - `plan_v16`: the new operations `plantRecord` and `settle`; the menu walks (EVF Auto Switch, the R12 setup) use the
    existing `seek`/`seekTitle` on visible row text, the R12 confirm key carries `budget: caf-confirm`; and the
    sessions above on the **identity** plan.
  - `real_v25`: local frozen imports only, with no machine paths; `afon_hooks_v15` and `session_v6` imported
    relatively.
  - `gate_v17`, `exec_v23`, `relations_t29_v1` (the v4 store relation), the v4 fake and capture adapter,
    `exitcheck_v29`, `launch_v29`, `make_freeze_v29`, `test_v30`.
- **Wiring.**
  - The session options (`linkRow`, `linkText`, `linkMap`) and the hook options (`link`, `testHooks`) are validated.
  - `ctx.bindAfon(api)` is called after `installCombined` and before `body`.
  - The display-getter split is kept.
- **The v4 cascade.**
  - Every T15 lifecycle check moves to v4 expectations: identity, proof, display, persist, named-cell guards,
    stock-store comparisons, and the independent fixtures.
  - The nine-session run-4 comparison stays authenticated on unchanged rows.
- **Test-only constructs.** `forgetLinkForTest` stays in test code; the stale release, codec and move text is
  corrected.
- **Seal.** A fresh identity seal covers the new sessions, and they are reproduced through the pinned launcher.
- **`test_v30`.**
  - Production-path tests: codec, step/ring/grid arithmetic, epoch and reload drops, claim predicate, link policy.
  - Negative cases: a missing move or store event, wrong axes, a wrong bank, title leakage onto EVF Auto Switch,
    malformed operations, and commit refusal.

## Acceptance conditions (T45 decision)

The v29 acceptance run passes only if all of these hold:

1. **The real identity plan** completes through `launch_v29`, and every v29 session's relations pass.
2. **The authenticated run-4 regression** compares the nine sessions' 436 rows equal to run 4 (`exec_v23`
   `compareRun4`, required by `exitcheck_v29` for real identity).
3. **The six original T15 reproduction plans** (proof, display-a, display-b, display-k2, display-k1, persist) reproduce
   the new identity seal through the pinned launcher. So do the v29 plans: `v29-holds`, `v29-edges`, `v29-steps`,
   `v29-pose`, `v29-link`, `v29-persist`, `v29-row`, `v29-caf`, `v29-reg`.
4. **Every completion that runs a v29 session** lists the `V29_BOUNDARIES` exactly, in this order (the order
   `exitcheck_v29` enforces):
   1. the R5 drops BOUNDARY;
   2. the R12 Subject Detect Human BOUNDARY;
   3. the R5 orphan release BOUNDARY;
   4. R4 `0x2c` OPEN;
   5. the R7 menu-entry OPEN.
5. **`test_v30`** passes, and the replay reproduces all 17 published modules.

## Review path

1. Opus builds.
2. Sol reviews the code against the T15 bar.
3. Grok runs.
4. Sol reviews the run.
