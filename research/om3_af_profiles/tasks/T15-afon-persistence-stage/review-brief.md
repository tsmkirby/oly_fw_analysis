# T15 review brief (Codex Sol, read-only): design review

Read `TASK.md`, `brief.md`, `work/result.md` and `work/design_v3.md` completely, plus the basis named in the brief.
Also read the accepted harness in `work/harness/` (v12: `afon_hooks_v9`, `real_v9`, `session_v2`, `plan_v2`,
`exec_v6`, `relations_v4`, `exitcheck_v12`), T10's `accept_t10h.mjs` (the source of the ported operations),
codec v2, and OM-Emu's `host/nvram.mjs` and `src/lab/nvramdoc.mjs`.

Check:
1. **Coverage.** The design covers every persistence item T10 deferred, and FEATURE-SPEC's persistence requirement.
   Name anything missing.
2. **The behaviour change.** It is sound:
   - store and load points;
   - no firmware call inside a callback;
   - arming by the `load` operation;
   - the bank mapping 0, 4 and 2;
   - fail-closed encode and readback;
   - named cells protected.
3. **The two-boot model.** `nvramFrom` with the `nvramdoc` fold is a faithful power cycle in OM-Emu, and the seed is
   bound into reproduction.
4. **The relations.** Each one has a non-circular, independent source, and none can pass on a wrong value. That
   includes the store comparison against K2 and the run-4 cross-check.
5. **The ported operations.** They match T10's accepted procedures (save, reset, C1, art, flip).
6. **The design questions in §8.** Give an answer or a recommendation for each.

Rules: read-only; do not run anything. Verdict: ACCEPT-DESIGN, ACCEPT-DESIGN-WITH-CHANGES (numbered), or
REJECT-DESIGN.

## Round 2: design v4

Your round-1 review is `audit/previous-review.md`. Read `work/design_v4.md` completely. For each of your eight required corrections, say DONE, NOT DONE or WRONG, with the design section. Then check that v4 introduces no new defect, in particular:
- the canonical mirror and the full-mirror relation;
- the callback-depth guard and the store, reload and writer order;
- the run-4 comparison through the input extension;
- the C1 witness;
- the fixed clock for persistence sessions only.

Verdict: ACCEPT-DESIGN, ACCEPT-DESIGN-WITH-CHANGES (numbered), or REJECT-DESIGN.

## Round 3: design v5

A new design round, opened after the different approach (T15a) and the owner's codec decision. Read `audit/t15-decision-design.md`, `audit/t15a-decision.md`, `audit/t15a-decision-owner.md`, your v4 review `audit/previous-review.md`, and `work/design_v5.md` completely.

For each of the five v4 corrections, say DONE, NOT DONE or WRONG. Then check:
1. **Codec v3** (§1). The bit budget, the version handling, the raw-field domains, and that the v2 behaviour is preserved.
2. **The extended field table and the full-mirror relation** (§2, §5.1). In particular: the two named exceptions at `p-a-save`, and the claim that every editor-changed offset T15a found is now encoded.
3. **The fixtures' provenance** (§3) and the independence of every anchor (§5.2), including B through the zone relations.
4. **The run-4 authentication chain** (§5.6).

Verdict: ACCEPT-DESIGN, ACCEPT-DESIGN-WITH-CHANGES (numbered), or REJECT-DESIGN.
## Round 4: code review of the v13 implementation

**Read first.**
- `audit/t15-decision-design-v5.md`, which gives the binding amendments;
- your design-v5 review `audit/previous-review.md`;
- `work/design_v5.md`;
- the top section of `work/result.md` (v13), which lists every new file and every implementation choice.

**Under review.**
- the new files in `work/harness/` (the list in `work/result.md` §1);
- the regenerated freeze, outputs, scratch and manifest.

The external freeze digest is `2f265a1cf6bfd05733a020a77802a4c3bbcba30061c6384cd567f8cc8d8dcf81`. The v12 files are unchanged copies of the accepted T13d harness.

**Check:**
1. **The amendments.** Each one is implemented as decided (DONE / NOT DONE / WRONG). In particular, assess the B
   editor exit (enter, up, down, ok) against amendment 2's wording.
2. **The hook.** The store and load blocks are the only change from v9. Unarmed sessions run exactly v9. The order,
   the guards and the closed failures hold.
3. **The session and the adapter.** For non-persistence sessions they behave exactly as v12. The seed fold, the clock,
   the teardown capture and the witness are correct, and the NVRAM documents are bound.
4. **The relations.** Each one has an independent source and fails on a wrong value. The fake-mode non-evaluation of
   the fixture relations is acceptable, given that fake runs are never valid.
