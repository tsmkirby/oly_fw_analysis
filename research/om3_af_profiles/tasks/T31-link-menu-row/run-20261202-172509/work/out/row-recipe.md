# Q1. The AF Target Mode row, as the T8 overlay and the run-11 harness build it

STATIC, from `overlay-combined-t8.csv` applied to `inputs/00_0100_50000020.decoded.bin`, and from `session_v5.mjs` and `afon_hooks_v14.mjs`. The combined CSV has 3262 data rows in 171 ranges and 0 stock mismatches (`work/out/static-scan.txt` lines 2–4). Most of those ranges are the AF-ON behaviour overlay. The ranges below are the ones that make the row. Confirms `design/T3i-design.md`. English strings are the E147 table `OlympusLanguage_enutft`, record 5 of resource 0101 (`work/out/strings-verified.txt`). The naive string walk inside `static-scan.txt` is not that table and is not used for text.

UI id `0x3D6F`. English label `0x0DD2` is `@A040@AF Target Mode`. English help `0x01A8` is `Choose the AF target area.` (`strings-verified.txt` lines 10–11).

## Overlay bytes

| address | size | role |
| --- | ---: | --- |
| `0x6031E928..0x6031E978` | 80 | Relocated source-id list and the first two rows. Bytes `6a 08 6b 08 6f 3d 00 00` are u16 `0x086A`, `0x086B`, `0x3D6F`, and a zero pad. Row 0 at `0x6031E930` is the stock 2154 copy (id `0x086A`, kind 12, label `0x06B1`, options `0x6158BA04`, count 2). Row 1 at `0x6031E954` is the stock 2155 copy (id `0x086B`, kind 12, label `0x282C`, same options, count 2). One CSV range, source Z, "prerequisite T3a section-1 tail". |
| `0x6031E978..0x6031E99C` | 36 | The AF Target Mode row. id `0x3D6F`, kind 4, label `0x0DD2`, viewer `0x6158AEB4` at +8 and again at +24, options `0x6158BA1C`, count 10, alternate pointer 0, alternate count 0. Raw `6f3d00000400d20db4ae58611cba58610a00000000000000b4ae58610000000000000000`. |
| `0x6031E9A0..0x6031E9B4` | 20 | Descriptor clone of UI 238. Stock UI 238 at `0x606200E4` is `ee008000b1786160000000000a00010000010000` (`donor.txt`). The clone is the same 20 bytes with the id halfword changed to `0x3D6F`: `6f3d8000b1786160000000000a00010000010000`. Flags `0x80`, value table `0x606178B1`, second pointer 0, count 10, stride 1, type byte at +0x11 is 1. Value bytes `00 01 02 03 05 0a 06 07 08 09`. |
| `0x6031EA00..0x6031EA48` | 72 | Action table, three 24-byte records. `[0]` UI `0x086A` editor `0x1E3`. `[1]` UI `0x086B` editor `0x1E4`. `[2]` at `0x6031EA30` UI `0x3D6F` editor `0x1E6`. Shape, from the bytes: u32 1, u32 UI id, u32 0, u32 8, u32 editor id, u32 0. |
| `0x6031EA48..0x6031EA6C` | 36 | Private face record. The CSV splits it 16+4+16 because +0x10 is the help pointer. Key `0x2D`, count 10, face list `0x6158BA1C`, help `0x6031EA6C`. |
| `0x6031EA6C..0x6031EAE4` | 120 | Ten kind-4 help records, text `0x01A8`, extra `0x61574870`, values in UI-238 order 0, 1, 2, 3, 5, 10, 6, 7, 8, 9. |

Those six ranges are 80+36+20+72+36+120 = 364 bytes. `static-scan.txt` lines 7–15 and 214–235.

Not the row, and not free space:

- `0x6031E920..0x6031E924` (4) is the T3a tail and `0x6031E925..0x6031E928` (3) is a central-edge byte. The image byte at `0x6031E920` is the profile default, not a menu field (`T3i-design.md` line 3).
- `0x6031E99C..0x6031E9A0` is 4 bytes of stock `FF`, not in the overlay (`static-scan.txt` line 239).
- `0x6031E9B4..0x6031EA00` is 76 bytes of central-edge zeros. The runtime hash node is written at `0x6031E9B8`, on top of those zeros.

`0x3D6F` occurs as an overlay halfword at `0x6031E92C`, `0x6031E978`, `0x6031E9A0`, and `0x6031EA34`. `0x3D70` occurs in the overlay nowhere (`static-scan.txt` lines 782–783).

The zone face list `0x6158BA1C` is ten kind-12 records, values 0, 2, 1, 5, 3, 10, 6, 7, 8, 9 (`donor.txt` lines 35–45). Kind 12 is a glyph, not an English sentence. The priority list `0x6158BA04` is two kind-4 records: value 1 string `0x127B` `@A066@ Priority`, value 0 string `0x124F` `@A02F@ Priority` (`donor.txt` lines 32–34, `strings-verified.txt` lines 12–13). Label halfword `0x282C` is past the English table (4848 strings) and is not a decoded sentence (`strings-verified.txt` line 9).

