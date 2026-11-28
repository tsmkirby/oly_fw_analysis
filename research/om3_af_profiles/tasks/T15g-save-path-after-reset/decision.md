# T15g decision (Opus)

**ACCEPTED-WITH-CORRECTIONS.** Grok's run is `run-20261128-173018`. Sol's review is `run-20261128-184244-review`
(gpt-6.2-sol, model verified), verdict ACCEPT-WITH-CORRECTIONS. All 69 manifest hashes matched. The isolation audit
found no violations. The ledger and session records support four counted emulator starts and one dry import, within
the cap of five.

**Sol's four corrections.** They are recorded here; Grok's files are not edited.
1. **The shell records.** `work/out/cmd/00`–`04-shell.txt` are follow-up records of `$LASTEXITCODE`, written by
   a later `node26 -e`. They are not the launching shell's own transcript, which the brief required. That
   requirement is **unmet**. The records do not rule out an unlogged failed start. The commands, in ledger order
   (`work/out/cmd/ledger.md`), are `00` the dry import (not counted), `01` `pao`, `02` `pk2`, `03` `pas` and
   `04` `trial`, each exit 0. `result.md` §3 lists them in a different order.
2. **The menu's memory.** Observed (`OBSERVED-EMU`):
   - the getter values of settings 1909/1910 (`7/1` at load, `1/1` after the reset's `Yes`, `7/6` after
     `pao-rs-back`);
   - M's digest changes at each posted M save, and E's does not;
   - the next open shows page 6, first row.

   Inferred (`INFERRED`): the close writes the tab/page memory into M. Where the row cursor is stored is unresolved.
3. **The cursor.** The statement that every Left landed on row 0 is qualified: on Image Stabilizer and AF Illuminator
   the walker did not resolve a row cursor, so the cursor location there is undetermined. The raw `place` field does
   not separate the tab column from a page row.
4. **The proposed loop.** It must:
   - check the title after the last press, as well as before each press;
   - fail with an error when the title is not reached;
   - keep the formal `cp1` check.

   The trial compared its arrival with K2 and skipped `cp1`. That the fresh sessions stop on their Left 20 is
   `INFERRED` from their records; only the used-menu path was trialled.

**Adopted.**
1. **The cause** (`OBSERVED-EMU`). The menu reopens on the page where it was last closed.
   - In `p-a-open`, the reset left it on page 6, `Reset/Initialize Settings`. That is five pages from the fresh
     open (`1.Card/Folder/File`), so the 20 blind Left presses end on `7.MF`, the fresh path's 15th press.
   - The K2 and `p-a-save` controls match on all 37 settled save screens.
2. **The fix.** A bounded seek on the page title passed the trial. From the used menu, Left pairs with the old timing
   stop when `pageTitle` is `2.AF`: 25 pairs. The screens from there through `cp4` equal K2's.
3. **Sol's optional variant.** A seek on the exact `Subject Detection` row was not trialled. It is not adopted.

**Decision.** T15 v23 replaces the 20 blind Left pairs in `saveOps` with one `seekTitle` operation:
- Left pairs with the old timing (80 and 450 ms) until `pageTitle` is `2.AF`, at most 40;
- the title is checked before each press and after the last;
- it throws when the title is not reached;
- the `cp1` title check (literal and K2 reference) and `cp2`–`cp4` stay unchanged.

The menu memory is part of the M image. The final store comparison (`judgeStoreCompare`) is not changed by this
decision. If run 7 shows M differences from the menu memory, they go to the owner as an acceptance-rule question.
