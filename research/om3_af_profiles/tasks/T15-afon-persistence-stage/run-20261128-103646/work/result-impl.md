# T15 result (Opus): v14, the correction round for code review run-20261125-141019-review

v14 is v13 with Sol's five required corrections. Each changed file is a new version; v13's files are unchanged and its
outputs are in `work/superseded-1/`. EMULATOR-ONLY. No emulator run in this stage.

## Corrections

1. **AF-ON edge health.**
   - **The relation.** `relations_t15_v2.judgeAfonEdge` requires edge status 0 and enabled 1.
   - **Where it applies.** `exec_v8` applies it to every AF-ON key operation (press and release) of every persistence
     session. That includes all 14 AF-ON edges (six zones and custom, press and release) of B's zone-candidate sequence, and the table steps in `p-a-save`.
   - **Tests.** Wrong status, disabled and missing edge each fail.
2. **Run-4 late returns.**
   - **The comparison.** `exec_v8.compareRun4` compares, for each of the nine accepted sessions, the
     `settle-late-return` rows (`op`, `predicted`, `actual`, `overNs`, `cap`) of the run-4 session JSONL with the new
     session JSONL. A missing, extra or changed row fails.
   - **The inputs.** The nine session files are authenticated run-4 inputs (`fixtures/references_v2.json`, 16 files
     checked against the pinned manifest) and real-only freeze inputs (`make_freeze_v14`).
   - **Tests.** Missing, extra, changed-actual and changed-predicted rows each fail.
3. **The final save screen.** The `saved` relation also requires `screen === 'shooting'`. A posted M on another
   screen fails (test).
4. **C1.**
   - **The checks.** `plan_v4` adds `<p>-c1-after-assign` (right after the Assign confirm) and `<p>-c1-after-recall`
     (right after the Recall confirm). Each requires the cells and the full mirror to be unchanged since the
     pre-Assign baseline `c1-v1`.
   - **Tests.** An Assign that changes the state fails even if Recall restores it, and a skipped Recall fails.
5. **Tests and evidence.**
   - **The NVRAM host.** `session_v4` moves the NVRAM host into the exported `createNvramHost`, which `runZone` uses
     with the same behaviour. A test drives it with OM-Emu's own `nvramdoc` functions: it folds M, E, the SCPU words,
     the SCPU memory and the clock, chains the final document into a second session (load decodes it, and saves fold
     onto a copy without touching the seed), and keeps a save made after the drive.
   - **Negative cases.** A skipped Recall fails, and an omitted B prerequisite (`aux90d1` back at the factory value)
     fails.
   - **The coverage claim.** The v13 relations test no longer claims "each kind"; its title lists the kinds it covers.
   - **Regenerated:** tests, freeze, manifest and external pin.

**Cascade:** `gate_v5`, `real_v11`, `fake_v7`, `run_v14`, `exitcheck_v14`, `launch_v14`, `make_freeze_v14` and
`test_v14`.

**Fake change.** `fake_v7` gives the toy menu a depth: OK descends a level, menu goes back a level, and the save is
posted when the top level closes. With this the save sequence ends on the shooting screen, which correction 3 requires.
The v13 toy toggled.

**Unchanged:** `afon_hooks_v10`, `codec_v3`, `expect_v2`, `relations_v4`, `run4_v1` and the fixtures (the new
`references_v2.json` is beside `references.json`).

## Validation (`OBSERVED`, pure Node)

- **Tests.** `test_v14.mjs m-final`: 78/78 PASS, which is the 71 v13 tests plus 7 v14 tests.
- **Development runs, both kept** (in `work/superseded-1/test-scratch/`):
  - `m-dev1`: 14 failures, cascading from the toy menu ending on the menu screen, which the new relation caught;
  - `m-dev2`: 78/78.
- **Freeze.** `785cabb9c775a942ac66f337e25bcb2bbae1a262530af5f1d8d3b7ce3c823ef0` (569 files).
- **Fake launches** (`launch_v14`): all seven plans give `ok:true`, `valid:false`. Identity and persist each gain the
  two C1 checks.

  | Plan | Operations |
  |---|---|
  | identity | 1,310 |
  | proof | 324 |
  | display-a | 30 |
  | display-b | 30 |
  | display-k2 | 29 |
  | display-k1 | 23 |
  | persist | 1,021 |
- **Refused.** The real proof given the fake identity is refused (`identity mode fake != real`).

## Next

Sol's re-review of the corrections. If accepted, a Grok run-only stage of seven processes on `launch_v14`.

**History.** The section below is v13 as reviewed.

# T15 result (Opus): persistence stage of the harness, v13 implementation, for code review

