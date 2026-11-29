# T15l review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*` and `work/evidence-manifest.json`, and
the sources they cite.

Check:
1. **Read-only work and the cap.**
   - No hook answer or OM-Emu file changed, apart from the labelled trial writes and the trial D getter wrapper.
   - Nothing under the harness or `ref` was modified. There were at most four emulator starts.
   - The ledger lists every start and each dry import, and the shell-capture account is stated.
2. **Hashes.** Recompute the manifest hashes.
3. **Trial C.** It starts clean and writes only live and mirror `0x5a11[5]` (both aliases) before `pbs-exit-enter`. The
   outcome, the Up getter and setters, and the full decode are reported faithfully.
4. **Trial D.** Only live `0x5a11[5]` is written, and only the `0x5a11` getter answers change. The outcome is reported
   faithfully, and every diverted call's value is logged.
5. **The control.** It is the T15j candidate control with only the labelled write, and is reported faithfully.
6. **The summary.** It follows from the records and is labelled correctly.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
