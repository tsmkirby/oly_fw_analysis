# T20 registry (questions 1 and 2)

Image: `inputs/00_0100_50000020.decoded.bin`, base `0x60021020`. Width of a key is `(key & 3) || 4` (`FUN_60061333`): low nibble 1 is a byte, 2 is a u16, anything else that survives the mask is a u32. A stock getter that must read a new u16 key needs low nibble 2, so the key is `(slot << 4) | 2`.

The walk script is `work/scripts/registry.mjs`. Its printout is `work/out/registry-data.txt`. Addresses below are from that printout or from `ref/analysis/decompiled-main/all-functions.asm`.

## Record fields

An embedded ROM record is a u16 key, a u16 count, then `count × width` default bytes. The ROM cursor then advances by `(4 + count × width + 3) & ~3` until a zero key. There is no flags field and no version field in the record.

The live registry slot is 8 bytes, indexed by `key >> 4`. Slot B base is `0xA32A990C` (the immediate `-0x5cd566f4`). The slot holds the u16 key, the u16 count, and a u32 data pointer (`FUN_60062536`). `0x5b82` is slot `0x5b8`: ROM record at `0x600e5874`, count 16, width 2, default bytes all zero, live pointer `0x62920ca6`, offset `0x5a6` from the bank-7 base. That matches the T16b live address.

`FUN_600624d3` prefers slot A (`0xA32B190C`) when `DAT_a32a9908` is nonzero and the slot A pointer is nonzero. Boot dispatch parameter 1 is `FUN_600624c3`, which clears that flag, so the walks below use slot B.

## Where the tables are, and what boot does with each

`FUN_60062691` fills the descriptor pool at `0xA32A97C0` (stride `0x1c`, up to 7). The walks are `FUN_6006229b`. Before them, `FUN_6006266e` (`0x600622fa`, count `0x1000`) zeros the data pointer of every slot.

| call | address | stream (A0) | live cursor (A1) | what it is |
| --- | --- | --- | --- | --- |
| 1 | `0x6006230f` | `*(0xa32bb90c)` = `0x60095584` | 0 | 452 embedded records, terminator `0x600b8f50`. Pointers aim at the ROM payload. |
| 2 | `0x60062322` | `0x628d0708` | 0 | Walks the live image of the `0x20000` area. The ROM stream at `0x600bb5ec` is 128 records (terminator `0x600bda6c`). The builder is `FUN_60062ad9`, a merge. |
| 3 | `0x60062335` | `FUN_60060f13(0xa32bb918)` = `0x60095510` | `0x62960708` | 14 records, area `0x38`, id halfword `0x000a`, live base `0x62960700`. |
| 4 | `0x60062347` | `FUN_60060f13(0xa32bb91c)` = `0x600bda78` | `0x628f0708` | 204 records, area `0x30000`, id `0x004c`. This is store E. |
| 5 | `0x6006235a` | `FUN_60060f13(0xa32bb920)` = `0x600e4bec` | `0x62920708` | 1215 records, area `0x40000`, id `0x000c`. This is store M, bank 7. |
| 6 | `0x6006236d` | `0x628cc700` | 0 | RAM copy of the 544-record ROM blob. |

`FUN_60062ac1` (`0x60062ac1`) copies `0x9a4` dwords, which is `0x2690` bytes, from `*(0xa32bb910)` (`0x600b8f54`) to `0x628cc700`. The ROM blob from `0x600b8f54` through the terminator at `0x600bb5e0` is exactly `0x2690` bytes. That copy runs at settings init, so the RAM image is rebuilt from ROM on every boot that reaches it.

After the six calls, `0x60062380` walks the descriptor at `0xa32bb924`. Each record's count is written as 0 and the data pointer is the record itself, advancing 4 bytes, until a zero key.

If the descriptor at `0xa32bb928` is already nonzero, `0x600623d0` calls `FUN_600625d4` (packed records: ROM cursor advances 4, no default payload). `FUN_6006291e` creates that descriptor later: ROM base `DAT_6011fe24`, one source, size `0x80000`, mirror argument `0xa351d280`. `FUN_60070f8e` maps that argument to `0x6351d280`, and `FUN_60060f21` returns live+8, so the value cursor starts at `0x6351d288`. A valid checksum calls `FUN_60062431(10)`, which registers the same way. An invalid checksum calls `FUN_60062a60(10)`, which zeros the packed table. `FUN_600628f3` loads the `0x80000` bytes from flash mode `0x10200` before that check. The bytes at the packed terminator `0x6011ff18` include the ASCII `[prm]fd1_ini`.

`FUN_60063a68` selects the ROM stream by bank id: 2 is the 544-record blob, 3 is the `0x38` area, 4 is the `0x20000` area, 5 is the 452-record ROM table, 6 is E, 7 is M.