**Basis.** Design v5 (`work/design_v5.md`), accepted with three binding amendments
(`tasks/T15-afon-persistence-stage/decision-design-v5.md`). It builds on the accepted T13d v12 harness: the v12
files are unchanged, and the new versions sit beside them. EMULATOR-ONLY. No emulator run in this stage.

## 1. New files (`work/harness/`)

| File | What it is |
|---|---|
| `codec_v3.mjs`, `codec_v3.test.mjs` | Generated from the accepted T10b codec v2 and its tests by recorded edits (owner decision "Store all four"); §2.1 |
| `afon_hooks_v10.mjs` | v9 plus the store and load blocks, armed by the `load` operation; §2.2 |
| `session_v3.mjs` | v2 plus the NVRAM seed and fold, the fixed clock, teardown capture and the T10 save witness, all opt-in; §2.3 |
| `real_v10.mjs` | v9 plus the persistence pass-through, callback-depth counter, deliveries and capture fields, for `spec.persist` only; §2.3 |
| `gate_v4.mjs` | v3 plus the actions `load`, `walk`, `home`, `seek`, `switch`, `subdial`, `flip` |
| `plan_v3.mjs` | v2 plus the twelve persistence sessions and the `persist` plan; §2.4 |
| `expect_v2.mjs` | v1, also reproducing the persistence fields when present |
| `relations_t15_v1.mjs` | The persistence relations (new; `relations_v4` unchanged); §2.5 |
| `exec_v7.mjs` | v6 plus namespaces, the persistence checks, the NVRAM documents, the session checks and the run-4 comparison; §2.5 |
| `fake_v6.mjs` | v5 plus a toy persistence model; §3 |
| `run_v13.mjs`, `run4_v1.mjs`, `exitcheck_v13.mjs`, `launch_v13.mjs`, `make_freeze_v13.mjs`, `test_v13.mjs` | Cascade, run-4 authentication, the parent's NVRAM checks |
| `make_fixtures_v13.mjs`, `fixtures/profile_a.json`, `fixtures/profile_b.json`, `fixtures/references.json` | Fixtures frozen from the run-4 identity (recorded command `work/out/cmd/fixtures.*`) |

## 2. How the design and its amendments are implemented

### 2.1 Codec v3 (design §1)

- **Edits to v2.** `VERSION` is 3. Four fields follow the v2 payload: `kind`, `priority` and `aux90d1` (8 raw bits each),
  then `current` (11 bits, 0..1052).
- **Arithmetic.** Payload 156, fields 180, pad 4, used 200 bits (25 bytes), spare 8.
- **Tests.**
  - Every v2 test is ported.
  - Every value of the three raw fields, and every `current` value 0..1052, round-trips.
  - Out-of-range and non-integer values are rejected.
  - A v2 record decodes as `null`, and v2 refuses a v3 record.
  - The spare byte must be zero.
  - Every one of the 208 single-bit flips fails, on two profiles.
  - Result: 5,536 round trips and 198,648 rejections.

### 2.2 Hook v10 (design §2, v4 §1)

- **Pure helpers.** `profileOf`, `mirrorOf` (all `0xFF`, then the `FACTORY` slots, then every field) and
  `recordOfCells` are module-level. The test checks that `afon_hooks_v10` equals `afon_hooks_v9` once the T15 blocks
  are removed.
- **Store.**
  - `leave(why)`, for any `why` except `session-end` and only while armed, sets `storeOwed`.
  - The settle wrapper then stores: it reads 16 cells, runs `encode(profileOf(mirror))`, writes 13 cells through the
    stock setter, and reads 16 again.
  - A readback mismatch, a named-cell change or an encode RangeError throws.
  - Order: store, then the changed-record reload, then the owed writer. A reload in a settle that owes the writer
    throws.
- **Load.** It decodes the cells into `mirrorOf(profile|null)`, and sets `st.inited = false` on `null`.
- **Callback guard.**
  - Every getter and setter call from the store and the load checks `ctx.cbDepth`.
  - `real_v10` counts the callbacks of every `l.hook`, `l.observe`, `l.hook_rt` and `l.wrap` registered from
    `driveSession` on, in persistence sessions.
  - **Limit:** callbacks registered earlier in `runZone` (the T3a value hooks, face hook and observers) are not
    counted. None of them calls the store or the load.

### 2.3 Session and adapter (design §2)

