# T23 decision (Opus)

**Verdict: CLOSED, REJECT on the record. The findings Sol confirmed are established. No correction round (reason
below).** Date: 2026-12-01.

Run `run-20261201-025509` (static: Ghidra read-only, no emulator) was reviewed in `run-20261201-044906-review`
(gpt-6.2-sol, model verified; isolation clean). Sol confirmed claims 2 and 4. It found claims 5, 6, 8 and 10
OVERSTATED, and claims 1, 3, 7 and 9 WRONG in detail.

## Established (CONFIRMED by Sol)

- `STATIC`: 96 maximal `ff` runs of at least 256 bytes lie inside loaded sections: the eight section tails (already
  listed in T22 r2) and 88 section-1 interior runs of 256 bytes. The longest run is 140 bytes in section 2 and 52 in
  section 7.
- `STATIC`: start literals sit at the three runs big enough for the low code estimate:
  - section 1 `0x6031e910`: exclusive ceiling of an 8-byte scan at `0x6031bddf`;
  - section 10 `0x61aa42f0`: exclusive ceiling of an 8-byte scan at `0x61a567f3`;
  - section 4 `0x60a8f088`: constructor pointer load at `0x60215405`, behind a zero count on the shown path.
  The section-9 tail has a similar load at `0x60215444`. Alternate entries to those loads are open.
- `STATIC`: the minimum distance from the nine section-2/4 hook sites to any such run is 898,063 bytes (`0x609b3c79` →
  `0x60a8f088`). Only the five-byte REL32 `jmp` reaches. It fits:
  - the display, pose and size call sites as they stand;
  - the established 5-, 6- and 7-byte spans at the menu getter, menu setter and default writer.
  It does not fit the first instruction of the mapped getter, the index getter or the section-4 writer.
- `STATIC`, for key-8 scans of the stock array with the three decoded walkers (first match, bounded by the slot count;
  walk-3 has a count-one shortcut): `0x216` first matches index 62, and a scan that reaches index 151 has already
  compared index 62. Index 151 cannot be selected for `0x216` by those walkers. `0x216` is the only duplicated key in
  the 416-record array.
- `STATIC`: the upper loader reads dest and source and dispatches mode `0x10200` to the `0x200` arm. The named copy
  loops move bytes unchanged.

## Sol's corrections, recorded here (the run files are not edited)

1. **Space.** The run count is 96 and the interior count 88, and T22 already listed the section-1 and section-4 tails.
   The 68 hits in `[0x6023801e, 0x6023811e)` are words pointing into the interval, not repeated instruction bytes. The
   label "covered by a copy only" goes beyond the search, which had no computed-range, clear, checksum or DMA analysis.
2. **Binding.** The caller census is wrong at `0x612862cd` (D0 from `(A0)`) and `0x61287494` (D0 from the stack), so
   the "seven non-immediate keys" count is not established. The 451 other `*24` hits, stride and shift/add indexing are
   unbounded. A path that returns index 62 for `0x216` remains open.
3. **Loader.**
   - The word2-like load at `0x60035ece` belongs to `FUN_60035dc8`.
   - The controller inventory omits `FUN_60022224`, `FUN_600223b3` (flash write and bad-block handling, per strings)
     and `FUN_60022e48`.
   - Absent constants do not prove there is no CRC.
   - The indirect jump at `0x6006933f` is missing from the stop accounting.
   - Absence of a software transform is not established beyond the named copy loops.
4. **Records.** The Ghidra launcher hash and the project or language snapshot are not recorded.

## Why no correction round (`INFERRED`, Opus)

Every correction narrows or bounds a claim. None would reverse the direction of the result:
- no code home is established;
- the `0x216` binding home is open;
- the section-7 question is open.

Each of these closes only with evidence a static pass cannot give: Q6 (secondary-CPU or DMA use of a tail), the
runtime readers of the binding array, and the controller's effect on the copied bytes. A correction round would cost
another Grok and Sol cycle for a result that still ends in "open; hardware or emulator evidence needed". The useful
static leads are recorded above for the native-build stage.

## What this settles (`INFERRED`, Opus)

- **Native packaging is blocked on hardware-side evidence, not on more static reading.** No measured run is shown to
  be unused. The REL32 reach and byte-fit facts are established for when a home is found.
- **For the owner:** nothing here needs a decision now. Before any native build, a hardware plan must include:
  - Q6 evidence for the chosen space;
  - physical reset order (T22);
  - a section-7 loader check.
  That plan comes to the owner for approval.
- **Offline work left on packaging:** the native lifecycle inventory (T22 correction items 1–3). It does not depend on
  the hardware answers and can run when useful.