## Live layout

For calls 3, 4, and 5 the cursor starts at live+8. Width 2 aligns up to 2 (`FUN_60061352`), width 4 aligns up to 4 (`FUN_60061366`), width 1 does not. Then the cursor adds `count × width`. Offsets are computed from table order and sizes. They are not stored as fixed ROM offsets.

Header of a checksummed area: +0 area id (u16), +2 additive checksum (u16), +4 generation (u32). Values start at +8. `FUN_60062d93` budgets `size − 0xc`.

| area | records | live base | value end | area size | slack after the last value | alignment gaps |
| --- | --- | --- | --- | --- | --- | --- |
| `0x38` | 14 | `0x62960700` | `0x62960724` | `0x38` | 20 (`0x14`) | 2 bytes, 2 gaps |
| E | 204 | `0x628f0700` | `0x629173dd` | `0x30000` | 37667 (`0x9323`) | 25 bytes, 15 gaps |
| M / bank 7 | 1215 | `0x62920700` | `0x62959b65` | `0x40000` | 27547 (`0x6b9b`) | 100 bytes, 85 gaps |

Bank 7's printout has no "gaps ≥ 4 bytes" line. The script prints that line only when a gap is at least 4 (`work/scripts/registry.mjs` lines 143–144), so every bank-7 gap is 1, 2, or 3 bytes. Widths: 939 u8, 241 u16, 35 u32. Payload 234489 bytes. 97 records have a nonzero default. The end `0x62959b65` and the remainder `0x6b9b` match `AFON-MENU-RESEARCH.md` lines 499–500, remeasured here.

fd1, placed with the same align rules from `0x6351d288` over the 59 packed records at `0x6011fe2c` (terminator `0x6011ff18`): live end `0x6359c838`, slack 2632 bytes inside the `0x80000` area. Nominal payload 521640 bytes. The walk that starts on the header halfword `0x0006` stops immediately, because the count is 0.

The `0x20000` area's flat-cursor figure (end `0x628d2934`, slack `0x1ddcc`) is what a value cursor would produce from the ROM stream. Call 2 does not use that cursor. It walks the live image with A1 = 0, and `FUN_60062ad9` merges. That slack figure is not the save layout.

The 452-record table is not a checksummed save image. Its pointers aim at ROM.

Six embedded tables, 2557 distinct slots, 0 collisions. Free slots in 1..4095: 1538. Examples: `0x002`, `0x006`, `0x008`, `0x009`, `0x00a`, `0x00b`, `0x00c`, `0x00d`.

## Save image

`FUN_60061148` takes the live pointer (`FUN_60060f1b`, descriptor+`0x10`) and the descriptor size (`FUN_60060f29`, descriptor+`0x14`), increments the generation (`FUN_6006144c`), recomputes the checksum (`FUN_60061422`), and copies the whole size. `FUN_6006126c` then programs NAND with that size and mode `0x10100`.

OM-Emu `STORE_MIRRORS` (`om-emu/emu/src/lab/menu.mjs` line 105): M is `[A(0xA36FD280), 0x40000]`, E is `[A(0xA377D280), 0x30000]`. The lab's NAND write copies that size from the source into the mirror and into the host file. The tail is inside the saved image. The lab's S-NVRAM file holds M, E, and the SCPU words. It does not hold fd1.

## Question 2: a saved image whose tables differ

`FUN_6006137a` compares the u16 at +0 with the expected area id, then adds every little-endian halfword of the full length. The low 16 bits must be 0. It returns false when the area is valid and true when the id differs or the sum is nonzero. The id is an area id. The load does not read a schema version, a model number, or a per-key generation.

On success, `FUN_600610d2` selects a valid copy (`FUN_60060f69`) and `FUN_6006148f` copies `length/4` dwords of the whole area into live RAM. A raw copy. Keys are not relocated. An image saved by a firmware that appended a key past the old end still loads, and every earlier offset stays where it was, as long as the checksum of the full area matches. The new field is whatever bytes already sit at its computed offset.

On failure for bank 7, `FUN_60063dc0` (flag at request+8) leads to `FUN_60061107` copying the source generation, then `FUN_60062a60(7)` → `FUN_60062d28` → `FUN_60062d93(0x40000)`. That walk copies each ROM default onto its registered key and returns at the zero key (`60062d93.c` lines 25–35 and 58–81). It does not clear the bytes after the last key. The published end `0xa32bf934` is written only on this defaults path, for base `0x62920700`. A successful load does not write it. `FUN_60062fe5` returns that end minus `0x62920700` and calls `FUN_60062d93` first, so it is the debug printer, not the save path.

E uses the same full-area copy and the same checksum, with the failure flag at request+6 (`FUN_60062cc2`).

No key in these tables carries a version or model number that the load compares.
