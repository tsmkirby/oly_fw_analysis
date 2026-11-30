# T22 review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*` and `work/evidence-manifest.json`, and
the sources they cite.

Check:
1. **Rules.** Static only (no emulator start); nothing under `ref`, OM-Emu or the harness changed; Ghidra read-only.
2. **Hashes.** Recompute the manifest hashes, including the brief and every compared source.
3. **The inventory.** Every change the accepted prototype makes (hook routing, editor, handoff, target record and
   converter, display, orientation, codec storage and save trigger, menu row, action record, face table) has a row
   whose prototype location, native site, original bytes and native form follow from the cited sources. Is anything
   the prototype does missing? Is anything called scaffolding actually needed?
4. **Sizes.** Counted sizes match the bytes; estimated sizes state a basis that supports them.
5. **The layout.** Placements, collisions with the archived installer and remaining space follow from T4/T4b and the
   cited addresses; candidates for more space are evidenced, not chosen.
6. **Open questions.** The restatement of T4/T4b's open items is faithful, and the claimed route to close each
   (static, emulator, hardware) is justified.
7. **The conclusion** is supported and takes no decision.

Rules: read-only; do not run anything. Verdict in the structure of `templateseview.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
