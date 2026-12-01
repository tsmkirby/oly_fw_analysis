# T24 review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*` and `work/evidence-manifest.json`, and
the sources they cite (OM-Emu source and docs, the decoded E147 image, T16/T16b).

Check:
1. **Rules.**
   - OM-Emu, the harness and `ref` are unchanged, and Ghidra was read-only.
   - At most four emulator starts, each with four raw files and a well-formed exit status.
   - Instrumentation is passthrough only.
2. **Hashes.** Recompute the manifest hashes, including the brief and every compared source.
3. **OM-Emu's touch pieces** are described faithfully from the source and the survey findings.
4. **E147's equivalents:** each address and form follows from the image or an observation; the comparison with E143
   and E146 is correct; differences are real.
5. **Facts code on E147:** the predicted outcome of each fact function follows from its pattern and the image bytes.
6. **Editor entry:** the routes to 2017, 2031 and 2034 follow from T16/T16b and the image; touch-only claims are
   supported; the Partial Color question is answered or bounded.
7. **The specification** is complete for what the evidence shows, marks established/likely/unknown honestly, and takes
   no implementation decision.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
