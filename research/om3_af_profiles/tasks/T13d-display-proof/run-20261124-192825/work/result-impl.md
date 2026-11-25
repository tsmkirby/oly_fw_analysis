# T13d result (Opus): display stage, v12 (T13h decision; owner decision "Record, don't fail")

## Why v12

Run 3 (`run-20261124-161518`, v11) passed the core sessions and all twelve seed-a edges. It then failed the
session-end recorder check `disp-seed-a-refresh` (`tasks/T13d-display-proof/decision-run3.md`). T13h diagnosed the
record (`tasks/T13h-refresh-record-diagnosis/decision.md`, accepted with corrections):
- **63,967 orphans.** 40,305 are direct firmware getter calls during the edges, outside the refresh function, all with
  returns. 34 are explicit display-hook substitutions, all with returns. 23,628 are HLE stub finishes (memcpy, memset,
  malloc, free, core-id and others) wrongly recorded as getter calls.
- **All 20,937 null returns** are among those stub finishes. `afon_hooks_v7` replaced `h.finish` on the shared HLE
  object, so every later stub finish passed through its recording wrapper.
- **The windows** are clean: closed, stamped, and every real getter call and substitution in them has a return.

**Owner decision (2026-11-24): "Record, don't fail".** Getter calls during the edges outside a refresh window are
kept under a declared category `frame` and listed, including the AF target/display keys. They do not fail the run.
Still failing: an unclosed or unstamped window, a null return on any recorded getter call or substitution (inside,
outside or orphan), an orphan (an uncategorised call), a refused return hook, an invalid sample, and instrumentation
errors.

## The change (v12 is built on v11)

1. **`afon_hooks_v9.mjs`** (instrumentation only; no answer changes). The getter hook no longer replaces the shared
   `h.finish`. It records its nine known-return answers through a local `fin()` with the same record fields, then calls
   `h.finish`. The passthrough path (a pending record and a one-shot return hook) and the display substitutions are
   unchanged. Setter answers and library stubs are no longer recorded as getter calls.
2. **`refresh_v5.mjs`.** `OUTSIDE` adds `frame`. Nothing else changes.
3. **`real_v9.mjs`.** It imports `afon_hooks_v9` and `refresh_v5`. A new exported `categoryFor(phase, asserting)` gives
   `assert` during an assertion read, `frame` during the edges, and the phase otherwise. v11 gave `null` during the edges.
4. **`exitcheck_v12.mjs`.** The parent check accepts `frame` as a declared category. Real mode requires the `real_v9`,
   `afon_hooks_v9` and `refresh_v5` loads, and forbids `afon_hooks_v7`, `real_v7` and `refresh_v4` (plus the earlier
   fakes and withdrawn v10 modules). The orphan, null and window rules are unchanged.
5. **`exec_v6.mjs`:** the recorder check is labelled `refresh_v5 rules`. Nothing else changes.
6. **Cascade:** `run_v12`, `launch_v12`, `make_freeze_v12`, `test_v12`. `plan_v2`, `gate_v3`, `relations_v4`, `fake_v5`
   and `session_v2` are unchanged.
7. **The controlled lab in `test_v12`** now uses one HLE object shared by every hook and stub, as OM-Emu does
   (`hle.mjs`, `stub(this, result)`). The v11 lab created a fresh object per entry, so it could not show the defect.

## Validation (`OBSERVED`, pure Node)

**Tests:** `test_v12.mjs j-final`, 60/60 PASS. The five new tests are:
1. **Shared finish.** On the shared-object lab, a library stub finishing after a getter entry is not recorded. A
   firmware getter keeps its return (526). A known-return answer (`RET_PLUS9`) is recorded once with its return and no
   return hook. **Discrimination:** the same scenario through the v11 adapter and hook records the stub finish as a
   getter call with a null return (`null-outside`). This is a built-in mutation check.
2. **Category.** `categoryFor` gives `frame` during the edges and `assert` during an assertion read. A `frame` row with
   a return passes, a `frame` row with a null return fails (`null-outside`), and an uncategorised row fails (`orphan`).
3. **Parent check.** `checkRefreshFile` accepts a `frame` row with a return. It fails a null return, an orphan and an
   undeclared category.
