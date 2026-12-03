# T36 review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*`, `work/evidence-manifest.json`, the audit
files, and the sources they cite (T31, the T3 row design, the container notes, both resource blocks, the decoded image).

Check:
1. **Rules.** Nothing outside `work` changed. Ghidra read-only. At most four emulator starts, each with four raw files
   and a well-formed exit status. Any substitution trial is labelled and observer-side.
2. **Hashes.** Recompute the manifest.
3. **Lookup (Q1).** The function, table, block, format and language handling follow from the code and observations.
4. **Resource route (Q2).** Space, count fields, checksums and per-language needs are supported or bounded.
5. **Substitution route (Q3).** The hook point and encoding are supported; trial claims follow from records.
6. **Existing strings (Q4)** and the conclusion (Q5) are grounded and take no decision.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
