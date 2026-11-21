# T13f review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work\result.md`, `work\out\e8-e9-trace.md`, `work\evidence-manifest.json`, and the
inputs and sources they cite.

Check:
1. Every citation and row id matches its source; recompute the hashes in the manifest.
2. The e8 to e9 trace is complete, with no write to target bytes 4 or 6 missed.
3. The answer to question 2 correctly states what T9d observed and what it derived.
4. The classification letter follows from the evidence, and the labels are honest.
5. Is the next step stated in the result the right one (harness fix, reference correction, or an owner question)?

Rules: read-only; PowerShell; run nothing except reading. Give the verdict in the structure of
`templates\review.md`: ACCEPT, ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
