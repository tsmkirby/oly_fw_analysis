# T25 review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*`, `work/evidence-manifest.json`, the audit
files, and the sources they cite (the run-11 harness files, the readiness READMEs, the T17 decision, the decoded image).

Check:
1. **Rules.** OM-Emu, the harness and `ref` unchanged; Ghidra read-only; at most five emulator starts, each with four
   raw files and a well-formed exit status; the save witness disabled; passthrough instrumentation; every trial write
   labelled.
2. **Hashes.** Recompute the manifest, including the brief and the OM-Emu entry points.
3. **Arrow path (Q1–Q2).** The handler, setter, cells, banks, step and refresh follow from the image and the
   observations; the stock and candidate arrow-while-AF-ON-held results are recorded per direction; the "AF-ON held"
   flag or owner byte is supported by an address and an observation.
4. **Position (Q3–Q4).** The coordinate-space claim (shared, per zone, or rescaled) and the clamp follow from the
   observations and code; the standard-position cell per bank and the Orientation Linked selection are supported; the
   T3m copies are classified correctly.
5. **Codec room (Q5).** The spare-bit count and the flag placement follow from `codec_v3.mjs` alone; CRC and fallback
   claims are correct.
6. **The conclusion** maps owner items 6 and 7 to mechanisms without taking a design decision, and lists what is open.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.

## Round 2

Read your previous review (`audit/previous-review.md`, from `run-20261201-235800-review`) and the brief's §4. Check each
of the four corrections and the §5 contradictions; that run 1's records are unchanged apart from `result.md` and the
manifest; and recompute the hashes. Give a fresh verdict on the corrected result.
Also check that the round kept to its four further starts, each with four raw files.