4. **Text identity.** `afon_hooks_v9` equals the T12 `afon_hooks_v7` once the header note, the local `fin` block and
   the v7 wrapper are removed and `fin(r, ` is mapped back to `h.finish(r, ` (nine sites). `refresh_v5` equals the T12
   `refresh_v4` once the header note and the `frame` entry are removed.
5. **Loads.** A real-mode inventory that loads `afon_hooks_v7`, `real_v7` or `refresh_v4` is rejected. One that lacks
   the `real_v9`, `afon_hooks_v9` or `refresh_v5` load is rejected.

**Byte-identity test.** It now covers `state_v1`, `predicates_v3`, `table_v2` and `check_table_v3` against T12. The two
changed modules are covered by test 4.

**Development run:** `j-try1`, also 60/60, is kept in `work/test-scratch/`. One inherited test name still says "source
check of real_v7". Its body reads `real_v9.mjs`.

**Freeze:** `28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb` (517 files).

**Fake runs:** all six plans pass through `launch_v12` with `ok:true` and `valid:false`. The real proof given the fake
identity is refused (`identity mode fake != real`).

**Limits (`INFERRED`).**
- **The fakes cannot exercise the change.** `fake_v5` is unchanged and still installs the T12 `refresh_v4`, with the
  category always null and getter calls only inside windows. Real mode forbids that load. The fake runs show only
  that the cascade is consistent. The change rests on the controlled lab and on T13h's analysis of the real record.
- **What is now accepted.** The 114 out-of-window display-key reads seen in run 3 are now accepted (owner decision).
  They stay visible in the refresh record under `frame`.

## Next

A Sol code review. If it is accepted, a fourth six-process run-only stage on `launch_v12` with tags `t13d4-*`.

**History.** The sections below are historical: v11 (accepted, run 3), then v10 (withdrawn), v9, v8, v7 and v6.


# T13d result (Opus): display stage, v11 (owner decision "Behave like stock"; v10 withdrawn)

## Why v11

Sol's v10 review (`run-20261121-170144-review`) showed the v10 premise was wrong.

- **The stock record writer carries the size cells.** The stock half-press record writer copies `0x1dd1[0..1]` into
  the record for every zone. The T13b stock K1e records show this (`OBSERVED-EMU`, `t13b-identity/log.jsonl`): All
  is `[14,2,2,0,27,0,39,0,0,0]` from start-up, and the half-press on a Small zone (`k1e-ke-s1-down`) gives
  `[36,1,3,0,3,0,3,0,0,0]`.
- **Only the reconcile gives 1×1.** Only the reconcile's converter gives the fixed zones 1×1 (T5; T13g).
- **The accepted v7 hook is the stock behaviour.** With the AF-ON profile's cells, it gives the writer record
  (`WRITER_A`, 3×3) when AF-ON takes over, and the reconcile record (`SMALL`, 1×1) while AF-ON stays the owner.
- **The defect was the expectation.** Run 2's stop at `seed-a-e9` was a wrong expectation: `WRITER_A` on every
  owner-2 edge.
- **The owner was told** the earlier description of stock was wrong, and chose **"Behave like stock"**
  (`tasks/T13f-seed-a-e9-target-diagnosis/decision-size-2.md`).

## The change (v11 is built on v9; v10 is withdrawn, see `work/superseded-6/`)

1. **`relations_v4.mjs`.** An owner-2 display edge expects the stock **writer** record when the owner enters 2
   (`isTakeover`: edges 2, 5 and 8 of the T9d `OWNERS` sequence). It expects the stock **reconcile** record while the
   owner stays 2 (edges 9 and 10).
   - **seed-a:** `WRITER_A` on takeover, the T9d `SMALL` on held.
   - **seed-b and k2:** their two records agree (`SINGLE`, `ALL`).
   - **The relation's source string** names which record is expected.
2. **`fake_v5.mjs`.** It adds a toy reconcile: a half-press while AF-ON is held gives a fixed-size seed zone 1×1 in
   the record. The toy drawn frame keeps the pre-reconcile record until the owner changes, as the real frame did in
   run 2 (T13f finding 14).
3. **`exitcheck_v11.mjs`** (correction 1 of `run-20261121-170144-review`). Real mode forbids loading any fake adapter
   (`fake_v3`, `fake_v4`, `fake_v5`) and the withdrawn `afon_hooks_v8` and `real_v8`. Real mode also requires the
   `afon_hooks_v7` load.
