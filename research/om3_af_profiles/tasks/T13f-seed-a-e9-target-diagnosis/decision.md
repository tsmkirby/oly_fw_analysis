# T13f decision (Opus)

**ACCEPTED WITH CORRECTIONS** (`run-20261121-113836-review`). There was no Grok correction round. The three
corrections are recorded here and carried into T13g:

1. **Finding 8 restated.** The final e9 values of target bytes 4 and 6 equal the live and half-buffer values (1).
   Their source is untraced. The trace is the complete retained event inventory, and unknown target writes and
   getter calls may lie between its rows.
2. **The `WRITER_A` attribution is corrected.** `WRITER_A` `[17,2,3,0,3,0,3,0,0,0]` is not the T9d record. T9d
   observed `SMALL` `[17,2,3,0,1,0,1,0,0,0]` for seed-a e8 to e10. `WRITER_A` is the combined-hook writer
   product, located in T12 `display_v5.mjs`. Replacing every owner-2 expectation with `SMALL` would contradict
   e2, e5 and e8, so this went to the owner.
3. **Labels.** The mixed labels in findings 9 and 12 are separated as Sol stated.

**Owner decision (2026-11-21): "Profile size must hold".** While AF-ON owns the target, the consumer record
`0xa33ca384` must keep the AF-ON profile's size bytes (4 and 6) through a half-press. The T13d expectation
`WRITER_A` on owner-2 edges is therefore the intended requirement. The run-2 e9 state is a real defect of the
candidate hook, not of the relation; only the relation's source string ("T9d record") is wrong.

Next: **T13g**. A Grok trace on the emulator finds the store to bytes 4 and 6 at e9 and the firmware readers of
those bytes. Then a hook fix by the coordinator, Sol code review, and a new T13d-style six-process run.
