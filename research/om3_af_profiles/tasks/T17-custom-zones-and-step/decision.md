# T17 decision (Opus)

**Verdict: ACCEPTED-WITH-CORRECTIONS (emulator).** Date: 2026-11-30.
Correction run `run-20261130-052016` was reviewed in `run-20261130-072122-review` (gpt-6.2-sol, model verified):
ACCEPT-WITH-CORRECTIONS, all manifest hashes matching (brief with §4, 2 inputs, 23 sources, 1,782 outputs). Round 1
(`run-20261130-030244`, review `run-20261130-050549-review`) was REJECT; its records are kept unchanged.

## Established (confirmed or supported by Sol)

- `STATIC`: C1–C4 are zone values 6–9 in `0x99a1[0]`/`0x90d1[0]`; sizes `0x1dd1[2–9]`; availability `0x5a11[5–8]`;
  per-zone steps `0x1de1[0–7]`. `0x5871` is **one** bank-7 key (two one-byte cells, live `0x62920be4`), shared by all
  custom zones.
- `STATIC`: codec v3 can store zones 6–9 in every pose, with dimensions and `0x1de1`; it has no availability field and
  no `0x5871` field. The hook passes `0x5a11` and `0x5871` through to live.
- `OBSERVED-EMU`, stock: the dial that first reaches C1 writes `0x5871` to `1,1`; later C2–C4 transitions write no
  step. At `1,1` a move is 39 units vertically and 1 horizontally.
- `OBSERVED-EMU`, candidate: the AF-ON editor moves each custom zone exactly as stock at `1,1`, without changing the
  live zone or position. All four records (CRCs `b255`, `a3c9`, `5bfd`, `4a61`) reopen in later sessions, and the
  AF-ON press publishes the stored position, kind and dimensions, equal to stock's S1-down for the same zone.
- `OBSERVED-EMU`, trial: with the live step forced to `3,3`, the AF-ON C3 target moves 117 per Down and 3 per
  Left/Right. **The AF-ON editor steps by the live shooting step.**
- `OBSERVED-EMU`: selecting C1 in the AF-ON editor writes live `0x5871` from `3,3` to `1,1`, and it stays `1,1`
  after exit. Stock's dial to C1 makes the same write.
- `OBSERVED-EMU`: a stock C3 size edit (menu `0x0b02`, `0x1dd1[6–7]` = 19, 27) leaves the stored AF-ON record
  unchanged, and the next AF-ON press still publishes 3×3. **The profile keeps the size captured when it was saved.**

## Sol's corrections, recorded here (the run files are not edited)

1. Claim 16 / `zones.md`: the stock comparison is against stock's **S1-down** consumer bytes (`05-stock/samples.jsonl`,
   `c6`–`c9-s1-down`). Stock S1-up keeps those bytes; candidate AF-up restores the pre-press S1 record. In the reopens,
   live position is 526 (C1, C2, C4) and 58 (post-size C3); the live step is `3,3` in all four.
2. Claims 12–13: the 117-unit delta is observed on **Down** (526→643). Up went 19→526, and where its starting position
   came from is unresolved. "No getter returned 643" applies to **captured** returns only. The run-1 trial's reason
   string says C3 though its recorded zone is C2.
3. `work/out/r2/setup-writes.md` lists only the two direct setting calls. The inherited `session_v5.mjs` §H
   construction writes (descriptor, binding, table and directory redirects, lookup buckets) also apply. These are the
   accepted T15 stock-control construction. R2 start 01 ended at `menu-tab missing` before the checkbox selection.

## Design points this leaves (`INFERRED`, Opus; for the feature, not decided here)

1. **The step.** The AF-ON editor steps by the live `0x5871`, which the profile does not store. Selecting C1 in the
   AF-ON editor also changes the shooting step to `1,1`, as stock's own dial does. **Recommendation:** follow the
   shooting setting, as now. It matches how the stock editor behaves, the side effect equals stock's, and it adds no
   codec field. Storing the step would need a new field and would change the shooting setting's meaning.
2. **The size.** The profile keeps the custom size captured at save; a later stock size edit does not reach it.
   **Recommendation:** keep the captured size. The AF-ON profile is meant to be independent of the shooting
   setting, and the record stays internally consistent. Document this behaviour for users ("resize C1–C4 inside the
   AF-ON editor").
3. **Availability.** It stays the live `0x5a11` row: if the user disables a custom zone that the profile uses, the
   profile still holds it. What the press does then was not tested. This is a follow-up item.

These are behaviour choices within the accepted design; none blocks the remaining work, and none needs the owner
before hardware. They go to the owner with the pre-hardware summary.

## Open

- The source of the editor's starting position on the first C3 Up of the step trial.
- The press with a profile zone whose availability bit is off.
- Direct entry into C2–C4 from other starting states (the step write was measured only on the dial route through C1).
