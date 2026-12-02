# Q3. A stock Off/On row on the same widget

The donor is page 26, UI `0x50`, the C-AF release-priority row. It is a kind-4 row, the same kind as the AF Target Mode row, on the same viewer `0x6158B0B0`. Its descriptor is count 2, stride 1, type 1, values `00 01`. Its row glyph list and its face record are both the Off/On pair. Page 27's 2154/2155 rows are the same page viewer but kind 12, and their faces are the priority strings, not Off/On.

STATIC. English strings are the E147 `OlympusLanguage_enutft` table, record 5 of resource 0101 (`work/out/strings-verified.txt`, `work/out/donor.txt`). The face texts printed inside `static-scan.txt` come from a walk that does not stop on an empty string, and they are not used.

## The row

Page 26 is index 30, entry `0x6158F0E4`: id 26, rows `0x6158DBFC`, count 2, viewer `0x6158B0B0` (`static-scan.txt` line 245). Same viewer as page 27.

| address | field | value |
| --- | --- | --- |
| `0x6158DBFC` | row 0 | UI `0x4F`, kind 4, label `0x06A1` (`S-AF`), options `0x6158B0C8`, count 2 |
| `0x6158DC20` | row 1, the donor row | UI `0x50`, kind 4, label `0x122B` (`C-AF/C-AF+TR`), options `0x6158B0C8`, count 2 |

`donor.txt` lines 25–26. Both rows share the option list. The donor row's 36 bytes are `5000000004002b12b4ae5861c8b058610200000000000000b4ae5861c8b0586102000000` (`donor.txt` line 46): viewer `0x6158AEB4` at +8 and +24, alternate pointer `0x6158B0C8`, alternate count 2. The alternate list is the same Off/On list. The zone row's recipe leaves the alternate at 0, because the chooser reads the face record (`T3i-design.md` lines 27–29).

Option list `0x6158B0C8`, stride 12, count 2 (`donor.txt` lines 19–20):

| index | value | kind | string | text |
| --- | ---: | ---: | --- | --- |
| 0 | 0 | 4 | `0x05B4` | Off |
| 1 | 1 | 4 | `0x00C6` | On |

The row glyph is this list. Two records, values 0 and 1. Reading a third record walks off the list (`donor.txt` lines 21–22 are not Off/On).

The same two string ids sit on many other kind-4 rows (`donor.txt` lines 48–87), because they share this option list. Sharing the list does not make the chooser Off/On. UI `0x4F` on this page uses face key 3. That face record is `0x6037BF48`, count 2, list `0x61575AE4`, string ids `0x0F2A` and `0x0F29`, which are Reset and Hold (`strings-verified.txt` lines 15–16).

## Descriptor

`0x6061ABD0`, 20 bytes, raw `50008000db616160000000000200010000010000` (`donor.txt` line 23).

| field | value |
| --- | --- |
| id | `0x50` |
| flags | `0x80` |
| value table | `0x606161DB`, bytes `00 01` |
| second | 0 |
| count | 2 |
| stride | 1 |
| tail | `00 01 00 00`, type byte at +0x11 is 1, the same tail as the UI 238 clone |

`static-scan.txt` line 429: UI `0x50`, nbytes 2, values `0001`, flags `0x80`. This is the descriptor to clone, with the id changed.

## Faces

Two binding records carry UI `0x50`, and both use face key 0 (`donor.txt` lines 28–29):

| record | editor | UI | face key |
| --- | --- | --- | --- |
| `0x615C6624` | `0x7C` | `0x50` | 0 |
| `0x615C663C` | `0x23E` | `0x50` | 0 |

Face record 0 is `0x6037BEDC`, 36 bytes, raw `000000007448576102000000444b5761505c5761e46b5761000000000000000000000000` (`donor.txt` line 12). Key 0, count 2, list `0x61574B44`, help `0x61575C50`.

Face list `0x61574B44`, two records (`donor.txt` lines 14–15):

| value | kind | string | text |
| ---: | ---: | --- | --- |
| 1 | 4 | `0x00C6` | On |
| 0 | 4 | `0x05B4` | Off |

That is the Off/On chooser. Record shape is the same 12-byte option/help record the zone row uses (u32 value, u16 kind, u16 id, u32 extra), count 2. The face order is On then Off. The row glyph order is Off then On. The descriptor commits `table[index]`, so slot 0 commits 0 and slot 1 commits 1. The stock row already runs with that combination, so a clone keeps both orders.

The help list on this shared face record is not a generic Off/On sentence (`donor.txt` lines 16–17, `strings-verified.txt` lines 4–5):

| value | string | text |
| ---: | --- | --- |
| 1 | `0x063D` | `Enable the eye sensor.` plus the live-view On/Off line |
| 0 | `0x0CB0` | `Disable the eye sensor.` plus the monitor/EVF line |

The face table has 96 records and 96 distinct key fields, values 0 through 98 with 48 and 49 missing (`static-scan.txt` line 326 says 96 unique keys). Binding records use 122 distinct face-key halfwords, and 48 and 49 are among them, so those two values are not a free key with a record. `T3i-design.md` lines 41–42: the proposal does not choose a new key and does not extend the scan. Reusing key 0 without a private help pointer would show the eye-sensor sentences. A Position Link row that needs its own sentence copies the face record and points +0x10 at a two-record help list, which is the zone row's pattern. The face strings stay `0x05B4` and `0x00C6`.

## What was searched and not used

Exact English `Off` also occurs at string ids `0xBF`, `0x149`, `0x38B`, `0x4A2`, `0x6AE` (`strings-verified.txt` line 17). Exact `On` also occurs at `0x398` and `0x4AF` (line 18). The pair the shared face record actually points at is `0x05B4` / `0x00C6`.

No UTF-16 `Position Link` is in the 0101 block (`strings-verified.txt` line 20). `AF Target Mode` and `Orientation Linked` are present (lines 21–22). `Orientation Linked` is a different sentence. A new label string would be a resource edit, which this task does not do.
