# T15i review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*` and `work/evidence-manifest.json`, and
the sources they cite.

Check:
1. **Read-only work and the cap.**
   - No hook answer or OM-Emu file changed, apart from the labelled trial write in question 4.
   - Nothing under the harness or `ref` was modified.
   - There were at most five emulator starts.
   - The ledger lists every start and dry import.
   - The shell transcripts are the launching shell's own output, or their absence is stated.
2. **Hashes.** Recompute the manifest hashes.
3. **The controls.** The no-hooks control really has no overlay and no hooks. Both controls use the same keys. The
   per-zone values follow from the records.
4. **The mapping.** It is supported by question 1, and whether it is a function of the mirror alone is labelled
   correctly.
5. **The carry.** The per-row `workCarry` values, and the points where it disagrees with the mirror, follow from the
   records.
6. **The trial.** It starts from a clean session, writes only the two cells after `seedWork`, and is reported
   faithfully, including any field other than the position that changed.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