5. **The run-4 regression.** The authentication (manifest pin, then entries) together with the freeze listing is an
   acceptable replacement for a separate launcher input extension. The comparison covers the observations, and its
   permitted differences are right.
6. **The tests.** The new tests exercise the real hook module in the controlled lab, and the negative cases are real.
7. **Readiness.** Is v13 ready for a seven-process run (`launch_v13`)?

Verdict: ACCEPT-CODE, ACCEPT-CODE-WITH-CHANGES (numbered), or REJECT-CODE.

## Round 5: v14, the correction round

Your v13 code review is `audit/previous-review.md`. Under review:
- the top section of `work/result.md` (v14);
- the v14 files (session_v4, gate_v5, real_v11, plan_v4, relations_t15_v2, exec_v8, fake_v7, run_v14, exitcheck_v14, launch_v14, make_freeze_v14, test_v14, fixtures/references_v2.json);
- the regenerated freeze, outputs, scratch and manifest.

The external freeze digest is `785cabb9c775a942ac66f337e25bcb2bbae1a262530af5f1d8d3b7ce3c823ef0`. v13's outputs are in `work/superseded-1/`.

For each of your five required corrections, say DONE, NOT DONE or WRONG. Then check that v14 introduces no new defect, including the `fake_v7` toy menu depth. Then say whether v14 is ready for the seven-process run (`launch_v14`).
Verdict: ACCEPT-CODE, ACCEPT-CODE-WITH-CHANGES (numbered), or REJECT-CODE.

## Round 6: v15, the fix for the run-1 store leak

**Read first.**
- `audit/t15-decision-run1.md`: run 1 stopped at the store comparison;
- `audit/t15b-decision.md`: the leaked working-copy keys, their writer, why the restores missed them, and your T15b
  corrections 2–3 as constraints on the fix;
- `audit/t15b-decision-owner.md`: the owner allows M offset 4, the bank generation;
- your v14 code review `audit/previous-review.md`;
- the top section of `work/result.md` (v15).

**Under review.**
- the v15 files: afon_hooks_v11, relations_t15_v3, plan_v5, gate_v6, real_v12, fake_v8, exec_v9, run_v15,
  exitcheck_v15, launch_v15, make_freeze_v15, test_v15;
- the regenerated freeze, outputs, scratch and manifest.

The external freeze digest is `f5952a7273b840963afc3e53d11b124be0a8045ce001374034df11ed4a630725`. v14's outputs are in
`work/superseded-2/`.

**Check:**
1. **The restore.** `restoreWork` restores exactly `0x8b54[1338]`, `[1646]` and `[1648]` on both aliases, to their
   values at the editor entry. It runs only at the editor exit (`leave`), not from the editor-copy returns. The
   snapshot is taken before any native setter body can write those cells while MODE is 1. It runs before the deferred
   profile store.
2. **The rest of the hook.** The restore and the snapshot are the only change from v10.
3. **Offset 4.** The store comparison implements the owner decision exactly, and nothing more.
4. **The risk to the accepted sessions.** The run-4 regression would detect any change the restore causes in the nine
   accepted sessions. Name anything it would not detect.
5. **The tests.** The new tests exercise the real v11 module, and the negative cases are real.
6. **Readiness.** Is v15 ready for a seven-process run (`launch_v15`)?

Verdict: ACCEPT-CODE, ACCEPT-CODE-WITH-CHANGES (numbered), or REJECT-CODE.

## Round 7: v16, the fix after run 2

**Read first.**
- `audit/t15-decision-run2.md`: run 2 stopped in `zcand`;
- `audit/t15c-decision.md`: the measured cells, your T15c corrections, the fix decided, and the validation the run
  must provide;
- your v15 code review `audit/previous-review.md`;
- the top section of `work/result.md` (v16).

**Under review.**
- the v16 files: afon_hooks_v12, relations_t15_v4, plan_v6, gate_v7, real_v13, fake_v9, exec_v10, run_v16,
  exitcheck_v16, launch_v16, make_freeze_v16, test_v16;
- the regenerated freeze, outputs, scratch and manifest.

The external freeze digest is `68fb5654951b88d0a931ee391f99a02acdb5adff5174701dd184548987faff25`. v15's outputs are in
`work/superseded-3/`.

**Check:**
1. **The seed.** At the editor entry, after the stock snapshot and before any native setter body can run while MODE
   is 1:
   - `0x8b54[1338]`, `[1646]` and `[1648]` take the mirror positions of banks 0, 2 and 4, and an unset position is
     skipped;
   - `[163]` and `[240]` take their values at the last AF-ON exit.

   Both aliases are written.
