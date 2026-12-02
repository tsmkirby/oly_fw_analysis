# T28 review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*`, `work/evidence-manifest.json`, the audit
files, and the sources they cite (OM-Emu input code and docs, the run-11 harness, the T24/T25 decisions, the decoded
image).

Check:
1. **Rules.** OM-Emu, the harness and `ref` unchanged; Ghidra read-only; at most six emulator starts, each with four raw
   files and a well-formed exit status; passthrough instrumentation; labelled trial writes.
2. **Hashes.** Recompute the manifest, including the brief and the `0101` resource block.
3. **Key path (Q1).** Each stage's function, queue and handler follows from the image and the free-Right trace.
4. **Held press (Q2).** The stopping stage and its condition are supported per direction, in stock and in the candidate,
   with addresses and observations; absence claims state their coverage.
5. **Hook sites (Q3).** Displaced bytes match the image; direction registers and consumption effects follow from the
   code; reach figures are correct.
6. **S1 publication (Q4).** The session is the hook-free K1e reference, it starts from the shooting screen, and the
   writer, staging and consumer observations cover S1-down.
7. **The conclusion** takes no design decision and lists what stays open.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.

## Round 2

Read your previous review (`audit/previous-review.md`, from `run-20261202-020426-review`) and the brief's §4. Check each
of the five corrections and the §6 alternatives; that the round kept to its four further starts, each with four raw
files; that run 1's records are unchanged apart from `result.md` and the manifest; and recompute the hashes. Give a
fresh verdict on the corrected result.
