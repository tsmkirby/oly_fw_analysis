# T15n review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*` and `work/evidence-manifest.json`, and
the sources they cite.

Check:
1. **Read-only work and the cap.**
   - No hook answer or OM-Emu file changed, apart from the labelled trial writes.
   - Nothing under the harness or `ref` was modified; Ghidra was read-only. There were at most four emulator starts.
   - The ledger lists every start and each dry import, with its own capture, and the shell-capture account is stated.
2. **Hashes.** Recompute the manifest hashes.
3. **The writers.** The setter lists are complete for the stated windows, and each writer is identified and labelled
   correctly.
4. **The static identity.** The claims about `0x5871` follow from the cited addresses and are labelled correctly.
5. **The zone sequence.** The op that leaves 3 and the stock comparison follow from the records.
6. **Trial G** (and the index trial, if run). Each starts clean and writes only what it states. The outcome and the full
   decode are reported faithfully.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
