# T15a review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*` and `work/evidence-manifest.json`,
and the sources they cite.

Check:
1. **Read-only work.** No hook answer changed, nothing under OM-Emu, the harness or `ref` was modified, and there
   were at most three processes.
2. **Hashes.** Recompute the manifest hashes.
3. **The byte table.**
   - **Complete:** 71 rows.
   - **"Changed"** follows from `identity.json`.
   - **"Consumed"** follows from the hook source. No path is missed, including the writer window's generic
     `slotAddr` answers and the display hooks.
   - **"Encoded"** matches codec v2.
4. **The gap list.** It is complete, and its derivability claims are supported.
5. **The edit projections and encodings.** They are correct.
6. **The consequence options.** They are minimal, and the bit budgets are right.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
