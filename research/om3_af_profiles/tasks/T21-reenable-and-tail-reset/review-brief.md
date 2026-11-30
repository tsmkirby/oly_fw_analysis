# T21 review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*` and `work/evidence-manifest.json`, and
the sources they cite.

Check:
1. **Rules and the cap.** No OM-Emu, harness or `ref` file changed. At most five emulator starts, counted as the
   brief says; four separate raw files for every start, exit files well formed; `node26` by name; script revisions
   kept. Stock control built as run-11's `zoneK1eSession` without the hook, setup writes listed in full; candidate
   sessions used `afon_hooks_v14` unchanged; save witness disabled or disclosed; every other write labelled.
2. **Hashes.** Recompute the manifest hashes, including the brief and every compared source.
3. **Re-enable.** `0x5a11[7]` was verified at each state before sampling, by native inputs only; AF-ON down, up and S1
   down were captured separately at each state with bytes and screenshots; the stock comparison is like for like.
4. **Tail reset.** The one labelled tail write matches T20's; the reset ran by the accepted screen-matched walk; the
   tail, `0x5b82`, `0x8b54[163]` and the M image are reported faithfully at each step, at the correct addresses.
5. **The conclusion** follows from the records and takes no decision.

Rules: read-only; do not run anything. Verdict in the structure of `templateseview.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
