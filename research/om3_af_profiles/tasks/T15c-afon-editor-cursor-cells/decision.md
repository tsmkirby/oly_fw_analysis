# T15c decision (Opus)

**ACCEPTED-WITH-CORRECTIONS.**
- **The review.** Sol's review is `run-20261125-184448-review` (ACCEPT-WITH-CORRECTIONS, six corrections), on Grok's
  run `run-20261125-175153`.
- **The process cap.** Four counted emulator starts, within the cap of five. Sol could support this only from the
  supplied record: there is no exhaustive ledger of process starts.
- **No correction round.** The corrections are wording, scope and validation items, and they are applied below. The
  fix is designed by Opus. Grok's §6 claim 15 ("leave 163 and 240 unrestored") is not adopted: Sol rated it WRONG for
  a complete stock-cell fix.

**Adopted.** Each item is `OBSERVED-EMU` from the four observation sessions unless labelled otherwise, and each was
independently checked by Sol from the records.
1. **The first entry (v14).** At the first AF-ON entry of `zcand`, `candidate` and `p-a-save`, the cells are at stock:
   - `0x8b54[1338]`, `[1646]` and `[1648]` are 526;
   - `[163]` and `[240]` are 2.

   These equal the mirror's bank values.
2. **Later entries (v14).** Each position cell equals its own bank's mirror position:
   - 1338 for bank 0 (landscape);
   - 1646 for bank 2 (EXIF 8);
   - 1648 for bank 4 (EXIF 6).

   `163` and `240` equal the edited bank's zone, except at `zcand-enter-z5`, where `163=0` but `240` is still 10 (a
   lag).
3. **The writes while MODE is 1.**
   - **Positions.** A move writes the one position index of the pose being edited.
   - **The zone dial** (landscape only) requests setter writes of 163 and 240. An unchanged value need not produce a
     store.
   - **The setter.** It compare-loads the old cell at `0x60063511`, then stores at `0x60063519`/`0x6006351b`.

   This compare-load is not shown to initialize the cursor.
4. **Identities** (`STATIC`). 163 is `MODE_AF_AREA_TYPE` (live `0x99a1[0]`, M offset 205488). 240 is
   `MODE_AF_AREA_TYPE_SAVE` (live `0x90d1[0]`, M offset 205796). Both are written by boot initialization and by the
   zone dial while MODE is 1, and by no traced native write while MODE is 0. Both are 2 in the run-1 `p-a-save` and
   K2 stores, which is why run 1 did not see them.
5. **The v15 divergence, in order.**
   1. The first differing cell is at `zcand-zone-z0-up` (v14 409, v15 526 after the restore).
   2. The first differing entry is `zcand-enter-z1`.
   3. The first mirror divergence is `zcand-z4-dial`: there is no setter request for 1338 there, and the getter of
      1338 returns 526 in v15 and 58 in v14.
   4. The first published-target divergence is `zcand-z5-af-down`: `[14,2,…]` encodes position 526, not 14.

   The up-key results of z0–z3 (409, then 292, 175 and 58) did not depend on the cell. The path from the getter to
   the mirror at the z4 dial is `INFERRED`. This refines `decision-run2.md` §Cause: the restore did not make the
   up-key sequence restart from 526. It changed the value the z4 dial copied into bank 0's mirror position.

**The fix decided (Opus), as hook v12 (T15 v16):**
- **At the editor entry** (`noteEntry`, after the stock snapshot of the whole working copy):
  - seed 1338, 1646 and 1648 from the mirror positions of banks 0, 2 and 4. An unset position (`0xFFFF`) is not
    seeded.
  - write 163 and 240 back to their values at the last AF-ON exit, if there was one (the carry). This keeps their
    distinct values, including the observed 240 lag. Seeding them from the mirror zone would lose it.
- **At the editor exit only** (`leave`): record the carry, then restore all five cells, on both aliases, to the stock
  snapshot taken before that entry. The value is not hard-coded 526.
- **The rest.** Report the other working-copy differences that remain after `restoreLeaks`.

**Validation required of the run** (Sol correction 5; these are future tests, not completed validation):
- all nine accepted sessions with their existing checks, including the run-4 regression;
- all poses and exit paths, and both aliases (the seed and restore rows);
- the full M comparison of `p-a-save` against K2, which covers offsets 205488, 205796, 210188, 211420 and 211428;
- a changed-zone save: `p-b-save`'s store is now compared with K2 too;
- reload of A and B.

**Next.** T15 v16: code review, then run 3.
