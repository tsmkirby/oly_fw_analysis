# T15c review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*` and `work/evidence-manifest.json`, and
the sources they cite.

Check:
1. **Read-only work and the cap.** No hook answer changed. Nothing under OM-Emu, the harness or `ref` was modified.
   There were at most five process starts in total, counting every start. The command records are real captures.
2. **Hashes.** Recompute the manifest hashes.
3. **The entry cells and readers.** The values at each entry, their relation to the mirror, and the reads that
   initialize the editor follow from the records.
4. **The divergence and indexes 163 and 240.** The first divergent operation in v15, and the identification of
   indexes 163 and 240, are supported.
5. **The fix options.** They are minimal and correct, and their risks and tests are complete.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
