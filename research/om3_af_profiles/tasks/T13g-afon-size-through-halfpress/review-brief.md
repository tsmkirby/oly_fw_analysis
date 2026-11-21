# T13g review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work\result.md`, `work\out\*`, `work\scripts\*` and `work\evidence-manifest.json`,
and the harness and OM-Emu sources they cite.

Check:
1. The scripts were read-only instrumentation: no hook answer changed, and no OM-Emu or harness file was modified.
2. The run count and the records are complete; recompute the hashes in the manifest.
3. The store trace names the actual instruction and its value source, and the coverage answer follows from the
   hook source.
4. The reader evidence and its labels are honest: what is observed, and what is inferred about AF control.
5. The fix options are minimal, correct, and their risks are complete.

Rules: read-only; do not run anything. Give the verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.

6. Fidelity: the trace reports live `0x1dd1` = 0,0 and half-buffer size bytes 0, while the harness plan plants `0x1dd1[0]` = `0x1dd1[1]` = 1 (`plan_v2.mjs` line 208) and T13d run 2 recorded the half buffer `[14,2,2,0,1,0,1,0,0,0]`. Say whether Grok's session reproduced the harness `disp-seed-a` session faithfully, and whether any difference affects the store, coverage or fix conclusions.

## Correction round

Also read `brief.md` §4 and your previous review (`audit\previous-review.md`). Review the v2 files and the new
processes. Confirm first that the rerun is faithful (values passed, the e8 after-state matches T13d run 2). Then, for
each of your five required corrections, report DONE / NOT DONE / WRONG. Judge whether the store, coverage and fix
conclusions now hold for the accepted session.