4. **Unchanged:** the hook (`afon_hooks_v7`, byte-identical to T12), `real_v7`, `gate_v3`, `plan_v2` and the
   recorder.
5. **Cascade:** `exec_v5`, `run_v11`, `launch_v11`, `make_freeze_v11` and `test_v11`.

**Core risk (correction 2 of `run-20261121-170144-review`).** The concrete core regression Sol identified came from
v10's hook change, and it is gone. The candidate AF-ON press targets are judged against the named K1e S1 half-target
reference (`k1e-s1-down-halfTarget`), and T13b's retained candidate Small profiles carry 3,3 cells with 3×3 records.
v11 runs the hook that produced those passing T13b records, so the core relations are unchanged and not relaxed.

## Validation (`OBSERVED`, pure Node)

**Tests:** `test_v11.mjs i-final`, 55/55 PASS. Two are new:
1. **Takeover and held expectations.** For seed-a, edges 2, 5 and 8 expect `[17,2,3,0,3,0,3,0,0,0]`, and edges 9 and
   10 expect `[17,2,3,0,1,0,1,0,0,0]`. seed-b agrees on both. An e9 state carrying the writer record fails, and the
   relation names the held reconcile record.
2. **Forbidden loads.** A real-mode inventory that loads `fake_v5`, `fake_v4` or `fake_v3` is rejected, and a
   `real_v7` load is not.

**Freeze:** `80e9f493e3631dc4500387f3bc532bd3bd4b97a0fb4f7e069f439cdd0a812a49` (508 files).

**Fake runs:** all six plans pass through `launch_v11` with `ok:true` and `valid:false`. The real proof given the fake
identity is refused.

**Development runs:** `i-try1` had 14 failures, all cascading from the toy frame following bytes 4 and 6. It was
deleted before `i-try2`, which passed 55/55. This is noted in `superseded-6/NOTE.txt`.

## Next

A Sol code review. If it is accepted, a third six-process run-only stage on `launch_v11` with tags `t13d3-*`. Run 2
already passed the core sessions and seed-a e0 to e8 with this hook.

**History.** The sections below are historical: v10 (withdrawn), then v9, v8, v7 and v6.

# T13d result (Opus): display stage, v10 (the AF-ON size rule after T13f, T13g and the owner decisions)

## Why v10

Run 2 (`work/superseded-5/`) stopped at `seed-a-e9`. At that edge (`s1 down` while AF-ON is held), target bytes 4
and 6 went from 3 to 1.

- **T13f** found that the relation literal `WRITER_A` is the v7 hook's writer product, not the T9d record. T9d observed
  `SMALL` `[17,2,3,0,1,0,1,0,0,0]`.
- **T13g** traced the 1 to the stock converter, which gives the Small zone a fixed 1×1. That arm calls no getter.
- **The stock rule** (T5 `target-bytes.md`, converter table at `0x60a7da08`): zones 0 All, 1 Single, 2 Small,
  3 Cross, 5 Mid and 10 Large are always 1×1. The custom zones 6–9 take `0x1dd1[2k]` and `0x1dd1[2k+1]`.
- **The v7 writer was not stock.** While the stock writer ran for AF-ON, the v7 hook answered `0x1dd1[0..1]` from the
  profile's cells (3,3) even for the Small zone.
- **Owner decisions (2026-11-21).** The first was "profile size must hold". After the corrected question it became
  **"Match stock sizes"**: fixed-size zones keep the stock 1×1, and custom zones use the profile's sizes.

## The change

1. **`afon_hooks_v8.mjs`.** It is v7 plus one labelled change. In the writer window, `0x1dd1[0]` and `0x1dd1[1]`
   answer 1 when the profile zone is a fixed-size zone. The profile zone uses the same rule as the `RET_ZONE` answer:
   the bank's mirror zone, or the profile zone if that is unset. Custom zones and every other path are unchanged.
   - **Not done: overriding the converter at `BACK_CONV`.** That is the T13g proposal for keeping 3,3, and it is no
     longer wanted. It would also have needed a writing hook on overlay bytes, which the patch audit refuses (Sol's
     note on T13g).
   - **Display.** The display-size hook `0x6041a1fb` is unchanged; the drawn frame does not follow these bytes (T13f).
