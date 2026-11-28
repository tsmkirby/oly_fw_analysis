# T15f review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*` and `work/evidence-manifest.json`, and
the sources they cite.

Check:
1. **Read-only work and the cap.** No hook answer or OM-Emu file changed. Nothing under the harness or `ref` was
   modified. There were at most five emulator starts. The ledger lists every start and dry import, and the shell
   transcripts support the exit statuses.
2. **Hashes.** Recompute the manifest hashes.
3. **The positive control.** The plants are valid witnesses (setter, read back; T15d for `0x8b54[163]`). The values
   after the reset, after the reboot, and in the no-reset reboot control follow from the records.
4. **The static trace.** The `Yes` handler, what it calls or posts, and the processing task are supported by the
   addresses cited.
5. **The answer.** The choice among (a), (b) and (c) follows from questions 1–3, and its scope is stated. Any proposed
   emulator-side step is minimal and documented, not implemented.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
