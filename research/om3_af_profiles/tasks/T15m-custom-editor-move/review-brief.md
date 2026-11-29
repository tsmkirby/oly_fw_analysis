# T15m review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*` and `work/evidence-manifest.json`, and
the sources they cite.

Check:
1. **Read-only work and the cap.**
   - No hook answer or OM-Emu file changed, apart from the labelled trial writes.
   - Nothing under the harness or `ref` was modified. There were at most four emulator starts.
   - The ledger lists every start and each dry import, and the shell-capture account is stated.
2. **Hashes.** Recompute the manifest hashes.
3. **The Up-edge comparison.** The alignment is sound, and the list of differing answers and unmatched keys is complete
   and follows from the retained records.
4. **Trials E and F.** Each starts clean and writes only what it states. The outcome and the full decode are reported
   faithfully.
5. **The live-only case.** Only live `0x5a11[5]` is written, and the getter is unchanged. The outcome is reported
   faithfully.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
