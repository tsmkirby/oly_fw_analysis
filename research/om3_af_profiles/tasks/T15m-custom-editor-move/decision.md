# T15m decision (Opus)

**ACCEPTED-WITH-CORRECTIONS** (`run-20261129-050440-review`, gpt-6.2-sol, model verified; Grok run `run-20261129-040437`, three of four starts;
isolation audit clean).

**Accepted findings** (`OBSERVED-EMU` unless labelled).
- **The Up-edge comparison** (records only). Up to the control's first position setter, 1,775 firmware getters pair
  with T15l trial C by key, index and return address. Exactly 22 answers differ: eleven reads each of `0x5871[0]` and
  `[1]`, control 1 and trial C 3, both passthrough at `0x6041a202`. `0x5871` is not in `LAYOUT` (`STATIC`,
  `afon_hooks_v13.mjs` 78–89, 499–524), so these are live values, not mirror answers. No `0x90d1`, `[163]` or `[240]`
  getter occurs in either window.
- **Trial E** (availability 1, working-copy pair `[163]`/`[240]` = 6/6): the custom zone is kept, Up does not move,
  Down goes to 175. The record is trial C's (CRC `0x922d`). The pair alone does not give the stock move.
- **Trial F** (trial E plus live `0x5871[0..1]` = 1): Up writes `0x8b54[1338]` = 19, then the mirror position and current
  19; Down returns them to 58. **The stored record is `encode(fixture B)` byte for byte** (CRC `0x7134`).
- **Live-only availability** (live `[5]` = 1, getter unchanged): call 1476 reads the mirror's 0, and the record is
  run 7's single target. A live-only plan operation is not enough while the hook answers `0x5a11` from the mirror.

**Corrections** (Sol 1–3). They are recorded here, not re-run.
1. That `0x5871` selects the move is `INFERRED`, and holds for the E/F setup (availability 1, pair 6/6). The roles of
   the two indices, and the effect with the pair left at the hook's 1/1, are not yet observed.
2. The T15l trial C `samples.jsonl` should have been a manifest source.
3. Dry import `00a`'s capture was overwritten; its error and exit code are author-reported.

**Decision** (Opus).
- **Availability (defect a) is settled for the hook**: the getter must not answer `0x5a11` from FACTORY in MODE 1. With
  live-only availability the hooked editor still singles the target.
- **Movement (defect b) is narrowed to `0x5871[0..1]`**, a live key the hook does not mirror. Not known: what it is,
  where `p-b-save` gets 3 and the control 1, and whether that is the plan's construction of profile B or a hook effect.
  That decides whether the fix is in the plan, the hook, or both.
- **Open T15n**: the writers of `0x5871` in both sessions, its static identity, and the trial with the pair left at 1/1.
