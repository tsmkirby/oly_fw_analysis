# Face table

Labels: `STATIC`, `INFERRED`.

## Base, size, count, search

`STATIC`. The table is at `0x6037bedc`. Each record is `0x24` bytes. The walk accepts `0x60` (96) records and stops at `0x6037cc5c`. The 96 key halfwords are unique and run from 0 through 98. `work/out/static-face.txt` lines 1–4.

The search is a linear compare of the key halfword, not an index. `FUN_611f7f01`:

- `0x611f7f30` `udfu01 0x24,D0` is the stride.
- `0x611f7f35` `add 0x6037bedc,A2` is the base. The immediate's bytes occur once (`static-face.txt` lines 16–18).
- `0x611f7f3b` reads the key and `0x611f7f3d` compares it.
- `0x611f7f47` `cmp 0x60,D2` is the count (`aa 60`). `0x611f7f49` `lcs` keeps the loop while D2 is below `0x60`.

`work/out/listings/611f7f01.txt` lines 20–35. The base and the count are those two immediates. They are not a data pointer and a count word beside the table. The only caller of `FUN_611f7f01` is `FUN_611f7ee1` at `0x611f7ef9` (`work/out/xrefs.txt`). That is the class-`0x42` constructor (`T32`).

A record is:

| offset | field |
| --- | --- |
| +0 | `u16` key |
| +2 | `u16` 0 on the records inspected |
| +4 | `u32` header record. 94 records point at a kind-4 record; two point at a kind-12 record |
| +8 | `u16` count, shared by the face list and the help list |
| +`0xc` | `u32` face list, 12-byte records |
| +`0x10` | `u32` help list, 12-byte records |
| +`0x14` | `u32` copied to the chooser +`0x30` by `0x611f7f6d` |
| +`0x18` .. +`0x20` | 0 on record 0 and record 76 |

Record 0 and record 76 are in `static-face.txt` lines 9–13. The +4 kind histogram is line 21.

The 64 bytes at `0x6037cc5c` are a pointer table: `0x611f844a`, `0x611f84da`, `0x611f81aa`, `0x611f8033`, and further code addresses (`static-face.txt` lines 14–15). An appended 97th record would overwrite that table.

## Holes 48, 49, and 97

`STATIC`. Inside 0..98 the key fields skip 48, 49, and 97 (`static-face.txt` line 3). No record's key is any of those three.

Across the 14 binding arrays at `0x615cc934` (stride 12; word 0 is the directory key, word 1 the records, word 2 the count):

- Every one of the 96 table keys appears as some binding's face key, and every one appears on a binding whose screen class is `0x42`. `work/out/static-extra.txt`.
- 26 binding face keys have no table record: 48, 49, 99, 102–112, 117–119, 121–128, and 139. This is the same count T4 reported.
- Key 48 and key 49 are in that set. A binding can name them, and the walk still matches nothing, because no record has that key.
- Key 97 is in neither the table nor any of the 14 arrays, and it is not a class-`0x42` key.

The holes are missing key values. They are not empty records. The 96 records are packed, and each key is already selected.

## A private face key

### An unused slot

`INFERRED`. There is no unused record to write a new key into. Filling a hole means adding a record the walk can match. The walk stops at 96, and the pointer table starts at the next byte, so the new record does not fit on the end of this table. Naming key 97 in a binding, with the table left as it is, matches nothing: the key is not among the 96. Keys 48 and 49 already show that shape.

### A relocated table

`STATIC` for the mechanism, `INFERRED` for the placement. The page list and the action table are relocated by writing a pointer and a count (`T3i-design.md`: `0x6158f0f8` and `0x6150f5f0`). The face base is the immediate inside `add 0x6037bedc,A2`. A private key means a copy of the 96 records plus one 36-byte record (3,492 bytes), the immediate at `0x611f7f37` pointed at the copy, and the count byte at `0x611f7f48` raised from `0x60` to `0x61`. The new record's key is the new key, and its +4 points at a private kind-4 header. The constructor would then load that header from A2, which is what the title path requires.

The `ff` run at `0x61aa4800` is 34,816 bytes, through `0x61aad000` (`static-extra.txt`). 3,492 bytes fit in that run. The link text is written at `0x61aa4800` at runtime, so a table placed on those same first bytes would share the run with that write. The immediate and the count byte sit in `FUN_611f7f01`, which is the constructor for every class-`0x42` chooser. T4's packaging note is the same shape: the base is that one immediate, the following bytes are live, and an in-place append is blocked.

### A hook

`INFERRED`, from the title path. The hook at `0x611f7f42` replaces the pointer at the chooser +`0xdb8`. Run 01 shows that word becoming `0x6032283c` while D0 at `0x611f7f6a` stays `0x61574874`. A private face reached only through that hook does not supply the title. A hook that replaces D0 at `0x611f7f67` or `0x611f7f6a`, for this parent UI, does supply it, and it does not need a new key. That route is option 2 in `options.md`.
