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

## Round 2 (correction run `run-20261130-052016`)

Read your previous review (`audit/previous-review.md`, from `run-20261130-050549-review`) and the brief's §4. Check:
1. **The cap and records.** At most six further starts in r2, with session opens and dry imports counted separately;
   raw command, stdout, stderr and exit status per start under `work/out/r2/cmd/`. Run 1's records are unchanged
   (only `result.md`, `out/zones.md`, the manifest and `scripts/manifest.mjs` differ from run 1).
2. **The stock control.** Built as run-11's `zoneK1eSession` without the candidate hook; every direct setup write is in
   `work/out/r2/setup-writes.md`, and no other non-native write occurs in a stock session.
3. **Each §8 correction.** The C1–C4 reopens and their AF-down/release bytes against the same-zone stock control; the
   C3 size edit through `0x0b02` and the stored record and next press; the C3 step trial at `3,3` on both axes; the
   corrected claims 12, 13, 15 and the live-step finding; the completed manifest.
4. **The C4 fault in start 02** and its recovery in start 06: is the C4 evidence still like for like?
5. **Hashes.** Recompute the manifest, including the brief with §4.

Give a fresh verdict on the corrected result.
