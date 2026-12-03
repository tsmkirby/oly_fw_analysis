# T34 review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*`, `work/evidence-manifest.json`, the audit
files, and the sources they cite (T25, T29, the T30 dev prototype, the decoded image).

Check:
1. **Rules.**
   - OM-Emu, the harness, the T30 dev files and `ref` are unchanged.
   - Ghidra was read-only.
   - At most eight emulator starts, each with four raw files and a well-formed exit status.
   - Every change to the copied scripts is recorded.
   - Trial writes are labelled.
2. **Hashes.** Recompute the manifest.
3. **Edges (Q1–Q2).** For each zone, the stop indices and the bounding code are supported by records and probes, and
   the comparison with quick move is complete.
4. **Steps (Q3).** The step each path uses, the axes, and the unequal-step evidence follow from the records.
5. **Portrait (Q4).** The banks written and selected, the publication, and the bypass state are supported.
6. **The conclusion** lists mismatches and fixes without taking a decision.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
