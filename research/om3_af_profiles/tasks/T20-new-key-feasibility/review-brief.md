# T20 review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*` and `work/evidence-manifest.json`, and
the sources they cite.

Check:
1. **Rules and the cap.** No OM-Emu, harness or `ref` file changed; Ghidra was read-only. If the trial ran: at most
   four emulator starts, counted and captured as the brief says; every in-memory firmware change labelled.
2. **Hashes.** Recompute the manifest hashes, including the brief and every compared source.
3. **The registration mechanism.** Record format, tables, the boot walk, and the live and save layouts (fixed or
   computed; sizes; slack) follow from the cited addresses.
4. **Loading after a table change.** The claimed load behaviour (version check, checksum, defaulting, raw copy) follows
   from the cited load code. Are uncovered paths named?
5. **The options.** For each of b1–b4: the evidence for "unused" or "slack" is adequate (readers and writers searched
   how, and with what limits); the lifecycle claims (power-off, reset, custom mode, myset restore, factory, other
   firmware) follow from the records or are labelled `INFERRED`.
6. **Packaging cost and the trial.** The byte budget and boot-order claims follow from T4/T4b and the cited code; the
   trial, if run, writes only what it states and reports bytes faithfully.
7. **The conclusion.** The ranking against option (a) is supported, and hardware-only questions are named.

Rules: read-only; do not run anything. Verdict in the structure of `templateseview.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
