# T17 review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*` and `work/evidence-manifest.json`, and
the sources they cite.

Check:
1. **Rules and the cap.** No OM-Emu, harness or `ref` file changed; Ghidra was read-only. At most eight emulator
   starts; session opens and dry imports counted separately; raw captures kept. Stock controls used native inputs and
   passthrough only; candidate sessions used `afon_hooks_v14` unchanged; every other write is labelled.
2. **Hashes.** Recompute the manifest hashes, including the brief and every compared source.
3. **The custom-zone map.** The keys and indices for C1–C4 (zone, size, availability, step) follow from the cited
   addresses and the recorded setters.
4. **The profile's domain.** The claims about what codec v3 and the hook store or read live follow from the cited lines.
5. **The candidate sessions.** For each zone, the stored record, its decode, the reopen and the AF-ON press are reported
   faithfully, and the comparison with the stock control is like for like.
6. **The step-mismatch trial.** It writes only what it states, and the movement and size results follow from the records.
7. **The conclusion.** Each "like stock" or "differs" verdict is supported, and the design choices listed follow from it.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