- **Seed and fold.** `session_v3` takes `opts.nvramSeed` (the earlier session's final document). `load()` returns
  `nvramDecode(seed)`, and saves fold onto a copy, in order.
- **Clock.** `opts.clock` replaces `hostNow`. The plan sets `T15_CLOCK = 1764000000` for persistence sessions only.
- **Teardown capture.** `nvramDoc()` is read after `close_session`.
- **Save witness.** The `saveWitness` port of T10 `installWitness` patches `MenuLab.prototype._s_nand_write` once per
  process, from the first persistence session on. It records only, and its `finish` and `finish_after` swaps are
  scoped to the call.
- **Final documents.** `exec_v7` writes each final document as `nvram-<session>.json`, lists it in the completion and
  binds it in identity row `#nvram`, with the seed and final hashes. Reproduction fails on any difference. The parent
  (`exitcheck_v13`) checks that each listed document is present, with the right hash, for exactly the plan's
  persistence sessions.
- **Existing sessions.** They run `real_v10`, `session_v3` and `afon_hooks_v10` with exactly the v12 behaviour: no
  `load` (so unarmed), no seed, no clock, no witness, and no extra capture.

### 2.4 Operations, sessions and relations (design §4, §5; amendments)

- **Profile A (amendment 1).**
  - `p-a-save` runs the T8d candidate's table steps from base through l-af, with the same step names, in namespace
    `p-a-save`, so they are judged by the T8d rows against the shared `k1e` and `k2`.
  - It then edits in EXIF 8: enter, up, down, ok.
  - `profileA` builds A' from `fixtures/profile_a.json`, with the EXIF 8 position and `current` taken from
    `p-k1e-x8`'s live `0x5962[2]` and `0x88b2[0]` after the same keys.
  - A' is the only expectation for the projection, the full mirror, the cells and the stored record.
- **Profile B (amendments 2 and 3).**
  - `p-b-save` runs the zone candidate's **full** operation sequence (prefixed ids, judged by the zone relations
    against `zk1e`).
  - At `custom-flag-clear` the full mirror must equal `fixtures/profile_b.json`.
  - Then comes the editor exit: enter, **up, down**, ok. In T8d the direct screen is opened with up, and up also moves
    the position, so the down move undoes it.
  - `pbs-presave` requires a completed store, with the cells equal to `encode(profile_b)`. A missing store fails.
  - **Note for the review.** The amendment says "enter, ok". OK on the shooting screen does not leave the direct
    editor, so it would store nothing; the toy model showed this. If up and down do not cancel on the emulator, the
    `storedFixture` relation will fail visibly.
- **Reopen.**
  - The full 71-byte mirror equals the saving session's mirror at `presave`, and `mirrorOf(decode(cells))`.
  - Presses equal the saving session's independently judged presses. The EXIF 8 press must differ from landscape
    and EXIF 6.
  - Releases equal the session's own half-press record, with owner 2 on the press and 0 on the release.
- **No profile.** `p-fresh` presses `ALL` (the literal in `references.json`, from the T6 decision).
  `p-a-reopen`, `p-corrupt-open` and the press after the reset equal it.
- **Save.** T10's order, with checkpoints after each stage:
  - `2.AF` (via `pageTitle`) and `AF Target Mode`;
  - the screens after ok and after right-ok, compared with `p-k2-save`;
  - then a fresh posted M with status 0.
- **C1.**
  1. `set 0x99a1[0] = 5`, with readback;
  2. still_movie 2 (as T10), menu, seek and walk to Custom Mode, C1, Assign, with an optional confirm;
  3. `set = 10`, with readback;
  4. Recall, with an optional confirm, and readback 5;
  5. cells and mirror unchanged since step 1.
- **Reset.** Walk exactly `^Initialize All Settings$`, then `^Yes$` (no fallback). All 16 cells must be zero, then the
  mirror unset after the reload.
- **K2 store comparison** (`p-a-save` after the session):
  - live slots and size record equal before the save;
  - exactly one located key image;
  - M differences only at 2–3 and the unnamed cells, and nonempty;
  - E identical, and lengths equal.
- **Corruption and art.**
  - `flip` toggles bit 0 of cell 0 through the setter.
  - Art is T10's `artPass` steps, traced as named cells plus the screenshot SHA-256, and compared with stock
    `p-art-k1` (stock image, as T10).
- **Writer counts.** `writerCalls` is null for persistence sessions; the press relations carry the behaviour.

### 2.5 Run-4 regression (design §5.6)

- **Authentication.** `run4_v1.authenticateRun4` checks that the run-4 evidence manifest's SHA-256 equals the pin in
  `references.json`. It then checks every regression file (`identity.json`, `identity.seal.json`, `log.jsonl` and the
  four refresh files) against its manifest entry's SHA-256 and length.
- **The freeze.** The same files are listed in the freeze as real-only inputs, so the launcher also verifies them
  before and after.
- **This replaces a separate launcher input extension:** the inputs pass two checks, against the freeze and against
  the manifest.
- **The comparison.** `exec_v7.compareRun4` runs in the identity plan in real mode. For every operation of the nine
  accepted sessions it compares:
  - the identity row (`before`, `after`, `ident`) for JSON equality;
  - the log row (pass, problems, commit, settle, compact states, ident, `sourceMap.relations`);
  - each refresh file, byte for byte.

  Only `planSha`, `freezeSha`, the seal and `sourceMap.fields` are outside the comparison. A missing row fails.
