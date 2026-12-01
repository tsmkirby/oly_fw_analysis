# T22 decision (Opus)

**Verdict: CLOSED, REJECT on the record (after the one allowed correction round). The findings below were confirmed by
Sol and are established; the inventory and the code budget stay incomplete and move to a later task.** Date: 2026-12-01.

Run 1 `run-20261130-184036` (static): REJECT in `run-20261130-221205-review`. Correction run `run-20261201-005434`
(static, no emulator, no Ghidra): REJECT in `run-20261201-023634-review` (gpt-6.2-sol, model verified; all 57 entries,
the brief hash and byte lengths matching; isolation clean). Claims 1–8 are CONFIRMED; claims 9 and 10 are OVERSTATED
(incomplete lifecycle and a subtotal error), not wrong in direction.

Round 1's review recorded one isolation violation. It was the coordinator writing T21's `decision.md` during that
review, not Sol (`run-20261130-221205-review/NOTE-ISOLATION.txt`).

## Established (CONFIRMED by Sol)

- `STATIC`: neither decoded input contains `olycompress`. Section word2 is 1 for sections 6 and 7 only.
- `STATIC`: the T8 and T6 overlays are the same 3,262 rows. Two rows propose the stock byte (`0x6031ecbd`,
  `0x60a8f719`), so 3,260 bytes change. Sources: Z 368, central-edge 2,161, new 718, profile-read 15.
- `STATIC`: there are three installer baselines, kept distinct:
  - the 3,617-row `proposed-changed-bytes.csv`;
  - the stage-0 exact 3,612-row proposal;
  - the superseded 174-byte consolidated installer.
  The current body is the 66-byte ENSURE plus the 105-byte IRQ installer.
- `STATIC`: overlap with the overlay. Against the 3,617-row CSV: 3,214 shared addresses, 925 with a different proposed
  byte. Against the 3,612-row CSV: 3,208 shared, 888 different. Z: 349 shared and 182 different against each.
- `STATIC`: at `0x60a8f70b` the overlays propose `99` and both archives `9f` (immediate `0x99a1` against `0x9fa1`, the
  high byte). Run 1's `a1` reading was wrong.
- `STATIC`: free stock-`ff` bytes per placement:
  - section-1 run `[0x6031e910, 0x6031f000)`: 468 (overlay), 114 (archive), 70 (union);
  - section-4 run `[0x60a8f088, 0x60a8f800)`: 61, 62 and 61, the largest window being `[0x60a8f7d5, 0x60a8f800)`, 43
    bytes.
  The overlay's 336-byte window leaves 264 contiguous bytes after the 72-byte mirror and MODE reservation. These counts
  show CSV occupancy only, not ownership.
- `STATIC`: Z's 368 bytes break down as 4 + 8 + 72 + 36 + 20 + 72 + 36 + 120. The eight node bytes at `0x6031e9b8` are
  central-edge zero rows that the session replaces at run time, not Z.
- `STATIC`: run 11 does not hook T4's default-writer site `0x604193ca`. It tests return `0x604193c7` inside the setter
  hook. The 5-, 6- and 7-byte menu sites are counted; the other displaced lengths are open.

## Sol's open corrections, recorded here (the run files are not edited)

1. **Inventory gaps.**
   - R17 needs a row of its own, with both display sites.
   - R12 and R15 need the converter entry and return latch, the four getter answers, and the stock writer's ten-byte
     publication and release handoff.
   - R18 needs the stock pose word and both link reads.
2. **Lifecycle and size.**
   - The initial post-boot load and its arming conditions are missing, as are the conditions on the deferred store and
     reload.
   - The five stock dwords and two carried dwords are distinct state, plus the profile snapshot and lifecycle flags.
   - The pose predicate needs its active-pose or reset-value condition.
   - The face-helper subtotal is wrong: excluding both the helper and the cache allowance gives
     **814 / 1,206 / 1,648** bytes (low / mid / high). This is an incomplete sketch; publication and lifecycle code
     are not included.
3. **The reset-head copy belongs in the layout.**
   - That covers `[0x60357000, 0x60387094)`, with the stock face-table dependency and zero CSV rows.
   - The reserved intervals (installer body, mirror, MODE) must carry through placement.
   - For each consumer, three events establish order: the publication write, the section-ready or rebuild event, and
     the first read. A hook-point hit alone does not; stage 0's installer deferred until section 7 was ready.
4. **Records.** The round overwrote `work/scripts/write_manifest.py`, contrary to the round-2 preservation rule.
   Run 1's copy is in the archive. The manifest needs the round-2 generator's hash.

## What this settles (`INFERRED`, Opus)

- **A native image cannot be built from the current records.** The prototype overlay and the archived installer
  conflict as drawn (888–925 differing proposals at shared addresses). The added code (roughly 0.8–1.6 KB in an
  incomplete sketch, plus lifecycle) has no established home. None of the measured tails is shown to be free. None
  alone holds the high estimate.
- **This does not block the emulator prototype or the owner decisions.** The behaviour design points and the
  cursor-editor gate are independent of packaging. Packaging is the next body of offline work before any hardware
  plan. It needs these items:
  - a complete native-responsibility inventory with lifecycle;
  - reference checks on the candidate tails (sections 10, 5, 3, 8, 9);
  - the `0x216` reader search;
  - the bounded flash-callee walk for mode `0x10200`.
- **Hardware-only questions** remain: physical reset order per consumer, section-7 loader behaviour, and Q6
  secondary-CPU/DMA ownership of the tails. These go into any future hardware plan, with owner approval.
