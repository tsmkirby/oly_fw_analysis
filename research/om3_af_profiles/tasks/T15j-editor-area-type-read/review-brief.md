# T15j review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*` and `work/evidence-manifest.json`, and
the sources they cite.

Check:
1. **Read-only work and the cap.**
   - No hook answer or OM-Emu file changed, apart from the labelled trial write in question 3.
   - Nothing under the harness or `ref` was modified.
   - There were at most five emulator starts.
   - The ledger lists every start and dry import.
   - The shell transcripts are the launching shell's own output, or their absence is stated and no reconstruction
     carries that name.
2. **Hashes.** Recompute the manifest hashes.
3. **The traffic.** The getter and setter sequences follow from the records, and so do the reads named as preceding
   the zone 1 write.
4. **The control.** It is named by what was installed. The slot comparison with fixture B's mirror is complete and
   correct.
5. **The trial.** It starts from a clean session, writes only the stated mirror bytes before `pbs-exit-enter`, and is
   reported faithfully, including every changed field of the stored record.
6. **No-hooks feasibility.** The answer is supported by the cited code, and any such run is reported faithfully.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