2. **`relations_v3.mjs`.** The seed-a owner-2 display target is the T9d `SMALL` record. `WRITER_A` stays exported
   only for the record, and its label no longer calls it a T9d record.
3. **`fake_v4.mjs`.** The toy owner-2 display record follows the same fixed-size rule.
4. **Cascade:** `exec_v4`, `real_v8`, `run_v10`, `exitcheck_v10` (which now also requires the `afon_hooks_v8` load in
   real mode), `launch_v10`, `make_freeze_v10`, `test_v10`.

## Validation (`OBSERVED`, pure Node)

**Tests:** `test_v10.mjs h-final`, 56/56 PASS. Three are new:
1. `afon_hooks_v8` is v7 plus only lines matching the labelled change.
2. The actual `installCombined` writer, driven in the controlled lab against a stand-in stock writer that reads
   `0x1dd1[0..1]` at its own sites:
   - Small gives `[17,2,3,0,1,0,1,0,0,0]`, in the consumer and in the produced record, and the half buffer is
     restored;
   - zones 0, 1, 3, 5 and 10 give 1×1;
   - zones 6–9 keep the profile cells (3,3);
   - an unset bank zone falls back to the profile zone, for both a fixed and a custom zone.
3. `displayWant('seed-a', i)` for the owner-2 edges 2, 5, 8, 9 and 10 is the T9d `SMALL` record.

**Mutation check:** test 2 run against `afon_hooks_v7` fails with `[17,2,3,0,3,0,3,0,0,0]`, the old behaviour. It
was run outside the frozen harness, and the copy was removed.

**Freeze:** `88d1b7648469b997b8e298be02d5042a5bdcf9838a1c3c11adc460d2d96a1813` (500 files).

**Fake runs:** all six plans pass through `launch_v10` with `ok:true` and `valid:false`. The real proof given the fake
identity is refused.

**Risk for the core sessions.** `candidate` and `zcand` use the hook. Their AF-ON targets are judged against `K2` and
`zk1e` references, and they passed under v7. Under v8 they change only if a fixed-size zone there had profile size
cells other than 1. The identity run will show it, and the relations judge it against the stock references.

## Next

A Sol code review. If it is accepted, a third six-process run-only stage on `launch_v10` with tags `t13d3-*`.

**History.** The sections below are historical: v9, v8, v7 and v6. Their file names and digests are superseded.

# T13d result (Opus): display stage, v9 (corrections after run-20261121-085859-review)

## v9 corrections

1. **Prediction gap (correction 1).** `real_v7` no longer treats the `next_boundary()` prediction as a bound on the
   actual shot time:
   - **Actual times kept.** Every shot keeps its actual return time.
   - **Late returns logged.** A shot that returns at a time other than the predicted one is written to the session
     log (`settle-late-return`, with predicted, actual and `overNs`) and to the refresh record (`lateReturns`).
   - **Late shots kept.** A shot whose actual time is past `t0 + bound` is kept, including its refresh sample, and the
     loop stops there. The strict deadline relation is unchanged and judges the actual times, so such a shot fails
     the edge visibly. Nothing is discarded.
   - **Invariant evidence for the pinned build (`OBSERVED-EMU`).** In the retained run, all 22 settle shots in
     `superseded-3/out/t13d-identity/log.jsonl` returned on the frame grid. Their successive gaps were exactly
     3, 4 and 5 × 16.68282 ms, and so was the first gap after `t0`. The prediction therefore matched there, and v9
     would flag any departure.
2. **Regenerated evidence (correction 2).**
   - **New test.** It drives the real settle loop with `frame('boundary')` returning later than predicted:
     - at +5 ms on every shot, each late return is logged and the actual times are kept;
     - with only the final predicted shot (550.05 ms) returning 60 ms late, that sample at 610.05 ms is kept, exactly
       one late return is logged, and the deadline relation fails on it.
   - **v8 test wording.** The v8 test is now described as reproducing the overshoot mechanism with the run's
     first-sample phase, not the retained timing sequence.
   - **Proximity assertion.** It is tightened to "within one 50 ms frame step of the bound" (optional item).
   - **Results:**
     - **Tests:** `test_v9.mjs g-final`: 53/53 PASS.
     - **Freeze:** `14414d46dc03b477bfdbeb4513375cff98f08f46be9d48372f5624a14106df5b` (490 files).
     - **Fake runs:** all six plans pass through `launch_v9` with `ok:true` and `valid:false`. The real proof given
       the fake identity is refused.
   - **New versions:** `real_v7`, `run_v9`, `exitcheck_v9`, `launch_v9`, `make_freeze_v9` and `test_v9`. v8 as
     reviewed is in `work/superseded-4/`.