- **Kept identical on purpose.** The landscape pose relation keeps its v12 source text, so `sourceMap.relations` stay
  comparable.

## 3. Fake adapter (not emulator evidence)

**Changes from `fake_v5`:**
- the toy mirror before any editor entry or load is all `0xFF`, as on the real image (v5 used the packed factory
  half);
- toy dials step through the codec's zone domain;
- positions wrap within 0..1052, and "down" moves +117;
- in persistence sessions with no profile, the toy presses `ALL`.

**The toy persistence model:**
- cells and codec v3;
- the toy settle (store, then reload);
- menu texts and saves;
- C1, reset, flip and art effects;
- a toy NVRAM document that seeds `nvramFrom`.

**Not evaluated in fake mode.** The run-4 fixture relations (`profileA`, `mirrorFixture`, `storedFixture`) cannot
apply to the toy. `exec_v7` reads the fixtures in every mode, so the freeze lists them, but passes them only in real
mode. Fake runs record these relations as not evaluated. The unit tests cover them positively and negatively. Fake runs
are never valid.

## 4. Validation (`OBSERVED`, pure Node)

**Tests.** `test_v13.mjs k-final`: 71/71 PASS. That is the 60 v12 tests, with module names moved to v13, plus 11 T15
tests:
1. codec v3;
2. hook v10 text identity;
3. fixture provenance and byte-exact `mirrorOf`/`profileOf`;
4. the store in a controlled lab (unarmed, then armed);
5. closed failures: setter fault, named cell, out-of-domain mirror, callback depth;
6. reload on a changed record, no reload on a seed, and a reload with an owed writer;
7. negative cases for each relation kind;
8. the validator on `nvramFrom` and persistence fields;
9. the parent's load, NVRAM document and run-4 checks;
10. run-4 authentication and tamper refusal;
11. the run-4 comparator.

**Freeze.** `make_freeze_v13 freeze-cap`: `2f265a1cf6bfd05733a020a77802a4c3bbcba30061c6384cd567f8cc8d8dcf81`
(547 files).

**Fake launches** (`launch_v13`): all seven plans give `ok:true`, `valid:false`. The operation counts are:

| Plan | Operations |
|---|---|
| identity | 1,308 |
| proof | 324 |
| display-a | 30 |
| display-b | 30 |
| display-k2 | 29 |
| display-k1 | 23 |
| persist | 1,019 |

The real proof given the fake identity is refused (`identity mode fake != real`).

**Development runs.**
- **Kept:** the fake smoke runs `work/test-scratch/smoke-a1` … `smoke-a6`. a1–a5 failed on toy and plan defects that
  were fixed: the no-profile press, the EXIF 8 move direction, the reset text, position wrap, and B's missing editor
  open. a6 passed. Also kept: `k-dev4` (71/71).
- **Deleted before rerunning, not retained:**
  - `k-dev1` and `k-dev2` crashed at import on the new `fixtures/` directory;
  - `k-dev3` had 17 failures cascading from a flat harness copy.

## 5. Limits (`INFERRED`)

- **No emulator run yet.** The stock menu navigation (save, C1, reset, art), the witness and the up/down editor exit
  are untested on the emulator.
- **Seven processes.** The identity plan is about three times longer than v12's.
- **What a pass would establish:** persistence on the emulator only. It would not establish C2–C4, the camera's
  settings save/load, backups, flash durability or hardware (design §0, §8).

## 6. Next

A Sol code review. If accepted, a Grok run-only stage of seven processes on `launch_v13`.

## Earlier T15 stages (design rounds)

﻿# T15 stage 1 (Opus): design for review

The design is `work/design_v3.md`. `work/harness/` is an unchanged copy of the accepted T13d v12 harness (freeze `28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb`; run 4 accepted, `tasks/T13d-display-proof/decision-run4.md`), copied from `C:\Dev\OM3-tasks\T13d-display-proof\ws\work\harness`, with 109 files that are hash-identical to that source. No code was written for T15 yet. No Grok run and no emulator process.

## Round 2

The design is now `work/design_v4.md`, which supersedes `design_v3.md` (kept unchanged). It answers the eight required corrections of `run-20261124-202001-review` (copied to `audit/previous-review.md`) in its §10. `work/harness/` is unchanged.

## Round 3

The design is now `work/design_v5.md`, after T15a (`audit/t15a-decision.md`) and the owner decision `audit/t15a-decision-owner.md` ("Store all four"). It supersedes v4 (rejected, `audit/previous-review.md`). `work/harness/` is unchanged.
