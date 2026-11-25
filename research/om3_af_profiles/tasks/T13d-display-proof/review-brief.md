# T13d code review brief (Codex Sol, read-only)

Context in `audit/`: your T13 v4 code rejection (`t13-v4-code-reject.md`), the T13 run review (`t13-run-review.md`),
the T13c passive-sample audit (`t13c-result-v2.md`, your final review `t13c-review-final.md`, and the decision
`t13c-decision.md` with the conditions carried into this harness), and the T13b acceptance (`t13b-decision.md`).
The T13 workspace is readable at `C:\Dev\OM3-tasks\T13-afon-harness-opus\ws\work\harness\` for comparison.

Under review: `work/result.md`, the new files (`real_v4`, `run_v6`, `exitcheck_v6`, `launch_v6`, `make_freeze_v6`,
`test_v6`), the unchanged files they use (byte-identical to T13, as the manifest states), `work/freeze/freeze_v1.json`,
`work/out/`, `work/test-scratch/d-final/`, `work/evidence-manifest.json`. External freeze digest:
`fa0365f2a15bca7e3ded6bb7402a4a2d7be30fb01e6179a6a1465eb52a973102`. The OM-Emu sources are under `om-emu\emu\`.

Check:
1. Your two v4 rejection reasons (non-passive sample; incomplete getter separation) are resolved against the OM-Emu
   and accepted-hook sources: the sampler calls only device-model functions and debugger reads; the diagnostic
   restore is correct; the validity rule matches the T13c carried condition; the entry-time wrapper prevents both
   recording and return-hook installation for sentinel entries while keeping firmware entries, including during
   advancing reads; nothing in the in-window path executes.
2. T8d and zone sessions are unchanged in behaviour against T13b's accepted run; display preparation, waits and
   install order are as you accepted in v4.
3. Tests, freeze, manifest and fingerprints are consistent; the tests check what they claim.
4. Readiness for the six-process run-only stage.

Rules: read-only; `node26` only for commands that write nothing; do not run `test_v6.mjs`, `launch_v6.mjs`,
`make_freeze_v6.mjs` or OM-Emu. Verdict: ACCEPT-CODE, ACCEPT-CODE-WITH-CHANGES (numbered, minimal), or REJECT-CODE,
in the structure of `templates\review.md`.

## Correction round

Your previous review is `audit/previous-review.md` (ACCEPT-CODE-WITH-CHANGES). Under review: the "v7 corrections"
section at the top of `work/result.md`, the v7 files (`real_v5`, `run_v7`, `exitcheck_v7`, `launch_v7`,
`make_freeze_v7`, `test_v7`), and the regenerated freeze, outputs, scratch and manifest. External freeze digest:
`8ddd458701677393a716914ed2578015af619f34394572b21592d5a7739c11ac`. v6 is preserved in `work/superseded-2/`.
For each of your three required corrections report DONE / NOT DONE / WRONG, then the verdict.

## Round 3: the failed run and its correction

Grok's run-only stage `run-20261121-083634` stopped in the identity process at `seed-a-e1` on the deadline relation.
Its records are preserved unchanged in `work/superseded-3/` (`out/t13d-identity*`, `result-grok-run.md`,
`evidence-manifest-grok-run.json`). Your previous code review (ACCEPT-CODE) is `audit/previous-review.md`.
Under review: the run records, the top section of `work/result.md` (v8), the v8 files (`real_v6`, `run_v8`,
`exitcheck_v8`, `launch_v8`, `make_freeze_v8`, `test_v8`), and the regenerated freeze, outputs, scratch and manifest.
External freeze digest: `0d6b745b9ebc073f1e8a784ce946ab1f35905aa1dc77ec493accfe9c28ea3943`.

Check: (1) the run followed its brief and the records support the stated passes and the failure; (2) the cause is
as stated (boundary-advancing shots against a pre-idle guard) and nothing else in the records points elsewhere;
(3) the correction is minimal, correct, and keeps the strict deadline; the new test exercises it; (4) readiness for a
new six-process run. Verdict: ACCEPT-CODE, ACCEPT-CODE-WITH-CHANGES (numbered), or REJECT-CODE.

## Round 4: corrections to v8

Your previous review (`audit/previous-review.md`, ACCEPT-CODE-WITH-CHANGES) required two corrections. Under review:
the "v9 corrections" section at the top of `work/result.md`, the v9 files (`real_v7`, `run_v9`, `exitcheck_v9`,
`launch_v9`, `make_freeze_v9`, `test_v9`), and the regenerated freeze, outputs, scratch and manifest. External freeze
digest: `14414d46dc03b477bfdbeb4513375cff98f08f46be9d48372f5624a14106df5b`. v8 is in `work/superseded-4/`.
For each required correction report DONE / NOT DONE / WRONG, then the verdict (ACCEPT-CODE, ACCEPT-CODE-WITH-CHANGES,
REJECT-CODE).

## Round 5: v9 against the owner's deadline reading

Your previous review (`audit/previous-review.md`, `run-20261121-090751-review`) required a proven return-time bound
(correction 1). T13e (static audit, `audit/t13e-decision.md`) closed with conclusion (c): no bound was established.
The owner has now decided how the deadline is read (`audit/decision-owner-deadline.md`): it judges the actual
capture times; a late sample is kept and fails the edge. Correction 1 is superseded by that decision.

Review the unchanged v9 (freeze `14414d46dc03b477bfdbeb4513375cff98f08f46be9d48372f5624a14106df5b`) against that
reading:
1. Every retained sample is judged on its actual time, and none can be dropped or hidden.
2. A late sample cannot lead to a pass.
3. The records let a reader see any late return.

Correction 2 (the invariant wording): the result's "invariant evidence" paragraph is now historical; say whether the
adapter comment needs a change before the run, or can be noted in the run brief. Verdict: ACCEPT-CODE,
ACCEPT-CODE-WITH-CHANGES (numbered), or REJECT-CODE.

## Round 6: v10, the AF-ON size rule (T13f, T13g, owner decisions)

Read `audit/t13f-decision.md`, `audit/t13f-decision-size.md` and `audit/t13g-decision.md`. Under review: the top
section of `work/result.md` (v10), `afon_hooks_v8`, `relations_v3`, `fake_v4`, `exec_v4`, `real_v8`, `run_v10`,
`exitcheck_v10`, `launch_v10`, `make_freeze_v10`, `test_v10`, and the regenerated freeze, outputs, scratch and
manifest. The external freeze digest is `88d1b7648469b997b8e298be02d5042a5bdcf9838a1c3c11adc460d2d96a1813`. v9 and
run 2 are in `work/superseded-5/`.

Check:
1. **The rule.** The fixed-size zone set matches the stock converter table (T5 `target-bytes.md`; T14
   `listings/converter.txt`). The profile-zone rule equals the `RET_ZONE` answer.
2. **The hook change.** `afon_hooks_v8` changes nothing else. The change cannot alter custom zones, the editor
   (`MODE` 1) path, the display-size hook, or any session that does not use the hook.
3. **The relations.** `relations_v3` judges seed-a owner-2 edges against the T9d record, and `fake_v4` is consistent.
4. **The tests.** The new tests exercise the actual writer window, and the mutation evidence is honest.
5. **The core sessions.** Assess the risk for `candidate` and `zcand`.

Verdict: ACCEPT-CODE, ACCEPT-CODE-WITH-CHANGES (numbered), or REJECT-CODE.

## Round 7: v11 (v10 withdrawn)

Your v10 review is `audit/previous-review.md` (`run-20261121-170144-review`). The owner decision that followed it
is `audit/t13f-decision-size-2.md` ("Behave like stock"). Under review: the top section of `work/result.md` (v11),
`relations_v4`, `fake_v5`, `exec_v5`, `exitcheck_v11`, `run_v11`, `launch_v11`, `make_freeze_v11` and
`test_v11`, plus the regenerated freeze, outputs, scratch and manifest. The external freeze digest is `80e9f493e3631dc4500387f3bc532bd3bd4b97a0fb4f7e069f439cdd0a812a49`. v10
is in `work/superseded-6/`.

Check:
1. **Your two v10 corrections:** DONE / NOT DONE / WRONG.
2. **The hook.** v11 runs the unchanged `afon_hooks_v7` and `real_v7`, and real mode cannot load a v10 module or a
   fake.
3. **The relations.** The takeover/held rule matches the stock two-step behaviour (writer, then reconcile) and the T9d
   seed-a records. It cannot relax any core relation.
4. **The fake.** `fake_v5`'s toy reconcile and drawn-frame rule are consistent with the relations and with the run-2
   observations.

Verdict: ACCEPT-CODE, ACCEPT-CODE-WITH-CHANGES (numbered), or REJECT-CODE.

## Round 8: v12, the recorder (T13h, owner decision)

Read `audit/decision-run3.md`, `audit/t13h-decision.md` (with Sol's six corrections) and
`audit/t13h-decision-owner.md` ("Record, don't fail"). Your v11 review is `audit/previous-review.md`. Under review:
the top section of `work/result.md` (v12), and the files `afon_hooks_v9`, `refresh_v5`, `real_v9`, `exec_v6`,
`exitcheck_v12`, `run_v12`, `launch_v12`, `make_freeze_v12` and `test_v12`. Also review the regenerated freeze,
outputs, scratch and manifest. The external freeze digest is `28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb`. v11 and run 3 are in `work/superseded-7/`.

Check:
1. **The hook.** `afon_hooks_v9` changes instrumentation only: no answer, predicate or window differs from the
   T12 `afon_hooks_v7`. Every getter path that knows its answer records it once, and stub and setter finishes are no
   longer recorded.
2. **The rule.** `frame` applies only to getter calls outside a window during the edges. Every failure the owner
   decision keeps still fails, in the child (`refresh_v5`) and in the parent (`exitcheck_v12`).
3. **The tests.** The shared-object lab matches OM-Emu's HLE (`hle.mjs`). The discrimination against v11 is honest,
   and the text-identity test is sound.
4. **Readiness.** Is v12 ready for a fourth six-process run (`launch_v12`, tags `t13d4-*`)?

Verdict: ACCEPT-CODE, ACCEPT-CODE-WITH-CHANGES (numbered), or REJECT-CODE.

## Round 9: run 4 (results)

Grok's run-only stage `run-20261124-192825` ran the six processes on `launch_v12` (freeze
`28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb`), and all six report `ok`, `valid` and `real`.
Under review: `work/result.md` (Grok's run report), `work/evidence-manifest.json` and everything under
`work/out/t13d4-*`. The accepted code is described in `work/result-impl.md`, and your code review of it is
`audit/previous-review.md`.

Check:
1. **Brief compliance.** The run followed `brief.md`: six processes in order, once each, no extra process, no file
   written outside the report files and the launcher's outputs.
2. **Validity.** Recompute what the parent checks rely on. For each process:
   - the freeze and identity binding;
   - the inventory end record;
   - the completion (operations, relations, reproduction, seal);
   - each refresh record against the v12 rules: windows closed and stamped, no orphan, no null return, only declared
     categories, no refused return.
3. **The display relations.** Owner, target (writer/reconcile), frame, the actual-time deadline including the
   `settle-late-return` rows, and preservation, for all four display sessions. Check the identity rows and the
   display-process rows.
4. **The report.** Grok's claims and labels are supported by the records, in particular the `frame` counts per key,
   and the stock `disp-k1` comparison.
5. **What this run establishes, and what it does not.** In particular, say whether the run supports a display
   acceptance under the owner's decisions ("Judge real times", "Behave like stock", "Record, don't fail"). Note the
   out-of-window reads of `0x1dd1` and `0x1e01`: AF-ON sessions have them and `disp-k1` does not.

Verdict: ACCEPT-RUN, ACCEPT-RUN-WITH-CORRECTIONS (numbered), or REJECT-RUN.
