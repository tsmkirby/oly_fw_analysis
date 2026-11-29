# T15h review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*` and `work/evidence-manifest.json`, and
the sources they cite.

Check:
1. **Read-only work and the cap.**
   - No hook answer or OM-Emu file changed, and nothing under the harness or `ref` was modified.
   - There were at most five emulator starts.
   - The ledger lists every start and dry import, and the shell transcripts support the exit statuses.
2. **Hashes.** Recompute the manifest hashes.
3. **The per-step mirror and cells.** They follow from the records, and so does the first step where the landscape
   bank leaves fixture B.
4. **The writer.** Its identification (stock address or hook line) is supported and labelled correctly.
5. **The stock control.** It is a fair control (same target, same keys, no hooks) and is reported faithfully.
6. **The proposed change.** It is minimal and is described with its consequence for the design. Any trial of it is
   reported faithfully.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
