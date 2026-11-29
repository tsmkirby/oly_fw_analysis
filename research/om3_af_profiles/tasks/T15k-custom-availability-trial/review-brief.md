# T15k review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*` and `work/evidence-manifest.json`, and
the sources they cite.

Check:
1. **Read-only work and the cap.**
   - No hook answer or OM-Emu file changed, apart from the two labelled trials.
   - Nothing under the harness or `ref` was modified.
   - There were at most four emulator starts.
   - The ledger lists every start and dry import, and the shell transcripts' provenance is stated.
2. **Hashes.** Recompute the manifest hashes.
3. **The availability bytes.** The mirror and live values, and their `STATIC` sources, are correct.
4. **Trial A.** It starts clean and writes only `0x5a11[5]` (both aliases) before `pbs-exit-enter`. The outcome and the
   full decode are reported faithfully.
5. **Trial B.** Only the `0x5a11` getter answers change. The outcome is reported faithfully, and the comparison of
   earlier rows is complete.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
