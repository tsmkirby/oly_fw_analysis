# T37 review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*`, `work/evidence-manifest.json`, the audit
files, and the sources they cite (T36, T32, the T3 row design, the v29 files, the decoded image).

Check:
1. **Rules.**
   - Nothing outside `work` changed.
   - Ghidra was read-only.
   - At most four emulator starts, each with four raw files and a well-formed exit status.
   - Every change to the copied scripts is recorded and passthrough.
2. **Hashes.** Recompute the manifest.
3. **Title path (Q1).** The record, the reading code and the lookup key follow from the code and the observations.
4. **Face table (Q2).** Base, entry size, count, search method and holes are supported. The extension routes are
   bounded.
5. **Options and conclusion (Q3–Q4).** They are grounded, note the shared-key effect, and take no decision.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