**History.** The sections below are historical: v8, then v7, then v6. Their file names and freeze digests are
superseded by the ones above.

# T13d result (Opus): display stage, v8 (correction after the run-only stage stopped on the deadline)

## The run (Grok `run-20261121-083634`, preserved in `work/superseded-3/`)

The identity process (`launch_v7`, freeze `8ddd4587…11ac`) exited 1.

What passed before it stopped (`OBSERVED-EMU`, from `superseded-3/out/t13d-identity/log.jsonl`):
- **Core sessions:** every operation of k1e (30), k2 (36), candidate (51), zk1e (81) and zcand (128), with no
  failing relation. This repeats the T13b result.
- **`disp-seed-a`:** 19 operations, including the nine native setup operations, the plants, links and seed, the
  install of the recorder and hook, `prepare`, and the first edge `seed-a-e0`. That edge's owner, target and frame
  relations against the T9d references passed, and its 10 samples ended at 583.90 ms.

Where it stopped: `seed-a-e1`, on the deadline relation. Of its 12 samples, the last was at 617.26 ms against the
599.61 ms bound.

## Cause and correction (`real_v6`)

- **Cause.** Each settle shot is `frame('boundary')`, which advances to the next frame boundary after the 25 ms idle,
  so the samples land about every 50 ms. The v5 loop checked only `lab_time + 25 ms ≤ bound` before idling, so the
  final shot could land past the bound. `e0` passed only because its boundary phase happened to fall inside.
- **Correction.** After the idle, the loop predicts the shot time from `PlaySession.next_boundary()` and takes no
  shot that would land past `t0 + bound`. Nothing else changed.
- **Effect.** The last sample now falls within one frame step below the bound. A redraw that completes in the final
  50 ms before the bound is not observed, which is the strict reading of the deadline Sol required in code review
  `run-20261120-221318-review` correction 4.

## Validation (`OBSERVED`, pure Node)

- **Tests:** `test_v8.mjs f-final`: 52/52 PASS. The new test drives the real `driveSession` settle loop with a clock
  that `frame('boundary')` advances to a 50 ms boundary grid:
  - at four grid phases, every sample lies within the bound and the loop stops within one frame step of it;
  - with v5 and the run's own phase (first sample 50.05 ms after `t0`), the loop overshoots the bound. That
    reproduces the failure.
- **Freeze:** `0d6b745b9ebc073f1e8a784ce946ab1f35905aa1dc77ec493accfe9c28ea3943` (484 files).
- **Fake runs:** all six plans pass through `launch_v8` with `ok:true` and `valid:false`. The real proof given the fake
  identity is refused.
- **New versions:** `real_v6`, `run_v8`, `exitcheck_v8`, `launch_v8`, `make_freeze_v8` and `test_v8`.

## Next

Sol review of the failed run and this correction. If both are accepted, a new six-process run-only stage uses
`launch_v8` with new tags. That is the single correction round for this run.

The v7 implementation text follows for reference.

# T13d result (Opus): display stage of the harness, v7 (corrections after run-20261121-081725-review)

## v7 corrections

Sol's code review (ACCEPT-CODE-WITH-CHANGES) required three changes:

1. **Registration arguments (correction 1).** `real_v5` forwards every registration argument through the display hook
   and observer wrappers. `MenuLab.observe` registers through `this.hook(address, fn, name, pass)`, so the v4 wrapper
   also dropped the `pass` flag of observers registered after install. The diagnostic totals are now restored in a
   `finally` block (optional item).
