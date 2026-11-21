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