2. **The restore.** It runs only in `leave`. It records the carry, then restores all five cells to the pre-entry
   snapshot on both aliases.
3. **The rest of the hook.** The seed, the carry and the five-cell restore are the only changes from v11.
4. **The plan.** `p-b-save`'s store comparison with K2 is correct and complete. Is K2 a valid control for B's save?
   Name any stock difference B's sequence could legitimately make.
5. **The risk to the accepted sessions.** Does the seed reproduce the v14 cell values at every entry T15c measured?
   Name anything the run-4 regression would not detect.
6. **The tests.** The new tests exercise the real v12 module, and the negative cases are real.
7. **Readiness.** Is v16 ready for a seven-process run (`launch_v16`)?

Verdict: ACCEPT-CODE, ACCEPT-CODE-WITH-CHANGES (numbered), or REJECT-CODE.

## Round 8: v17, the correction round

Your v16 code review is `audit/previous-review.md`. Under review:
- the top section of `work/result.md` (v17);
- the v17 files: afon_hooks_v13, relations_t15_v5, plan_v7, gate_v8, real_v14, fake_v10, exec_v11, run_v17,
  exitcheck_v17, launch_v17, make_freeze_v17, test_v17;
- the regenerated freeze, outputs, scratch and manifest.

The external freeze digest is `91e252b2fdfefe557d4b7291e81ccda8777d777bf8587efb13bbda92883a616e`. v16's outputs are in
`work/superseded-4/`.

For each of your two required corrections, say DONE, NOT DONE or WRONG. In particular, check that the window between
a raw MODE clear and the next entry keeps the accepted sessions' cell values, and that no other path can replace a
pending snapshot or leave seeded values in a saved store. Then check that v17 introduces no new defect, and say
whether v17 is ready for the seven-process run (`launch_v17`).

Verdict: ACCEPT-CODE, ACCEPT-CODE-WITH-CHANGES (numbered), or REJECT-CODE.

## Round 9: test-only re-check (owner exception)

Your v17 re-review is `audit/previous-review.md`. The owner allowed one test-only round
(`audit/t15-decision-owner-testround.md`). Under review:
- the top section of `work/result.md`;
- `work/harness/test_v18.mjs`, which is `test_v17` plus one test (diff them);
- the regenerated freeze, outputs, scratch and manifest.

The production modules are v17's and must be byte-identical to the ones you reviewed. The external freeze digest is
`54266d1aebcbfb1539b6a5ca660f436ede0687ab73e3a39e64480a5ad0b476e3`. v17's validation records are in
`work/superseded-5/`.

Say DONE, NOT DONE or WRONG for your required correction 1. Confirm that no production module changed. Then say
whether v17 with `test_v18` is ready for the seven-process run (`launch_v17`).

Verdict: ACCEPT-CODE, ACCEPT-CODE-WITH-CHANGES (numbered), or REJECT-CODE.

## Round 10: v18, the C1 witness after run 3

**Read first.**
- `audit/t15-decision-run3.md`: run 3 stopped at `pao-c1-recall-ok`;
- `audit/t15d-decision.md`: stock C1 saves and restores `0x8b54[163]`, but not the live key, and the change decided;
- your previous review `audit/previous-review.md`;
- the top section of `work/result.md` (v18).

**Under review.**
- the v18 files: plan_v8, gate_v9, relations_t15_v6, real_v15, fake_v11, exec_v12, run_v18, exitcheck_v18,
  launch_v18, make_freeze_v18, test_v19. The hook is unchanged (`afon_hooks_v13`).
- the regenerated freeze, outputs, scratch and manifest.

The external freeze digest is `9422171b76d36e2324775211bf0bba1e383724b19228d5cce47118ec8acff0af`. Earlier records are in
`work/superseded-6/`.

**Check:**
1. **The witness.** It is the cell T15d showed stock C1 saves and restores. The writes, the capture and the three slot
   checks use it consistently. Nothing about the C1 relation is weaker than before.
2. **The capture.** The new capture changes nothing in the accepted sessions' recorded states, the run-4 comparison,
   or any operation outside the persistence sessions. Can the extra getter call perturb a persistence session?
3. **The fake.** It models C1 consistently and cannot make a real failure pass.
4. **The tests.** They exercise the real modules, and the negative cases are real.
5. **Readiness.** Is v18 ready for the seven-process run (`launch_v18`)?

Verdict: ACCEPT-CODE, ACCEPT-CODE-WITH-CHANGES (numbered), or REJECT-CODE.

