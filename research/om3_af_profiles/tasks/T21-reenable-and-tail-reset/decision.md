# T21 decision (Opus)

**Verdict: CLOSED, REJECT on the record. The substantive findings below were confirmed by Sol and are accepted as
established. No correction round: the missing edges would not change any design point (reason below).** Date: 2026-11-30.

Run `run-20261130-161124` (five of five starts). The first review attempt, `run-20261130-183044-review`, stopped on the
Codex usage limit (`NOTE-INCOMPLETE.txt`; no credits bought). The rerun `run-20261130-220459-review` (gpt-6.2-sol, model
verified) returned REJECT, with all 1,328 output hashes, 21 sources, 2 inputs and the brief hash matching. The
rejection rests on edges the brief asked for that were not captured, and on record gaps. It does not dispute the
results that were captured.

## Established (CONFIRMED by Sol, claims 1–8)

- `OBSERVED-EMU`, candidate, C3 enabled (bit 1, live zone 8): AF-ON down publishes `19,0,7,0,3,0,3,0,0,0`; AF-ON up
  and S1 down publish `53,2,7,0,3,0,3,0,0,0`. Start 02 reproduces this with AF-ON sampled first.
- `OBSERVED-EMU`, hook-free K1e: S1 down publishes `19,0,7,…` at bit/zone 1/8, `14,2,3,…` at 0/2, and `19,0,7,…` at
  1/8 after re-enable and reselection. The enabled down-to-down comparison with the candidate matches.
- `OBSERVED-EMU`, candidate: native OK clears `0x5a11[7]` and moves the live zone 8→2 (as in T18). A later OK after
  Right and Menu sets the bit back to 1. **With the bit at 1 and the live zone still 2, AF-ON down publishes the saved
  C3 target** (`19,0,7,…`); AF-ON up and S1 down publish zone 2's (`14,2,3,…`).
- `OBSERVED-EMU`, **Initialize All Settings on the bank-7 tail**: one labelled write put profile A's 26-byte codec v3
  record at `0x62959b65` (byte for byte as T20 run 03). Through the screen-matched reset walk, menu back, save and a
  second session, the live tail, the mirror (`0xA37366E5`, the corrected address) and both retained host M images
  (generation 3, record at `+0x39465`) keep `0fa703620110210a892626ea82c4b61951280602041c04dfa700`. The reset witness
  `0x8b54[163]` went 5→2 at Yes, so the reset ran. The sixteen `0x5b82` words were unchanged (cells 5, 12, 13 = 3200;
  the thirteen unnamed words zero), in agreement with T15e/T15f.

## Sol's corrections, recorded here (the run files are not edited)

1. **Not captured:** the candidate's held edges with the bit at 0, and its edges after re-enable **and reselection of
   zone 8**. Start 02 stopped at `0x00008940`; start 03 took edges after re-enable with the live zone still 2. Stock-b
   entered its session already on zone 2, so T21's own control does not show an 8→2 transition (T18's does). The five
   starts are used up.
2. Setup account: the two candidate boot-link setter calls the plan executes are not listed (the candidate hook
   replaces the observer at `0x60063431`). The direct writes in `setup-writes.md` are incomplete, including the
   conditional four-byte face-pointer store to `A0`. Start 01 is the E143 import-order exception. The 15 logged opens
   include one attempt that never reached `open_session`.
3. The manifest omits compared sources: T18's reviews, availability records and `r2-05.mjs`; T20's decision, run-03
   trial and script; the T15f reset trace. The tail summary should separate the generation-2 save event and live mirror
   from the retained generation-3 host images, call the final menu close a save attempt (it wrote nothing), and give
   the full halfword sum (177,471,488, low 16 bits zero). The reset result covers the tested record and route only.

## Why no correction round (`INFERRED`, Opus)

The missing edges ask whether the AF-ON press, after re-enable **and** reselecting C3, publishes the saved C3 target.
The press publishes the saved profile in every state measured, independent of the live zone and the bit: enabled
(T21), disabled (T18, T21), and re-enabled with the live zone elsewhere (T21). Stock S1 is back on C3 after
reselection. The reselected state is the enabled state, which T21 captured. The remaining capture would confirm, not
decide. It goes on the list of emulator gaps, not into a new task.

## What this settles (`INFERRED`, Opus)

- **Design point 4 holds after re-enable:** the profile keeps its saved custom zone through disable and re-enable. The
  press ignores the live availability bit (T17/T18 design point, recommended: accept).
- **Initialize All Settings does not clear the profile under Q7 (a)** (T15e/T15f: the unnamed `0x5b82` words survive),
  **and would not clear it under option (b) in the bank-7 tail either** (this run), on the stock E147 route tested. This
  matches the owner's T15 decision that reset keeps the profile, so option (b) would not change that behaviour on this
  route. Factory and Custom-Mode paths were not tested.

## Open

- The candidate's edges after re-enable plus reselection, and with the bit at 0 (emulator; low value, see above).
- Factory reset and Custom Mode paths on the tail and on `0x5b82` (hardware or later emulator).
