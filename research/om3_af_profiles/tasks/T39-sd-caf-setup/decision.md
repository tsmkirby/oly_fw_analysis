# T39 decision (Opus)

**Verdict: CLOSED, ACCEPT-WITH-CORRECTIONS. Corrections are recorded here, not re-run. The R12 setup is the stock-menu
sequence, built into the v29 harness with corrections 3's requirements.** Date: 2026-12-05.

Run `run-20261205-173010` was reviewed in `run-20261205-181512-review` (gpt-6.2-sol, model verified).

## Established (Sol: supported, with the scoping below)

- **Subject Detect.** `0x1e71[0]` is `MODE_SUBJECT_DETECT` (id 1712). Human is value 6 and the first non-Off class in
  the grid. On a blank boot it is 0.
- **AF mode.** Key `0xc021` holds the AF-mode bytes. The stills shooting indicator follows index 2 (UI 536).
  Choosing C-AF in the stock menu leaves `0xc021[0] = 2`, `0xc021[2] = 2`, public 25 = 1 and public 536 = 1. On a
  blank boot these read 1, 1, 2 and 2, which is MF.
- **Direct writes.** The setter path is not equivalent to the menu across a later Human commit. After a setter-only
  C-AF, the Human commit put the boot AF-mode bytes back; after a menu C-AF it did not.
- **Not checks.** `0x90a1` and public 2154/2155 stay `[1, 1]` at Off and at Human, so they are not a subject check.

## Sol's corrections, recorded here

1. **Claims 2, 8 and 9.**
   - Record addresses and page counts are as Sol corrected.
   - Public enum values, observed raw values and unverified storage mappings are distinct.
   - The primary-bank AF mapping is earlier research.
2. **Claims 11 and 12** are limited to the comparison made.
   - The reset across the Human commit is the decisive difference.
   - The "separate copy" explanation is inferred.
   - No minimum sequence is claimed.
   - The all-direct C-AF plus Human endpoint and the producer state were not measured.
3. **R12 setup, as built:**
   - preconditions: blank stills screen, landscape bank, lever 0;
   - navigation by visible rows (`@A02C@AF Mode`, not `@A027@`; `Subject Detection`);
   - both confirmation budget overrides documented;
   - both commits required to complete;
   - in each arm (candidate and stock control), immediately before the action, assert `0xc021[0] = 2`,
     `0xc021[2] = 2`, public 25 = 1, public 536 = 1, `0x1e71[0] = 6` and public 1712 = 6;
   - the T15 `0x1e71[0] === 0` invariant is relaxed for R12 sessions only, and recorded;
   - the verification recipe is inferred from the observed snapshots;
   - the producer comparison stays a separate R12 requirement.
4. **External gate.** The summary should include the pinned OM-Emu findings and their body-specific limits. The
   manifest should list the external files consulted and the emulator imports (`player.mjs`, `menuwalk.mjs`). The
   manifest's own hash is recorded by the audit.