## Round 11: v19, the correction round

Your v18 review is `audit/previous-review.md`. Under review:
- the top section of `work/result.md` (v19);
- the v19 files: real_v16, expect_v3, exec_v13, run_v19, exitcheck_v19, launch_v19, make_freeze_v19, test_v20;
- the regenerated freeze, outputs, scratch and manifest.

The hook (`afon_hooks_v13`) and the plan (`plan_v8`) are unchanged. The external freeze digest is
`9d7de0f61dac1494389f3351b1b7549b74be7c157d389f824dc080ed9bb709b6`. v18's records are in `work/superseded-7/`.

For each of your two required corrections, say DONE, NOT DONE or WRONG. Then:
- check that v19 introduces no new defect;
- check that `readGetterWord` is the same call as the hook's `readGetter` apart from the mask;
- say whether v19 is ready for the seven-process run (`launch_v19`).

Verdict: ACCEPT-CODE, ACCEPT-CODE-WITH-CHANGES (numbered), or REJECT-CODE.

## Round 12: v20, the reset entry after run 4

**Read first.**
- `audit/t15-decision-run4.md`: run 4 stopped at `pao-rs-row`; the cause is the missing entry into the
  `Reset/Initialize Settings` page;
- T8c's accepted reset path: `ref/tasks/T8c-afon-bank-and-init-reconcile/run-20261119-163743/work/scripts/observe_q2b.mjs`
  lines 190–230, and `decision.md`;
- your previous review `audit/previous-review.md`;
- the top section of `work/result.md` (v20).

**Under review.**
- the v20 files: plan_v9, gate_v10, real_v17, fake_v12, exec_v14, run_v20, exitcheck_v20, launch_v20,
  make_freeze_v20, test_v21;
- the regenerated freeze, outputs, scratch and manifest.

The hook, the relations and `expect_v3` are unchanged. The external freeze digest is
`e969f4f190293c1555efc3ba263ba1621f1bbf66e4e88b099e2bbd6b5c1e226a`. Earlier records are in `work/superseded-8/`.

**Check:**
1. **The cause.** The run-4 cause follows from the run record, the plan and T8c's path.
2. **The new step.** It enters the page the way T8c did, and its pattern selects the right row.
3. **The fake.** Its nested page is consistent, and it cannot hide a real menu-path defect it is meant to model.
4. **The tests.** They are real, including the without-entry negative.
5. **Readiness.** Is v20 ready for the seven-process run (`launch_v20`)?

Verdict: ACCEPT-CODE, ACCEPT-CODE-WITH-CHANGES (numbered), or REJECT-CODE.

## Round 13: v21, the owner's factory-reset decision

**Read first.**
- **The owner decision:** `audit/t15f-decision-owner.md`. The reset keeps the AF-ON profile.
- **The evidence:** `audit/t15f-decision.md` and `audit/t15e-decision.md`. The stock reset takes effect, restoring
  `0x8b54[163]` and AF Mode, and it leaves `0x5b82`.
- **Run 5:** `audit/t15-decision-run5.md`.
- **Your previous review:** `audit/previous-review.md`.
- **The new result:** the top section of `work/result.md` (v21).

**Under review.**
- **The v21 files:**
  - plan_v10, relations_t15_v7, gate_v11 and real_v18;
  - fake_v13, exec_v15 and run_v21;
  - exitcheck_v21, launch_v21, make_freeze_v21 and test_v22.
- **The regenerated records:** the freeze, outputs, scratch and manifest.

The hook and `expect_v3` are unchanged. The external freeze digest is
`8703dc1351ca7024ae46ef2d26fa350b62cff15746eead79d1ddc8207f66bafd`. Earlier records are in `work/superseded-9/`.

**Check:**
1. **The decision is implemented, and no more than that.**
   - `resetKept` and the `pao-rs-back`, `pao-rs-af-down` and `p-a-reopen` checks follow from the owner decision and
     T15f.
   - No other relation is weakened.
2. **`resetKept` is not vacuous.**
   - The fresh reference and the pre-reset reference are recorded states, not values the code under test writes.
   - The non-vacuity condition holds on the planned path.
3. **The fake.** The toy reset is consistent with T15e and T15f. Its faults show that the relation detects a zeroing
   reset and a no-op reset.
4. **The tests are real.**
5. **Readiness.** Is v21 ready for the seven-process run (`launch_v21`)?

Verdict: ACCEPT-CODE, ACCEPT-CODE-WITH-CHANGES (numbered), or REJECT-CODE.

## Round 14: v22, the corrections to v21