## Runtime redirects

These are writes in `session_v5.mjs` lines 349–378, performed when `candidate` is true, before `drive`. They are not overlay bytes. EMULATOR-ONLY.

| address | size | role |
| --- | ---: | --- |
| `0x6158F0FC` | 4 | Page-27 entry `0x6158F0F8` is id `0x1B`, and +4 is the row pointer. Written to `0x6031E930`. |
| `0x6158F100` | 2 | Count, written 3. Stock count is 2 (`static-scan.txt` line 253). |
| `0x61529CEC` | 4 | Source record `0x61529CE8` +4, written to `0x6031E928`. |
| `0x61529CF0` | 2 | Source count, written 3. Stock count is 2, list `0x61529812` (`static-scan.txt` lines 805–807). |
| `0x6150F5F0` | 4 | Action-table pointer, written to `0x6031EA00`. Stock pointer `0x6150C514`, count 2 (line 804). |
| `0x6150F5F4` | 4 | Action count, written 3. |
| `0x60320000` | 10008 | Copy of the 416 binding records at `0x615C540C` (24 bytes each) plus one 24-byte record: editor `0x1E6`, UI `0x3D6F`, face key `0x2D`, cloned from the 2154 record at `0x615C5E14`. |
| `0x615CC938` | 4 | Binding directory `0x615CC934` +4, pointed at `0x60320000`. |
| `0x615CC93C` | 2 | Directory count, written 417. Stock count 416 (`static-scan.txt` line 324: `a001` = 416). `FUN_6124f4e5` walks that count (`6124f4e5.c` lines 28–37). The cap of 14 is on directory entries (`6124f4e5.c` line 26), not on records. |
| `0x6031E9B8` | 8 | Hash node: descriptor pointer `0x6031E9A0`, next = previous bucket head. |
| `0x62A84B2C` | 4 | Bucket `0x62A84970 + (0x3D6F & 0x7F) * 4`. The node is prepended. |

`0x1E6` is absent from the stock 416 binding records (`static-scan.txt` line 322). `0x1E3` (UI `0x086A`, face key `0x2D`) and `0x1E4` (UI `0x086B`, face key `0x2E`) are present at `0x615C5E14` and `0x615C5E2C` (lines 267–268).

## Hash registration

`FUN_60405865` clears 128 buckets at `0x62A84970` and then chains exactly `0x6B0` (1712) descriptors from `0x6061912C`, stride 20, into nodes at `0x62A84B70` (`60405865.c` lines 14–43). There is no spare ROM node. `FUN_604058bc` walks one bucket until null and matches the id halfword (`604058bc.c` lines 10–18). No length cap. The `0x3D6F` descriptor is not one of the 1712 (`static-scan.txt` line 257). Its node is the runtime prepend above. Bucket `0x6F` holds 12 ROM descriptors. The fullest bucket holds 19. No bucket is empty (line 258).

## Faces and help

The row's option pointer is `0x6158BA1C`, count 10. The chooser reads the face record, not the row's alternate list (`T3i-design.md` lines 27–29). The private face at `0x6031EA48` points its list at `0x6158BA1C` and its help at `0x6031EA6C`. The hook at `0x611F7F42` (`session_v5.mjs` lines 370–378) passes through always, and when the parent halfword at `(A3+0x998)+0x54` equals `0x3D6F` it writes `0x6031EA48` through `A0`.

## Value routing

The menu UI id is answered in `session_v5.mjs`, not in `afon_hooks_v14.mjs`.

`session_v5.mjs` lines 352–358, each labelled EMULATOR-ONLY, and only when `D0`'s low halfword is `0x3D6F`. Any other id passes through.

| hook | address | answer for `0x3D6F` |
| --- | --- | --- |
| value getter | `0x6041931E` | the byte at `0xA031E920` |
| setter | `0x6041937F` | writes `D1`'s low byte to `0xA031E920` and `0x6031E920`, returns 0 |
| mapped getter | `0x60419446` | `0xA70F` |
| index getter | `0x60419696` | 0 |

`afon_hooks_v14.mjs` does not test `0x3D6F`. Its settings getter is `0x60063380` and its setter is `0x60063431` (lines 43–44). When that setter sees key `0x99A1` index 0 or 1, it also writes the byte to `0xA031E920` and `0x6031E920` (lines 574–576). `storeProfile` (lines 379–396) encodes with `codec_v3.mjs` (import at line 41, `VERSION` 3 at `codec_v3.mjs` line 16) into the 13 unnamed `0x5B82` cells. `real_v24.mjs` line 283 calls `installCombined` when the plan's hook flag is set. That is the profile store. It is not the menu row's UI-id branch.

Session 01 read the three hooks back after the candidate redirects (`work/out/page27-obs.json`, step `ui-probe` in `01-stdout.txt`): for `0x3D6F`, mapped `0xA70F`, index 0, value 0. For `0x3D70` and `0x3D71`, mapped 0, index 0, value 0. The existing branch does not answer `0x3D70`.
