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
