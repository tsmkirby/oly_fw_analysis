# T15e review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*` and `work/evidence-manifest.json`, and
the sources they cite.

Check:
1. **Read-only work and the cap.** No hook answer changed. Nothing under OM-Emu, the harness or `ref` was modified.
   There were at most five starts, per the ledger, and the exit statuses were captured by the shell.
2. **Hashes.** Recompute the manifest hashes.
3. **The reset path.** The screens, the timing, the writers of `0x5b82` and the cell values after `Yes` follow from
   the records.
4. **The stock control.** It is a faithful stock run of the same reset path, and its result is correctly reported.
5. **The answer.** The conclusion for the `resetCells` relation follows from questions 1–2. Any proposed plan change
   is minimal.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