**Read first.**
- Your previous review `audit/previous-review.md` (`run-20261128-161100-review`).
- `audit/t15-decision-code-v21.md`.
- The top section of `work/result.md` (v22).

**Under review.**
- **The v22 files:**
  - plan_v11, relations_t15_v8, gate_v12 and real_v19;
  - fake_v14, exec_v16 and run_v22;
  - exitcheck_v22, launch_v22, make_freeze_v22 and test_v23.
- **The regenerated records:** the freeze, outputs, scratch and manifest.
- **The run-6 brief:** `ref/tasks/T15-afon-persistence-stage/brief.md`. The workspace copy `brief.md` is still the run-5 brief; it is refreshed when Grok is launched.

The external freeze digest is `3956eec4932dd7bbe30fd7f30c81c613003adc2632ca435ff9a792476f179659`. v21's records are in `work/superseded-10/`.

**Check:**
1. **Correction 1.**
   - The witness before `Yes` is taken from `pao-rs-row`.
   - The snapshots are required to be complete.
   - `resetEarly` is a real negative case.
2. **Correction 2.** The brief authorizes exactly the seven `launch_v22` processes, with tags `t15r6-*` and this
   freeze, and it reports the new reset and reopen checks.
3. **Nothing else changed** beyond those, and the cascade.
4. **Readiness.** Is v22 ready for run 6?

Verdict: ACCEPT-CODE, ACCEPT-CODE-WITH-CHANGES (numbered), or REJECT-CODE.

## Round 15: v23, the deterministic menu save path after run 6

**Read first.**
- `audit/t15-decision-run6.md` and `audit/t15g-decision.md` (why, and the adopted path).
- Your previous review `audit/previous-review.md` (`run-20261128-162229-review`, v22 ACCEPT-CODE).
- The top section of `work/result.md` (v23).

**Under review.**
- **The v23 files:**
  - navtitle_v1 (new), plan_v12, gate_v13 and real_v20;
  - fake_v15, exec_v17 and run_v23;
  - exitcheck_v23, launch_v23, make_freeze_v23 and test_v24.
- **The regenerated records:** the freeze, outputs, scratch and manifest.
- **The run-7 brief:** `ref/tasks/T15-afon-persistence-stage/brief.md`. The workspace copy `brief.md` is still the run-6 brief; it is refreshed when Grok is launched.

The external freeze digest is `8b5b3e8b131ecffd7fdd07b36ffcc17da202dcbe8caa7ddd51e8c7f8cce8d6e0`. v22's records and the run-6 report are in `work/superseded-11/`.

**Check:**
1. **The seek.**
   - `seekTitle` checks the title before each press and after the last.
   - It throws when the title is not reached.
   - It keeps the old pair timing and delivers only through the gate.
   - The real delivery is refused outside a persistence session.
2. **The plan.**
   - Every save sequence replaces exactly its 20 Left pairs with one seek.
   - `cp1`–`cp4` and every other operation are unchanged.
   - The validator rejects a malformed seek.
3. **The fake and the parent checks.**
   - `seekMiss` is a real negative case.
   - The module sets and forbidden lists are complete for v23.
4. **The brief** (`ref/tasks/T15-afon-persistence-stage/brief.md`). It authorizes exactly the seven `launch_v23` processes, with tags `t15r7-*` and this freeze.
5. **Nothing else changed** beyond these and the cascade.
6. **Readiness.** Is v23 ready for run 7?

Verdict: ACCEPT-CODE, ACCEPT-CODE-WITH-CHANGES (numbered), or REJECT-CODE.

## Round 16: v24, the correction to v23

**Read first.**
- Your previous review `audit/previous-review.md` (`run-20261128-190605-review`).
- `audit/t15-decision-code-v23.md`.
- The top section of `work/result.md` (v24).

**Under review.**
- **The v24 files:**
  - plan_v13, gate_v14, real_v21 and fake_v16;
  - exec_v18 and run_v24;
  - exitcheck_v24, launch_v24, make_freeze_v24 and test_v25.
- **The regenerated records:** the freeze, outputs, scratch and manifest.
- **The run-7 brief:** `ref/tasks/T15-afon-persistence-stage/brief.md`. The workspace copy `brief.md` is still the
  run-6 brief; it is refreshed when Grok is launched.

The external freeze digest is `4171fbc5ddf7971bceeca582da3e75764765d07555dff8a84dd1c5d32ce7545c`. v23's records are in `work/superseded-12/`.

