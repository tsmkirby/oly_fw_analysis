# T15l decision (Opus)

**ACCEPTED-WITH-CORRECTIONS** (`run-20261129-035545-review`, gpt-6.2-sol, model verified; Grok run `run-20261129-025342`, three of four starts;
isolation audit clean).

**Accepted findings** (`OBSERVED-EMU` unless labelled).
- **Stock turns an unavailable custom target into a single target.** In the T15j candidate control (no combined hook,
  other hooks listed), with the custom zone selected and live `0x5a11[5]` then set to 0, Up reads 0 (call 437) and the
  pose copier (`0x604193c7`) writes zone 1, kind 0, dimensions 1 × 1. Down sets position and current 175.
- **With the target available, the hooked editor keeps the custom zone.** Trial C (live and mirror `[5]` = 1) and trial D
  (live 1, getter passthrough of `0x5a11`) both keep zone 6, kind 7, 3 × 3 through Up, Down and OK.
- **But it does not move as stock does.** On Up there is no position setter. On Down the copier writes position and current
  175. Both trials store the same record: zones `[6,2,2]`, positions `[175,526,526]`, size 0, dimensions all 3, kind 7,
  priority 0, aux 1, current 175 (CRC `0x922d`). It differs from `encode(fixture B)` only in the landscape position and
  current.
- **The stock reference for the move.** With the target available, the candidate control's Up moves 58 → 19 (T15j) and
  Down returns it to 58 (T15i). So the stock net edit is nil and `encode(fixture B)` is the right expectation.
- **The hooked moves look like a single target's** (`INFERRED`, Opus): the unavailable control also does not move on Up and
  goes to 175 on Down.

**Corrections** (Sol 1–3). They are recorded here, not re-run.
1. That the mirror's 0 answer contributes to the T15k single target is `INFERRED`. It is not shown to be necessary, or
   call 1476 alone to decide it. **Not yet run:** live 1 with the unmodified getter still answering the mirror's 0.
2. Trial C updated live and mirror together. It does not show that a live-only plan operation (as `offer-custom`) is
   enough while the getter reads the mirror.
3. The T15k hooked `session.jsonl` should have been a manifest source.

**Decision** (Opus).
- **Two defects now separate.** (a) Availability: the plan never makes the custom target available, and the hook answers
  `0x5a11` from FACTORY in MODE 1. (b) Movement: with the target available, the hooked editor moves the custom zone like
  a single target.
- **Open T15m** for (b): a comparison of the Up-edge getter answers, hooked-available against the available control, from
  the retained records; then trials of what differs (the working-copy pair `[163]`/`[240]`, `0x90d1`, and whatever the
  comparison finds); and Sol's missing live-only case.
- Then one hook v25 for both, with code review, and run 8. No change to the expectation is proposed: stock nets to
  fixture B.
