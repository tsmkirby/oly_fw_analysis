# T15d review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*` and `work/evidence-manifest.json`, and
the sources they cite.

Check:
1. **Read-only work and the cap.** No hook answer changed. Nothing under OM-Emu, the harness or `ref` was modified.
   There were at most five process starts, per the ledger and the command records. The records are real captures.
2. **Hashes.** Recompute the manifest hashes.
3. **The witness, Assign and Recall.** The traced writes and reads, the location of the C1 slot and the recalled
   values follow from the records.
4. **The stock control.** It is a faithful stock run of the same C1 sequence, with no AF-ON hook, and its result is
   correctly reported.
5. **The proposed witness.** It is shown to be saved and restored in the stock control. The statement about the
   AF-ON relation's intent is supported.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.

## Round 2: the correction round

Your round-1 review is `audit/previous-review.md`. Check brief §4: for each of your five required corrections, say
DONE, NOT DONE or WRONG. In particular:
- whether the stock session demonstrates A restored after a change to B;
- whether the round-2 starts are within the two allowed, with externally captured exit statuses.

Verdict: ACCEPT, ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
