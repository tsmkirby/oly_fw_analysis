# T24 decision (Opus)

**Verdict: CLOSED, ACCEPT-WITH-CORRECTIONS on the record. Sol's corrections are adopted here; no Grok correction
round (reason below).** Date: 2026-12-01.

Run `run-20261201-175432` (static only: no emulator start, no Ghidra; OM-Emu unchanged, isolation clean) was reviewed
in `run-20261201-193744-review` (gpt-6.2-sol, `model_verified=True`; all 42 manifest hashes match). Sol confirmed
findings 2, 5 and 6, and the rectangles of finding 7. It found findings 1, 7 (as hit boxes), 8 and 9 OVERSTATED, and
findings 3 and 4 WRONG in detail.

## Established

- `STATIC`: E147's touch driver has the E143 family's form at the pinned port's places. The places are:
  - open `0x501f22c8` (`[TP]open`), mask `0x501f23df`, mask word `0x62a6789c`;
  - task 84 at `0x501f2021`, id word `0x60042d76`;
  - write `0x501f3072`, read `0x501f319f`, HFW callback `0x50b8f13e`.
  The report call programs slave `0x70`, register 2, length 11 (read call site `0x501f324f`; parser entry
  `0x501f323d`). `touch_int` and `touch_regs` are null, so H-TPINIT runs after the display open and H-TPSTART runs.
- `STATIC`: message `0x9100` is sendEvent index 109 (map at runtime `0x6150088c`), the sole match in 1–334; indices 107
  and 108 are `0xf839`, `0xf83a`.
- `STATIC`: on this image the fact functions give: `touchDriver` true; `touchI2c` undefined (trace-name miss);
  `touchOpen` `0x501f22c8`; `touchRegList` returns before its throws (its 0x40-byte scan stops short);
  `touchIntWait` undefined. No fact returns a wrong address. The task tests mask 8 at `0x501f2226` before the queue
  load at `0x501f2238` and `OlyQeRd` at `0x501f2241`.
- `STATIC`: the three `0x8003` widgets' stored layout-1 rectangles on the 900×600 TFT:
  - UI 2017: x 586, y 525, w 8, h 62;
  - UI 2031: x 586, y 461, w 306, h 62;
  - UI 2034: x 586, y 141, w 306, h 62.

## Sol's corrections, recorded here (the run files are not edited)

1. **Semaphore.** Boot calls the init at `0x50024cf2`, then starts task 84 at `0x50024d00`. The init's `OlySmWt` on the
   id at `0x60042f0a` has timeout 0. The task *signals* it (`OlySmSi` at `0x501f2203`) when task flag mask `0x04` is
   handled, and the close path waits on it at `0x501f2360`. The error log at `0x501f1ff3` tests the result of the later
   call at `0x501f1fd6`, not of the semaphore wait.
2. **Flags.** The serial path has three flag ids:
   - `0x60043014`: PER_SIO channel 5's grant. The starter passes callback `0x501f355f` to the channel open, and the
     callback sets mask 1 (`0x501f3577` / `0x501f3589`).
   - `0x60043016`: transfer completion, waited by the write and the read; setters `0x501f3593` and `0x501f35c7`.
   - `0x60043018`: the panel interrupt (task flag).
   None uses the generic IIC wait `0x5004e424`. Play's K-native routing (`menu.mjs` lines 303–385) leaves semaphore
   waits native, and scopes its event-wait stand-ins to display cases. The physical controller mapping and the
   upstream IRQ remain unresolved.
3. **Orientation.** E147 computes `599 - y` on one branch and `899 - x` on the other at `0x501f26d7`. The unmapped
   Y-flip port entry is a mapping difference, not proof that there is no flip.
4. **Routing.** The hook order is: plain write and read hooks when the driver fact is true (`display.mjs` 478–481),
   then S-TPREG replacing the read during bring-up (`play.mjs` 1533). Synthetic GUI posts are skipped when `app_touch`
   is active (`play.mjs` 2228–2240), so the native camera-application forwarding path (`om1-input-spec.md` §6,
   `hle-gaps.md` §§4.4.2–4.4.3) must be accounted for, not only S-TOUCHMAP.
5. **Scope of the editor claims.** The three rectangles are candidate test points, not verified hit boxes; the gesture
   is unknown. "Not reachable without touch" holds only for the routes T16/T16b exercised. `PLANC_UNOBSERVED` is a
   composition gap on the Partial Color Up and SCP-OK routes; what the hidden surface is stays open.
6. **Comparison.** The E143 and E146 comparison rests on the pinned port, fact records and documented scans, not on
   those images.

## Why no correction round (`INFERRED`, Opus)

The task's product is a specification for Opus to implement. Sol's corrections are precise enough to implement from,
and every open item (whether the init returns, whether the waits are entered, the orientation, the forwarding path, the
gesture, the hidden surface) is settled only by running the touch-on model. A Grok round would restate those as
unknowns. The implementation and its first run are the next step.

## Next (Opus)

Implement E147 touch as a **separate OM-Emu copy** (`tooling/om-emu-touch`), not in the pinned tree. This keeps
`Test-Pins`, `New-TaskWorkspace` and the accepted AF-ON baseline (diff `61cd1327…`) unchanged. The copy gets its own
recorded diff hash. Sol reviews the code change. A Grok task then runs the three candidate taps with the checks of
correction 5 (controller reads, HFW coordinates and gesture, a GUI or frame outcome that identifies the control or
editor).
