# Candidate editor ids

STATIC. No editor id has the generic-chooser handler and also lacks a record in the 416.

The handler is binding word +12, not the editor id (`work/out/dispatch.md`). `0x1E6`'s runtime record keeps +12 = `0x42`, and `0x42` is the only key whose handler is `FUN_611f7ee1` at `0x611f7ee1`.

## Ids that do select that handler

97 records in the 416 have +12 = `0x42` (96 distinct editor ids). One id is stored twice: `0x216` at indices 62 and 151, both with +12 `0x42`. The first match wins; both select the same handler. Sample of the set, from `work/out/bind-keys.txt` line 136: `0x216`, `0x1b7`–`0x1bd`. The AF editors `0x1e3`, `0x1e5` and `0x1e8` are in it (`bind-keys.txt` lines 193–196). `0x1e7` is not: its +12 is `0x8a`, handler `FUN_6120a7ee` (line 190).

Every one of these ids has a stock record, so the question excludes them. The lookup returns that stock record before the link driver's appended record, which is why `0x1E5` and `0x1E8` opened their own settings.

## Ids with no stock record

Absent from the 416 in `0x1c0`..`0x280` (`bind-keys.txt` line 200):

`0x1e6`, `0x20a`, `0x20b`, `0x20c`, `0x20d`, `0x20e`, `0x20f`, `0x257`, `0x258`, `0x259`.

None of them is the editor-id word of a stock action record of the page-27 shape (key 1, subkey 0, handler 0, first word 8, tail 0). The scan counted those records at zero for each id (`bind-keys.txt` lines 202–211). A raw count of the 32-bit value is not evidence of use: `0x257` occurs 1023 times.

These ids have no +12, so they have no stock dispatch entry. Under the row driver the appended record keeps the template's +12 = `0x54`, handler `FUN_61205433`, which is not `FUN_611f7ee1`.

`0x1e6` is the exception at runtime. The zone harness appends a +12 = `0x42` record for it ahead of the link record (`session_v6dev.mjs` lines 378–381, directory count then raised to 418). The lookup returns the zone record. It is not free for this row.

Other code uses some of the same integers for other purposes. `FUN_612970e8(0x20a, ...)` and `FUN_612d719f(0x20a, ...)` occur in several functions under `ref/analysis/decompiled-main/functions/`. `FUN_612970e8(0x20c, 3000)` is in `61273df2.c`. `FUN_60b081c0(0x20f)` is in `60b959b6.c`. The names at `0x61340a28` and `0x61340a4b` are `OLY_GRIP2_JOYSTICK_LONG_LEFTUP_KEY` (`0x20a`) and `OLY_GRIP2_JOYSTICK_LONG_RIGHTUP_KEY` (`0x20b`). Those are not the page-27 editor dispatch. They do mean the integers are not otherwise unused.

## The list the question asks for

Empty. No editor id both selects `FUN_611f7ee1` and has no record among the 416.
