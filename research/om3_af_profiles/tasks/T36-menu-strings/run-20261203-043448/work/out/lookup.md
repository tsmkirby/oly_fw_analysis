# String lookup

Labels in this file: `STATIC`, `OBSERVED-EMU`, `INFERRED`.

## The function

`FUN_610f56a6` (`GetString`, runtime `0x610f56a6`, 23 bytes) turns a string id into a pointer. `STATIC`. The decompile is `*(u32 *)((id & 0xffff) * 4 + (&DAT_603794a0)[FUN_610f56bd() & 0xff])`. `FUN_610f56bd` returns the byte at `0x6036f980`. There is no compare against a count.

The bytes at `0x610f56a6` are `82 cd 16 00 00 00 14 54 fc dc a0 94 37 60 f3 80 1e 56 f3 88 df 80 08`. The immediate `a0 94 37 60` is `0x603794a0`. The next function, 9 bytes `fc a8 80 f9 36 60 de 00 00`, holds `0x6036f980`. `work/out/static-tail.txt` lines 64–65.

The paint that served the row label, the page title, and the help sentence is `FUN_610e1bc4`. `OBSERVED-EMU` and `STATIC`. On run 02 every watched id returned to `0x610e1cb4`. That is the return of the `DD` at `0x610e1cad`: bytes `dd f9 39 01 00 80 08`, displacement `0x139f9`, target `0x610f56a6` (`work/out/tail-gap.txt` line 2). The decompile stores that return address and calls `FUN_610f56a6(*(u16 *)(widget + 0x82))` when the word at `widget + 0x9c` is 0, and otherwise uses the pointer at `widget + 0x9c` (`ref/analysis/decompiled-main/functions/610e1bc4.c` lines 110–117).

`DrawTextById` (`FUN_610eaf25`, `0x610eaf25`, 24 bytes, its own call to `GetString` at `0x610eaf29`) received 0 calls in both sessions (`work/out/cmd/02-stdout.txt` line 42, `work/out/cmd/01-stdout.txt` line 44). The gear-menu range `0x611c0000`–`0x61230000` has 0 direct calls to it and 7 direct calls to `GetString`, in `FUN_611faf0d`, `FUN_6120247d`, and `FUN_61202825` (`work/out/static-scan.txt` lines 143–176). Those three did not produce `0x0dd2` or `0x01a8` on these screens.

How the id reaches the widget, `STATIC`. Kind 4 is applied by `FUN_6128b0fd` → `FUN_6128ab86` → `FUN_610e1694`. The last has one caller, `0x6128ab96` (`work/out/static-calls.txt` lines 43–47). `FUN_610e1694` stores the id at `widget + 0x82` and, when `widget + 0x9c` is already a pointer, frees it and stores 0 (`ref/analysis/decompiled-main/functions/610e1694.c` lines 11–18). `FUN_611c782f` (203 callers) is the label decoder; `FUN_611c7785` (197 callers) is the stride-12 list matcher used for help and option lists (`work/out/static-calls.txt` lines 48–90). The v29 overlay writes the ids directly: row kind `4` and label `0x0dd2` at row+4 and row+6 (`work/scripts/session_v6.mjs` lines 206–208), and ten help records of kind `4`, text `0x01a8`, stride 12, at `0x6031ea6c` (lines 74–83 and 235–239).

`FUN_610cb9e2` also calls `GetString`, after refusing id 0, an id already at `widget + 0x8c`, or an id greater than the word at `0x6037949c`. It has 0 direct `CD`/`DD` callers (`work/out/static-calls.txt` line 42). Its address is stored as data. The observed painter does not go through it.

## Table and block

The strings live in OE block flags `0x0101`. `STATIC`. The unpacked body is `om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin`, 60,817,344 bytes. `0106` (`inputs/02_0106_458c0020.decoded.bin`) has no `OlympusLanguage_` tag and none of the owner needles (`work/out/static-scan.txt` lines 85–90).

The loader `FUN_601d6ef3` names slot `0xa5125600` and accepts a size that is non-zero and below `0x5fc01` (`ref/analysis/decompiled-main/functions/601d6ef3.c` lines 29–35). The slot immediate is at `0x601d6f57`, limit immediate `0x5fc00` (`work/out/static-scan.txt` line 180). The font slot beside it is `0xa505d600`, limit `0xc7c00`, at `0x601d6cf5`. `FUN_60070fd4` is the address normalizer both sites call. It is not a copy of the string bytes and it holds no checksum loop.