2. **Controlled lab (correction 2).** A new test runs the accepted `afon_hooks_v7.installCombined` and
   `refresh_v4.installRefresh`, unchanged, in a controlled lab: byte memory, a hook registry using OM-Emu's real
   `MenuLab.prototype.observe`, and HLE-style getter entries. It verifies:
   - `pass` flags survive the wrappers;
   - a sentinel passthrough gets the firmware answer;
   - a sentinel entry gets the substituted mirror answer while the flag is set;
   - the hook's `refresh()` link reads are neither recorded nor return-hooked;
   - a firmware entry is recorded and completed by its return;
   - a firmware getter nested in an assertion read is recorded with category `assert`;
   - a refresh window opens, takes one passive sample at entry, records a firmware getter with its return, closes on
     its return hook, and leaves no recorder problem.

   **Mutation check:** the same test against `real_v4` fails on "observer pass flag lost through the wrapper"
   (run outside the frozen harness and not retained in `work/harness`).
3. **Regenerated records (correction 3).** New versions `real_v5`, `run_v7`, `exitcheck_v7`, `launch_v7`,
   `make_freeze_v7` and `test_v7`. v6 as reviewed is preserved in `work/superseded-2/`. Results:
   - **Tests:** 51/51 PASS, and the tested-source fingerprints equal the submitted files.
   - **Freeze:** `8ddd458701677393a716914ed2578015af619f34394572b21592d5a7739c11ac` (478 files).
   - **Fake runs:** all six plans pass through `launch_v7` with `ok:true` and `valid:false`. The real proof given
     the fake identity is refused.

Not adopted (optional): persisting `invalidSamples` and `harnessGetters` in the refresh JSONL. The unchanged executor
writes only the accepted record kinds; both remain in the in-memory record, and an invalid sample fails the recorder
check.

The v6 text below describes the design; its file names are now `real_v5`, `launch_v7` and `test_v7`.

## v6 result (as reviewed)

# T13d result (Opus): display stage of the harness, implementation for code review

1. **Task and basis:**
   - **Task:** T13d-display-proof. It follows T13 (CLOSED-PARTIAL; the display session trapped at the HLE.call sentinel), T13b (core proof ACCEPTED) and T13c (passive-sample audit ACCEPTED WITH CORRECTIONS, `tasks/T13c-display-sample-audit/decision.md`).
   - **Basis:** the T13 v4 harness. Sol rejected v4 for two reasons, its `frame('now')` sample and its getter suppression; both are replaced here. Everything else in T13 v4 is kept: the display preparation order (Sol: DONE), the T9d waits, the explicit install operation, and the refused synthetic return hooks.
   - **Scope:** EMULATOR-ONLY.

