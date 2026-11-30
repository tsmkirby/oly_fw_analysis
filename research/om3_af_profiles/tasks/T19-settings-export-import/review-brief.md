# T19 review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*` and `work/evidence-manifest.json`, and
the sources they cite.

Check:
1. **Rules and the cap.** No OM-Emu, harness or `ref` file changed; Ghidra was read-only. At most six emulator starts;
   session opens and dry imports counted separately; four raw files per start, exit files well formed; script
   revisions kept. Native inputs and passthrough only, apart from labelled trial writes; shared `h.finish` not wrapped
   (or disclosed).
2. **Hashes.** Recompute the manifest hashes, including the brief and every compared source.
3. **What exists.** Each export/import path claimed (or claimed absent) follows from the cited strings, handlers and
   operation codes. Is the search for absent paths adequate to support "absent"?
4. **Inclusion of `0x5b82`.** For each path, the claims about whether all 16 words are carried, which writer stores
   them on import, and any validation follow from the cited addresses.
5. **The trial, if run.** Native inputs; only the stated trial writes; words and decodes reported faithfully.
6. **The conclusion.** Carried / dropped / zeroed / replaced, and the safety claim, are supported; listed choices
   follow from them.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