Language selection is the map at `0x61600e54`: `{u32 setting, u16 record, u16 0}` until key `0xffff0000`, 18 rows (`work/out/static-scan.txt` lines 110–129). `FUN_6129ff76` walks that map and returns the record halfword. `FUN_6129fe16` stores word 0 of the loaded record at `0x603794a0` and word 1 at `0x603794ec` (`ref/analysis/decompiled-main/functions/6129fe16.c` lines 95–96). Both globals are 0 in the image (`work/out/static-scan.txt` lines 133–136). The loader window does not write `0x6037949c` (`work/out/static-tail.txt` line 72).

English is setting `0x1`, record 5, tag `OlympusLanguage_enutft`. Run 02 had slot byte 0 and base `0xa516c0cc`, which is `0xa5125600 + 0x46acc`, the English pointer array (`work/out/static-scan.txt` line 13, `work/out/lookup-obs.json`). `INFERRED`: the session language is the English record.

## Record format

`STATIC`, English entry 5, size `0x4b800`, count 4848. The same count is the only count across entries 1–18 (`work/out/static-scan.txt` lines 8–28).

- `+0` `u32` `pStringsList`, an absolute address in the `0xa5125600` slot.
- `+4` `u32` `pFontsList`, the address just past the pointer array. Count is `(word1 − word0) / 4`. There is no count field.
- From `+8`, packed UTF-16LE, each string ended by a 16-bit NUL, no internal gaps. Id 0 is the empty string at `+8`. English last string ends at record `0x46aca`. 72 English ids are a single NUL (`work/out/static-scan.txt` lines 43–54).
- Then `u32[4848]` of absolute slot addresses. English array `0x46acc`–`0x4b68c`. 4848 unique pointers.
- Then a 74-byte font descriptor of zeros, a 74-byte name record (`OlympusLanguage_enutft`, size byte 62), and a zero tail. After the two descriptors, English has `0xe0` (224) zero bytes inside the record (`work/out/static-tail.txt` lines 6–16).

The main-image word at `0x6037949c` is initialized to `0x12ef` (4847, the last id). It is referenced as an immediate once, at `0x610cb9f7` inside `FUN_610cb9e2` (`work/out/static-tail.txt` line 59, `work/out/tail-gap.txt` line 3).

## `0x0dd2` and `0x01a8` on the AF Target Mode row

`OBSERVED-EMU`, run 02, `OM_EMU_MODEL=E147`, `node26 work/scripts/t36.mjs 02`, exit 0. The copied session built the row with `candidate`, `help`, and `rowLabel` set, and `linkRow` left false. The driver's hooks are `observe()` on `0x610f56a6` and `0x610eaf25`.

The AF Button page texts were `@A040@AF Target Mode`, `@A066@ Priority`, `@A066@ Priority`, `@A02C@@A065@AF Button` (`work/out/cmd/02-stdout.txt` line 38). The chooser text was `Choose the AF target area.` (line 41). `GetString` ran 170 times. `DrawTextById` ran 0 times.

| id | phase | calls | caller | slot | base | pointer | text |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `0x0dd2` | page | 1 | `0x610e1cb4` | 0 | `0xa516c0cc` | `0xa5152994` | `@A040@AF Target Mode` |
| `0x01a8` | chooser | 1 | `0x610e1cb4` | 0 | `0xa516c0cc` | `0xa5128328` | `Choose the AF target area.` |
| `0x1279` | page and the tab | 5 | `0x610e1cb4` | 0 | `0xa516c0cc` | `0xa516985e` | `@A02C@@A065@AF Button` |

The pointers match the English table (`work/out/static-scan.txt` lines 101–104). The page title and the chooser sentence are the same call site as the row label. The chooser screen's logged text is the help id `0x01a8`; this row has no third id for a chooser title.

The counter field `a8: 6` in the summary counts every watched id other than `0x0dd2`. Five of those six are `0x1279`. The histogram in `work/out/lookup-obs.json` is the per-id record: one `0x0dd2`, one `0x01a8`.

Run 01 is a boundary. The driver stopped on the AF tab and opened Subject Detection (`work/out/cmd/01-stdout.txt` lines 36 and 43, `downs: 0`, highlight `Subject Detection`). `GetString` ran 192 times, `DrawTextById` 0 times, and neither `0x0dd2` nor `0x01a8` was requested.
