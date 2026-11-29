# T15h decision (Opus)

**ACCEPTED-WITH-CORRECTIONS** (`run-20261128-215754-review`, gpt-6.2-sol, model verified; Grok run `run-20261128-204637`).

**Accepted findings** (`OBSERVED-EMU`).
- **The mirror is intact until the editor is open.** It equals fixture B through `pbs-exit-enter`.
- **Up.** On its down edge, the combined hook's setter routing (`afon_hooks_v13.mjs` 560–568, MODE 1) writes:
  - zone 1;
  - dimensions 1 × 1 for the first two;
  - kind 0.
- **Down.** It writes position and current 175.
- **The store.** The exit store encodes that mirror, which is the run-7 `got` record. The live target stays custom
  throughout.
- **The candidate-image control.** It runs without the combined AF-ON hook, from the same custom target, with the same
  keys. It keeps zone 6 and kind 7. Up moves the position 58 → 19, and Down puts it back to 58.

**Corrections** (Sol 1–4). They are recorded here, not re-run. This is the T15g precedent.
1. Start 01 is the **candidate-image control without the combined hook**, not a no-hooks stock control. The no-hooks
   stock control is outstanding and moves to T15i.
2. **Grok's entry-snapshot proposal is rejected** as a general rule. It would discard valid edits, such as profile A's
   EXIF 8 change. The Enter/OK alternative is limited to that one same-session trial.
3. The `*-shell.txt` files are reconstructed status records. **The launching-shell transcript requirement is unmet.**
4. In `result.md`, §8 cites the wrong byte array. The stored priority also changed from 1 to 0, which
   `editor-exit.md` does not list.

**The trigger** (`OBSERVED-EMU` from `hooked/session.jsonl` rows 43 and 46, with `STATIC` `afon_hooks_v13.mjs`
`seedWork` and `restoreWork`). This is Sol's alternative explanation, confirmed by Opus.
- **What the entry seed does.** At the editor entry, `seedWork` writes the working-copy zone cells `0x8b54[163]`
  and `[240]` from `workCarry`. These are their values at the last AF-ON exit: here 1, while the stock values are 2.
- **Why that value is stale.** Profile B's custom zone was set by direct mirror writes and a raw flag clear, with no
  editor exit. So `workCarry` still holds the zone of the last zone-editor exit.
- **What follows (`INFERRED`).** The direct editor opens on a working copy that says single target. Its setter
  traffic then writes that state into the mirror.
- **What this means.** The fault is in the hook: the carry is not derived from the profile it seeds. It is not in the
  plan, and not in the fixture B expectation.

**Decision.** Open **T15i**, a Grok trace. It finds the value of `[163]`/`[240]` for each zone of the profile,
including the custom zone, and runs the no-hooks stock control. It then tests a seed derived from the mirror in one
replay. Opus then changes the hook (v25, code review) and run 8 follows.
