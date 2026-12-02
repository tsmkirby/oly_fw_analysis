# T27b review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*`, `work/evidence-manifest.json`, the audit
files (including `om-emu.diff` and `om-emu-touch.diff`), and the sources they cite, including
`ref/tasks/T27-e147-touch-gate/decision.md`.

Check:
1. **Rules.** Both OM-Emu trees, the harness and `ref` unchanged; at most eight emulator starts, each with four raw
   files and a well-formed exit status; passthrough instrumentation; labelled seed writes only; the watch armed before
   each entry attempt.
2. **Hashes.** Recompute the manifest, including the `0101` resource block.
3. **Questions 1–3.** Each claimed screen, overlay, tile and candidate editor is supported by gestures, GUI state and
   name, texts and screenshots. A transition to the shooting GUI (`0x0108`) is not counted as an editor entry unless a
   draw in the T24 rectangles or a change of UI 2017/2031/2034 shows it.
4. **Question 4.** Every write claim follows from the watch records within the stated window; own-index-only is
   claimed only where an entered editor was observed through move, confirm and cancel.
5. **The conclusion** marks entered/not entered and own-index-only honestly, and lists what stays open.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
