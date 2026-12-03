# Adding strings, and the search of the ones already there

Labels: `STATIC`, `INFERRED`. No image was modified.

## Free space and the count

The 0101 index is 38 entries of `{u32 address, u32 size, u32 0, u32 0}` in a `0x7e0`-byte area (126 slots). Slots 38–125 are zero (`work/out/tail-gap.txt` lines 4–5). Origin is `0x41ec0020`. Entries 1–18 are the string tables, each count 4848. Entry 19 is not a string table. Consecutive indexed records have gap 0 (`work/out/static-scan.txt` lines 1–28, `work/out/static-tail.txt` lines 31–57). After entry 37 (file `0x9b99e0`) the rest of the file is `0x30465e0` zero bytes (`work/out/tail-gap.txt` line 7).

Inside a string record the bytes from `+8` to the pointer array are packed UTF-16LE with internal gap 0. The pointer array is exact: 4848 unique pointers, no spare slot (`work/out/static-scan.txt` lines 43–54). The count is `(pFontsList − pStringsList) / 4`. The record has no count word.

The zero tail after the two 74-byte font descriptors, still inside the record (`work/out/static-tail.txt` lines 11–30):

| entry | tag | after two descriptors |
| --- | --- | --- |
| 5 | enutft | `0xe0` (224) |
| 8 | fratft | `0xc4` (196) |
| 4 | deutft | `0x88` (136) |
| 15 | rustft | `0x9c` (156) |
| 9 | itatft | `0x60` (96) |
| 14 | ptgtft | `0x60` (96) |
| 11 | nldtft | `0x4c` (76) |
| 18 | thatft | `0x38` (56) |

Owner sizes, UTF-16LE plus the 16-bit NUL (`work/out/static-tail.txt` lines 1–2): label `AF-ON Position Link` is 19 characters, 40 bytes; help `Use the AF target position for AF-ON. AF-ON keeps its own target mode.` is 70 characters, 142 bytes.

An append that keeps every existing string byte in place adds two pointers (8 bytes, which slides the 148-byte font-name block by 8) and writes 182 bytes of UTF-16 in the tail. That is 190 bytes. English has 224, so 34 remain, and `pFontsList` grows by 8 while `pStringsList` stays. French has 6 bytes left on the same arithmetic. German, Russian, Italian, Portuguese, Dutch, and Thai are short of 190. Growing one of those records shifts every later packed record and that record's index address.

The RAM slot limit is `0x5fc00`. The largest tables are German and French, `0x53800`, so the slot has `0xc400` bytes above the largest record (`work/out/static-tail.txt` lines 14 and 19). A record that stays under `0x5fc01` passes the compare in `FUN_601d6ef3`.

The initialized word at `0x6037949c` is `0x12ef`. It is in the main image, not in 0101. `GetString` does not read it. `FUN_610cb9e2` refuses an id greater than it. The painter observed on run 02 calls `GetString` with the id already stored at `widget + 0x82`.

`INFERRED` from the lab source, not from the firmware: `layout()` in `om-emu/emu/src/lab/resources.mjs` (lines 132–142) requires the index length to be `2n+2` and records 1..n to share one count. Thirty-eight entries give n = 18. An added index entry, or an English count of 4850 beside 4848 elsewhere, fails that lab check. `FUN_6129ff76` selects a record by the language map and does not compute n from the index length.

A new index entry in the zero file tail can hold a copy of one language table plus the two strings. String pointers are absolute addresses in the `0xa5125600` slot, so a copied record does not depend on its file address. The language-map halfword for that language would name the new entry. That halfword is in the main image (`0x61600e54`).

Empty English ids (72 of them, each a single NUL) are a different kind of room: two existing pointer slots can be aimed at 182 bytes written in the 224-byte English tail, with no new id and no slide of the font block. Which of those ids are unreferenced was not measured.

## Checksum

`STATIC` of the container code. `readBlock` in `om-emu/emu/src/fw/olyfw.mjs` (lines 72–80) sums the 32-bit little-endian words of the 32-byte head, the descrambled body, and the 32-byte tail, and requires the total to be 0. The unpacked 0101 file in this workspace is the descrambled body (`blockName`, lines 83–85). The head and the tail are not in the workspace, so the fixing word was not recomputed here.

`FUN_601d6ef3` compares the record size with `0x5fc01` and then reads. The function has no payload sum. T26 established the same word-total for a block, with the fixing word at tail offset `0x1c`, and that the listed upper loader has no payload checksum loop (`ref/tasks/T26-image-tail-past-section-10/decision.md` lines 29–32). The same sum covers the main block (flags `0x0100`), 0101, and 0106. A change to the 0101 body needs the 0101 fixing word rebuilt. A change to `0x6037949c`, to the language map, or to a hook in the main image needs the main block's fixing word rebuilt.

## Languages

Eighteen language records, one resident at a time, selected by the setting in the map at `0x61600e54` (`work/out/static-scan.txt` lines 110–129). English is setting `0x1`, record 5. Turkish is present (setting `0x17`, record 16). A string id is resolved only in the resident record. Two new ids need an entry in each language that should show the owner's text. The owner sentences are English.

## Existing strings

`STATIC`. The exact UTF-16 of both owner sentences, of `Position Link`, of `AF-ON Position`, and of `keeps its own` is absent from all 18 records, from 0106, and from the main image (`work/out/static-scan.txt` lines 56–96). `OlympusLanguage_` occurs 18 times in 0101 and zero times in 0106 and the main image.

The English table was decoded (4848 strings) and searched for any two strings that concatenate to either sentence, including a split with a space or CR LF between them. Both searches returned no pair (`work/out/static-scan.txt` lines 57–61). The search stops once it has more than 12 pairs; it found zero, so it walked the table. Three-or-more concatenations were not enumerated. Other languages were not searched for two-part concatenations. `Position Link` and `keeps its own` are absent as substrings of every record, so those pieces are not available to join.

English neighbours, none of which is the owner's text (`work/out/static-scan.txt` lines 65–70 and 98–107):

| id | text |
| --- | --- |
| `0x122a` | `AF-ON` |
| `0x122b` | `C-AF/C-AF+TR` (the placeholder label T31 recorded) |
| `0xda4` | `AF Target Mode` |
| `0xdd2` | `@A040@AF Target Mode` |
| `0xdd3` | the same words with `@A041@` |
| `0xdd4` | the same words with `@A042@` |
| `0xdce` | `@A02C@Orientation Linked @A02F@` |
| `0x1a8` | `Choose the AF target area.` |
| `0x1279` | `@A02C@@A065@AF Button` |
| `0x10de`–`0x10e2`, `0x117a`, `0x126e`, `0x127c` | sentences that contain `target position` |

Kind 4, which the AF Target Mode row and its help records use, renders one id. A longer replacement of a packed string moves every string after it. An empty id is a single NUL, so lengthening it is the same move, or the pointer has to be aimed at bytes that already have room (the tail, above).
