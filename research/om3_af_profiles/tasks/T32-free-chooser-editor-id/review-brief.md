# T32 review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*`, `work/evidence-manifest.json`, the audit
files, and the sources they cite (T31, the T3 row design, AFON-MENU-RESEARCH §8, the T30 dev row files, the decoded
image).

Check:
1. **Rules.** OM-Emu, the harness, the T30 dev files and `ref` unchanged; Ghidra read-only; at most four emulator
   starts, each with four raw files and a well-formed exit status; the ids tried are recorded.
2. **Hashes.** Recompute the manifest.
3. **Dispatch (Q1).** The function, table and `0x1E6` entry follow from the image.
4. **Candidates (Q2).** Each listed id shares `0x1E6`'s handler and is shown unused by stock bindings, action tables,
   rows and code; the search's coverage is stated.
5. **Test (Q3).** Screens, faces, setter calls, store and v4 decode follow from the records and screenshots.
6. **Alternative and conclusion (Q4–Q5)** are grounded and take no decision.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
