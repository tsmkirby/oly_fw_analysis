# T33 review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*`, `work/evidence-manifest.json`, the audit
files, and the sources they cite (T25, T28, T29, the T30 dev edge files, the decoded image).

Check:
1. **Rules.** OM-Emu, the harness, the T30 dev files and `ref` are unchanged. Ghidra was read-only. At most five
   emulator starts, each with four raw files and a well-formed exit status. Every change to copied scripts is recorded
   and passthrough.
2. **Hashes.** Recompute the manifest.
3. **Producer (Q1).** The writers of the two words, their events and the meaning of each value follow from the watches
   and the code.
4. **Desync (Q2).** The write that leaves `0x11`, and stock's resetting path, are supported by records.
5. **Options (Q3)** name real stock functions with evidence and honest costs; the conclusion takes no decision.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
