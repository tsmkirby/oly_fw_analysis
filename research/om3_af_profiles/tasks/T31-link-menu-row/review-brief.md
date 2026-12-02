# T31 review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*`, `work/evidence-manifest.json`, the audit
files, and the sources they cite (the T3 row design and results, AFON-MENU-RESEARCH §8, the T8 overlay CSV, the run-11
harness, the decoded image).

Check:
1. **Rules.** OM-Emu, the harness, the overlay and `ref` are unchanged. Ghidra was read-only. At most three emulator
   starts, each with four raw files and a well-formed exit status. Passthrough instrumentation; labelled trial writes.
2. **Hashes.** Recompute the manifest.
3. **The existing row (Q1).** Every listed overlay change exists in the CSV with the stated address, size and role. The
   harness routing is described from the source. Nothing that makes the row is missing.
4. **Page room (Q2) and the two-choice donor (Q3)** follow from the observations and the image.
5. **The second-row table (Q4).** The UI ID is shown unused. Array and hash capacity are supported. The byte count is
   computed from the listed parts. The routing maps to codec v4's link bit.
6. **Risks (Q5)** are grounded in T19 and T21 and the menu code, and mark unknowns.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