2. **Changes (new files only):** `afon_hooks_v8.mjs`, `exec_v4.mjs`, `exec_v5.mjs`, `exitcheck_v10.mjs`, `exitcheck_v11.mjs`, `exitcheck_v6.mjs`, `exitcheck_v7.mjs`, `exitcheck_v8.mjs`, `exitcheck_v9.mjs`, `fake_v4.mjs`, `fake_v5.mjs`, `launch_v10.mjs`, `launch_v11.mjs`, `launch_v6.mjs`, `launch_v7.mjs`, `launch_v8.mjs`, `launch_v9.mjs`, `make_freeze_v10.mjs`, `make_freeze_v11.mjs`, `make_freeze_v6.mjs`, `make_freeze_v7.mjs`, `make_freeze_v8.mjs`, `make_freeze_v9.mjs`, `real_v4.mjs`, `real_v5.mjs`, `real_v6.mjs`, `real_v7.mjs`, `real_v8.mjs`, `relations_v3.mjs`, `relations_v4.mjs`, `run_v10.mjs`, `run_v11.mjs`, `run_v6.mjs`, `run_v7.mjs`, `run_v8.mjs`, `run_v9.mjs`, `test_v10.mjs`, `test_v11.mjs`, `test_v6.mjs`, `test_v7.mjs`, `test_v8.mjs`, `test_v9.mjs`. All other files are byte-identical to the T13 workspace (checked by this result's generator).
   1. **Passive display sample** (`real_v4.mjs`, `passiveSample`), as the T13c audit specifies:
      - **Compose on the device.** On `ctx.l.sim.m.devices.vsc`, call `tables()`, then `compose(v, c)` (board kind 1) or `compose2(v, c)` (kinds 2 and 3), with `c` the shown device's channel from `display.mjs` `DEVICE`.
      - **Read back** with the debugger reads `ctx.l.vsc.header()`, `errors()` and `output()`.
      - **Never execute.** It calls no `PlaySession.frame`, `DisplayLab.compose`, doorbell, `kernel.deliver`, `idle_slice`, `l.call` or `ctx.screen()`.
      - **Restore totals.** The error and note totals are restored after the sample (T13c finding 19), so a later `frame('boundary')` reports only its own errors. `v.noted` suppression persists, as the audit records.
      - **Validity (T13c carried condition).** A sample is valid only if compose returned 0 and recorded no new error other than `PAL_UNWRITTEN`. An invalid gate frame throws. An invalid in-window sample is recorded and fails the recorder check.
      - **Where it is used.** For in-window refresh samples, and for the gate frames of the plant, hold, seed, install and edge operations. The edge settle loop keeps T9d-style `frame('boundary')` shots outside any observer.
   2. **Getter separation at instrumentation entry** (T13c finding 27):
      - **Hook.** Before the accepted hook is installed, `ctx.l.hook` is wrapped. When the GETTER handler is entered with `MDR = 0xa2100007` (the HLE.call sentinel, a direct harness `l.call`), it runs with the hook options' `onGetter` switched off. The harness read still gets its answer through the hook's own `h.finish`/`passthrough`, but nothing is recorded and no return hook is installed. `afon_hooks_v7` reads `opts.onGetter` at each call, including inside its wrapped `finish`.
      - **Recorder.** The recorder's getter observer (stock K1) skips sentinel entries.
      - **Firmware entries.** All other entries, including those during advancing screen reads, are recorded. `assertRead` only sets the outside-window category, with no global suppression. Both kinds of entry are counted (`harnessGetters`).
      - **Scope of the sentinel.** It identifies direct getter calls only, not all harness-caused execution (T13c finding 28). For example, getters nested in the hook's writer `l.call` carry the writer's return address and stay recorded.
   3. **T8d and zone sessions:** constructed exactly as before (no wrappers, no deferred install). They passed on the emulator in T13 and in T13b.
   4. **Plans:** `plan_v2` unchanged: an identity of all nine sessions (the core sessions again as a regression, plus the four display sessions), `proof` for the core, and four display plans. Six processes, as originally designed.

3. **Results (`OBSERVED`, pure Node):**
   - **Tests:** `node26 work/harness/test_v6.mjs d-final`: 50/50 PASS, and the tested-source fingerprints equal the submitted files. The new T13d tests drive `real_v4.driveSession` with a session whose executing APIs throw: `s.frame`, `s.idle_slice`, `l.call`, `lab.compose`, `sim.cpu_store`, `ctx.screen`. They cover:
     - device-only composition on the right channel, with totals restored;
     - an in-window sample stamped at the window time;
     - an invalid status or error stopping a gate frame and failing the recorder, while `PAL_UNWRITTEN` alone stays valid;
     - sentinel getter entries answered but neither recorded nor return-hooked, and firmware entries recorded, including during an assertion read;
     - a stray sentinel return hook refused;
     - a source check that the sampler body contains no executing call.
   - **Freeze:** `make_freeze_v6` gave `80e9f493e3631dc4500387f3bc532bd3bd4b97a0fb4f7e069f439cdd0a812a49` (472 files).
   - **Fake runs through `launch_v6`:** all six plans pass with `ok:true` and `valid:false`:
     - identity 436 operations / 1862 relations, with four refresh records;
     - proof 324 reproduced;
     - displays 30 / 30 / 29 / 23.
   - **Refusal:** the real proof given the fake identity is refused.

4. **Limits (`INFERRED`):**
   - **No emulator run yet.** The display behaviour is unproven until the emulator runs it.
   - **Sampler semantics.** They rest on the T13c static audit. The tests use stand-ins for the device and the hook, so they show the harness's own logic, not OM-Emu's compose output.
   - **Note suppression.** `v.noted` suppression could hide a later note from a wrapper composite (notes do not fail the wrapper).
   - **Carried over:** the stricter deadline sampling, and the press reference (T14 conclusion (c)).

5. **Next:** Sol code review. If it is accepted, a Grok run-only brief with six processes (identity, proof, display-a, display-b, display-k2, display-k1) using `launch_v6.mjs` and `--freeze-sha 80e9f493e3631dc4500387f3bc532bd3bd4b97a0fb4f7e069f439cdd0a812a49`, stopping at the first failure.
