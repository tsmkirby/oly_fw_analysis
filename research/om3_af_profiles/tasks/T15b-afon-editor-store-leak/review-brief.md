# T15b review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*` and `work/evidence-manifest.json`, and
the sources they cite.

Check:
1. **Read-only work.** No hook answer changed, nothing under OM-Emu, the harness or `ref` was modified, and there
   were at most five processes. The command records are real captures.
2. **Hashes.** Recompute the manifest hashes.
3. **The keys and writers.** The identification of the keys at the two M offsets, and of their writers (operation,
   instruction, MODE state), follows from the records.
4. **The restores and offset 4.** The explanation of why the restores miss these cells, and the explanation of
   offset 4, are supported.
5. **The fix options.** They are minimal and correct, and their risks are complete.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
