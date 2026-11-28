# T15g review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*` and `work/evidence-manifest.json`, and
the sources they cite.

Check:
1. **Read-only work and the cap.**
   - No hook answer or OM-Emu file changed, and nothing under the harness or `ref` was modified.
   - There were at most five emulator starts.
   - The ledger lists every start and dry import, and the shell transcripts support the exit statuses.
2. **Hashes.** Recompute the manifest hashes.
3. **The per-press screens.** For `p-a-open`, `p-k2-save` and `p-a-save`, the screens follow from the records,
   and so does the point where `p-a-open` diverges.
4. **The menu's memory.** The account of what sets the opening page and row is supported. Its effect on the stored M
   and E is labelled correctly.
5. **The proposed path.** It is minimal and reaches the K2 screens at `cp1`–`cp4` in all three sessions, as the
   records show. Any trial of it is reported faithfully.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
