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

2. **Changes (new files only):** `exitcheck_v6.mjs`, `exitcheck_v7.mjs`, `exitcheck_v8.mjs`, `exitcheck_v9.mjs`, `launch_v6.mjs`, `launch_v7.mjs`, `launch_v8.mjs`, `launch_v9.mjs`, `make_freeze_v6.mjs`, `make_freeze_v7.mjs`, `make_freeze_v8.mjs`, `make_freeze_v9.mjs`, `real_v4.mjs`, `real_v5.mjs`, `real_v6.mjs`, `real_v7.mjs`, `run_v6.mjs`, `run_v7.mjs`, `run_v8.mjs`, `run_v9.mjs`, `test_v6.mjs`, `test_v7.mjs`, `test_v8.mjs`, `test_v9.mjs`. All other files are byte-identical to the T13 workspace (checked by this result's generator).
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
   - **Freeze:** `make_freeze_v6` gave `14414d46dc03b477bfdbeb4513375cff98f08f46be9d48372f5624a14106df5b` (472 files).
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

5. **Next:** Sol code review. If it is accepted, a Grok run-only brief with six processes (identity, proof, display-a, display-b, display-k2, display-k1) using `launch_v6.mjs` and `--freeze-sha 14414d46dc03b477bfdbeb4513375cff98f08f46be9d48372f5624a14106df5b`, stopping at the first failure.