**Check:**
1. **The correction.**
   - A `seekTitle` is restricted to Left, with a nonempty title, an integer bound 0–40 and finite nonnegative waits,
     in the validator and in the gate before any capture or delivery.
   - The negative tests cover an OK seek and the invalid values.
2. **The brief.** It authorizes exactly the seven `launch_v24` processes, with tags `t15r7-*` and this freeze.
3. **Nothing else changed** beyond these and the cascade.
4. **Readiness.** Is v24 ready for run 7?

Verdict: ACCEPT-CODE, ACCEPT-CODE-WITH-CHANGES (numbered), or REJECT-CODE.

## Round 17: v25, the profile B editor exit after run 7

**Read first.**
- Your previous code review `audit/previous-review.md` (`run-20261128-191957-review`, round 16, ACCEPT-CODE for v24).
- `audit/t15-decision-run7.md` and the investigation it opened: `audit/t15h-decision.md` … `audit/t15n-decision.md`
  (T15n's decision states what v25 implements).
- The top section of `work/result.md` (v25).

**Under review.**
- **The v25 files:**
  - afon_hooks_v14 and plan_v14;
  - gate_v15, relations_t15_v9, real_v22 and fake_v17;
  - exec_v19 and run_v25;
  - exitcheck_v25, launch_v25, make_freeze_v25 and test_v26.
- **The regenerated records:** the freeze, outputs, scratch and manifest.
- **The run-8 brief:** `ref/tasks/T15-afon-persistence-stage/brief.md`. The workspace copy `brief.md` is still the
  run-7 brief; it is refreshed when Grok is launched.

The external freeze digest is `de178aa2c87df92d47644d3dbc0c3310b2ea71dff2dace7b63d3b94d24fb95b3`. v24's records and the run-7 report are in `work/superseded-13/`.

**Check:**
1. **The hook.** `0x5a11` is passed through by the getter (all three routing sites) and the setter in every MODE, and
   nothing else changes: `LAYOUT`, `FACTORY`, `initMirror`, `mirrorOf`/`profileOf` and every other key's routing.
   Say whether the untrialled setter part is sound, and whether any accepted session (in particular `zcand`, which the
   run-4 regression compares row for row) could observe the change.
2. **The plan.** Only `p-b-save` changes, by exactly the six ops. Their positions, values and `valueFrom` sources match
   T15n's findings and the stock selection. The restore before the save keeps the store comparison and the reopen
   unchanged from run 7's design. The literal step values are justified.
3. **The expectation.** `storedFixture` B stays `encode(fixture B)`. Is that still the right expectation, given T15i/T15j
   (stock nets 58 → 19 → 58) and T15n trials G/G0?
4. **The tests** test what they claim, on the real hook module where they say so.
5. **The brief.** It authorizes exactly the seven `launch_v25` processes, with tags `t15r8-*` and this freeze.
6. **Nothing else changed** beyond these and the cascade.
7. **Readiness.** Is v25 ready for run 8?

Verdict: ACCEPT-CODE, ACCEPT-CODE-WITH-CHANGES (numbered), or REJECT-CODE.

## Round 18: v26, the profile B live restore after run 8

**Read first.**
- Your previous code review `audit/previous-review.md` (`run-20261129-064941-review`, round 17, ACCEPT-CODE-WITH-CHANGES for v25) and
  `audit/t15-decision-code-v25.md`.
- `audit/t15-decision-run8.md`. It identifies the run-8 failure from the run's NVRAM documents. The run-8 records are
  in `work/superseded-14/`: the report is `result-run8.md`, and `out/t15r8-identity/` holds `log.jsonl` and
  `nvram-*.json`.
- The top section of `work/result.md` (v26).

**Under review.**
- **The v26 files:** plan_v15 and exec_v20; gate_v16, real_v23 and fake_v18; run_v26, exitcheck_v26, launch_v26,
  make_freeze_v26 and test_v27.
- **The regenerated records:** the freeze, outputs, scratch and manifest.
- **The run-9 brief:** `ref/tasks/T15-afon-persistence-stage/brief.md`. The workspace copy `brief.md` is still the
  run-8 brief; it is refreshed when Grok is launched.

The external freeze digest is `662990bf9ae90b6c45e6b8891397be8fa1e2d3f2cc27d8aa7f6e32417ed41757`.

**Check:**
1. **The diagnosis.** From the run-8 records (`nvram-p-k2-save.json`, `nvram-p-b-save.json`, `M` as base64), the
   seven offsets are the bank-0 live cells named in `decision-run8.md`, set by `pbs-custom-live-*`. Is anything else
   a more likely cause?
2. **The plan.** Only `p-b-save` changes, by exactly the ten ops, in the stated positions. Each restore takes its key's
   own cell from `pk2-presave`. Is K2's `pk2-presave` the right source, or should the session's own pre-sequence
   state be used? Do `pbs-live` and `pbs-restored` guard what they claim? Can the restore, done in MODE 0 after the
   editor exit, change the stored profile, the reopen (`p-b-open`), or anything `p-b-open` expects?
3. **The executor.** The session value source reads only recorded persistence state from an earlier session. Its
   failure modes throw.
4. **The validator** rejects bad session sources in every plan.
5. **The tests** test what they claim.
6. **The brief.** It authorizes exactly the seven `launch_v26` processes, with tags `t15r9-*` and this freeze.
7. **Nothing else changed** beyond these and the cascade. In particular `afon_hooks_v14` and `relations_t15_v9`
   are unchanged, and so are the comparison rule and `storedFixture` B.
8. **Readiness.** Is v26 ready for run 9?

Verdict: ACCEPT-CODE, ACCEPT-CODE-WITH-CHANGES (numbered), or REJECT-CODE.

## Round 19: v27, the child no longer reads its own outputs (after run 9)

**Read first.**
- Your previous code review `audit/previous-review.md` (`run-20261129-081004-review`, round 18, ACCEPT-CODE for v26) and
  `audit/t15-decision-code-v26.md`.
- `audit/t15-decision-run9.md`. The run-9 records are in `work/superseded-15/`: the report is `result-run9.md`, and
  `out/t15r9-identity/` holds `log.jsonl`, `complete.json` and `session-p-art-k1.jsonl`.
- The top section of `work/result.md` (v27).

**Under review.**
- **The v27 files:** session_v5, real_v24, exec_v21, run_v27, exitcheck_v27, launch_v27, make_freeze_v27 and test_v28.
- **The regenerated records:** the freeze, outputs, scratch and manifest. `n-dev11` is a development run of an earlier
  `test_v28` text; see the result.
- **The run-10 brief:** `ref/tasks/T15-afon-persistence-stage/brief.md`. The workspace copy `brief.md` is still the
  run-9 brief; it is refreshed when Grok is launched.

The external freeze digest is `2ff87e87fba8e5cb43309a2d64f339e1f634682da85942ba73c24e61d0a61b3c`.

**Check:**
1. **The diagnosis.** The run-9 stop is the art trace's read of the child's own PNG under the permission model, and
   `compareRun4` would have failed the same way. Is any other path in the child (exec, real, session, run, seal,
   inventory) reading the child's own outputs?
2. **`session_v5`.**
   - The frame hash is deterministic, and it is computed from the bytes the PNG is written from.
   - `lines()` equals the JSONL file's rows.
   - Nothing else in the session runner changes.
3. **`real_v24`.** The rows are handed over before the failure throw. Nothing else changes.
4. **`exec_v21`.**
   - `compareRun4` compares the same records as before, from memory, and absent data fails rather than skipping.
   - The art trace's real-mode guard is right.
   - No read under the output directory remains.
   - Is replacing the PNG-file hash by the frame hash an acceptable change to `p-art-art-compare`, given that both
     sides use it?
5. **The tests.** They test what they claim, in particular the sandboxed `compareRun4` test. The two existing
   comparator tests were adapted faithfully.
6. **The brief.** It authorizes exactly the seven `launch_v27` processes, with tags `t15r10-*` and this freeze.
7. **Nothing else changed** beyond these and the cascade. In particular the plan, the gate, the fake adapter, the
   hook, the relations and the launcher's read grants are unchanged.
8. **Readiness.** Is v27 ready for run 10?

Verdict: ACCEPT-CODE, ACCEPT-CODE-WITH-CHANGES (numbered), or REJECT-CODE.

## Round 20: v28, the art non-vacuity rule is a recorded BOUNDARY (after run 10 and an owner decision)

**Read first.**
- Your previous code review `audit/previous-review.md` (`run-20261129-093803-review`, round 19, ACCEPT-CODE for v27) and
  `audit/t15-decision-code-v27.md`.
- `audit/t15-decision-run10.md` and the owner decision `audit/t15-decision-owner-art.md`. The run-10 records are in
  `work/superseded-16/`: the report is `result-run10.md`, and `out/t15r10-identity/` holds `log.jsonl` and the art
  screenshots `p-art-k1-pak-art-*.png`.
- The top section of `work/result.md` (v28).

**Under review.**
- **The v28 files:** relations_t15_v10, exec_v22, run_v28, exitcheck_v28, launch_v28, make_freeze_v28 and test_v29.
- **The regenerated records:** the freeze, outputs, scratch and manifest.
- **The run-11 brief:** `ref/tasks/T15-afon-persistence-stage/brief.md`. The workspace copy `brief.md` is still the
  run-10 brief; it is refreshed when Grok is launched.

The external freeze digest is `35040149ebb0c8676830b8a03b5b8c6a0dbd59282797b3e5389169e146f1e93c`.

**Check:**
1. **The diagnosis.** Is the run-10 stop explained by the plan (`artOps` never reaching a type-3 cursor editor), not
   by candidate behaviour? The run-10 screenshots show where the navigation went.
2. **The owner decision is implemented exactly.**
   - Only the non-vacuity rule changes. It never fails, and its observation (`namedChanged`, `values`) is logged on
     `p-art-session-checks`.
   - Every other art relation stays: trace presence, equal length, and equal named cells and frame hash at each step.
3. **The new named-array requirement.** Is it correct, and does it close the vacuous `null`-equals-`null` case?
4. **The safety statement** in the result and the owner decision: the record and its CRC use only the unnamed cells,
   and the store guard covers the named cells. Is it accurate against `codec_v3` and `afon_hooks_v14`? Is the stated
   BOUNDARY complete?
5. **`exec_v22`.** It changes only the import and the `boundaries` row field.
6. **The tests** test what they claim.
7. **The brief.** It authorizes exactly the seven `launch_v28` processes, with tags `t15r11-*` and this freeze, and it
   asks for the boundary observation.
8. **Nothing else changed** beyond these and the cascade. The plan, the gate, the adapters, the hook and the
   launcher's read grants are unchanged.
9. **Readiness.** Is v28 ready for run 11?

Verdict: ACCEPT-CODE, ACCEPT-CODE-WITH-CHANGES (numbered), or REJECT-CODE.

## Round 21: run 11 (v28), the complete run

**Read first.**
- Your previous code review `audit/previous-review.md` (`run-20261129-112457-review`, round 20, ACCEPT-CODE for v28) and
  `audit/t15-decision-code-v28.md`.
- `audit/t15-decision-run11.md` and `audit/t15-decision-owner-art.md`.
- Grok's report `work/result.md` and its manifest `work/evidence-manifest.json`. The run outputs are under
  `work/out/t15r11-*/` and `work/out/t15r11-*.launch/`.

The external freeze digest is `35040149ebb0c8676830b8a03b5b8c6a0dbd59282797b3e5389169e146f1e93c`.

**Check:**
1. **The brief was followed.** Exactly the seven authorized commands ran, in order, each once, with this freeze. No
   other tag was started and nothing outside `work/out/`, `work/result.md` and `work/evidence-manifest.json` changed.
2. **Hashes.** The manifest matches the files. Each launcher's `exit.json` outputs match the session directories, the
   identity seal matches `identity.json`, and the reproductions bind `t15r11-identity`.
3. **The report is faithful.** Every claim matches the logs, `complete.json` and `exit.json`. In particular: the
   `run4-regression` row, the twelve session checks, the art boundary values, and the relation counts.
4. **Validity.** Did the parent checks (inventory, module policy, completion) pass for every process with nothing
   waived?
5. **What it establishes.** Is `decision-run11.md`'s summary supported, and are its limits complete?
6. **Readiness.** Can T15 close on this run?

Verdict: ACCEPT, ACCEPT-WITH-CHANGES (numbered), or REJECT.

## Round 22: the run-11 report correction (report only)

**Read first.** Your previous review `audit/previous-review.md` (`run-20261129-132122-review`, round 21,
ACCEPT-WITH-CORRECTIONS) and `brief.md` §4, the correction round.

Under review: `work/result.md` findings 28–35 and §12's commands, and `work/evidence-manifest.json`. The run-11
outputs under `work/out/t15r11-*` are unchanged from round 21.

**Check:**
1. **No process ran.** Only `work/result.md` and `work/evidence-manifest.json` changed. No harness, launcher, emulator
   or tag was started, and no helper file was created.
2. **Items 1–8 of §4 are covered**, each with the observed values and a citation (file, and row, key or line).
3. **The values are correct** against `identity.json`, the `session-*.jsonl` hooks and the `nvram-*.json` documents.
   This includes the computed `E`/`M` byte differences of A and B against K2, which must be labelled `INFERRED`.
4. **Nothing else changed** in the earlier findings, and the manifest hashes match the files.
5. **Readiness.** Can T15 close on run 11 with this report?

Verdict: ACCEPT, ACCEPT-WITH-CHANGES (numbered), or REJECT.
