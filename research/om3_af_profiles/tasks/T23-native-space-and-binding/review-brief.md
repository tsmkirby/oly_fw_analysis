# T23 review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*` and `work/evidence-manifest.json`, and
the sources they cite.

Check:
1. **Rules.** Static only (no emulator start); nothing under `ref`, OM-Emu or the harness changed; Ghidra read-only.
2. **Hashes.** Recompute the manifest hashes, including the brief, every compared source and every script.
3. **Candidate space.** The intervals are exact; the reference searches cover absolute, PC-relative and computed
   references and the section end immediates; the classification follows; no run is called free; Q6 is kept open.
4. **Binding.** Every reader of the binding array is found or its absence bounded; the reachability of indices 62 and
   151 follows from each reader's key and loop bound.
5. **Loader.** The callee walk is complete to its stated bound, and its findings on transform, checksum and word2
   follow from the listings.
6. **The conclusion** is supported and takes no decision.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
