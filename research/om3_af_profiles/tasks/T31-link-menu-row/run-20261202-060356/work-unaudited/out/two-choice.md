# Q3. A stock Off/On row on the same widget

The donor is page 26, UI `0x50`, the C-AF release-priority row. It is a kind-4 row, a count-2 type-1 descriptor, and a two-record face list whose strings are Off and On. Page 27's 2154/2155 rows are the same page widget (kind 12 here, descriptor count 2, values `00 01`) but their faces are the priority strings, not Off/On. `0x50` is the Off/On donor.

STATIC. English strings are the E147 `OlympusLanguage_enutft` table, record 5 of resource 0101, link address `0xA5125600` (`work/out/strings-verified.txt`, `work/out/donor.txt`). The face texts in `static-scan.txt` come from an earlier walk that did not stop on an empty string, and they are not used.

## The row

Page 26 is index 30, entry `0x6158F0E4`: id 26, rows `0x6158DBFC`, count 2, viewer `0x6158B0B0` (`static-scan.txt` line 245). Same viewer as page 27.

| address | field | value |
| --- | --- | --- |
| `0x6158DBFC` | row 0 | UI `0x4F`, kind 4, label `0x06A1` (`S-AF`), options `0x6158B0C8`, count 2 |
| `0x6158DC20` | row 1, the donor row | UI `0x50`, kind 4, label `0x122B` (`C-AF/C-AF+TR`), options `0x6158B0C8`, count 2 |

`donor.txt` lines 24–25. Both rows share the option list.

Option list `0x6158B0C8`, stride 12, count 2 (`donor.txt` lines 16–18):

| index | value | kind | string | text |
| --- | ---: | ---: | --- | --- |
| 0 | 0 | 4 | `0x05B4` | Off |
| 1 | 1 | 4 | `0x00C6` | On |

The row glyph is this list. Two records, values 0 and 1.

## Descriptor

`0x6061ABD0`, 20 bytes, raw `50008000db616160000000000200010000010000` (`donor.txt` line 21).

| field | value |
| --- | --- |
| id | `0x50` |
| flags | `0x80` |
| value table | `0x606161DB`, bytes `00 01` |
| second | 0 |
| count | 2 |
| stride | 1 |
| tail word | `00 01 00 00`, the same tail as the UI 238 clone |

`static-scan.txt` line 418: UI `0x50`, nbytes 2, values `0001`, flags `0x80`. This is the descriptor to clone, with the id changed.

## Faces

Two binding records carry UI `0x50`, and both use face key 0 (`donor.txt` lines 27–28):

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

That is the Off/On chooser. Record shape is the same 12-byte option/help record the zone row uses (u32 value, u16 kind, u16 id, u32 extra), count 2.

The help list on this shared face record is not a generic Off/On sentence (`donor.txt` lines 19–20):

| value | string | text |
| ---: | --- | --- |
| 1 | `0x063D` | `Enable the eye sensor.\r\n@A023@: live view On/Off.` |
| 0 | `0x0CB0` | `Disable the eye sensor.\r\n@A023@: to switch between monitor display and EVF display.` |

Key 0 is shared. All 96 face keys are already used (`T3i-design.md` lines 41–42; `static-scan.txt` line 258, empty buckets 0 on the descriptor hash, and the face table is the 96-key table at `0x6037BEDC`). Reusing key 0 without a private help pointer would show the eye-sensor sentences. A Position Link row that needs its own sentence copies the face record and points `+0x10` at a two-record help list, which is the zone row's pattern. The face strings stay `0x05B4` and `0x00C6`.

## What was searched and not used

Exact English `Off` also occurs at string ids `0xBF`, `0x149`, `0x38B`, `0x4A2`, `0x6AE` (`strings-verified.txt` line 16). Exact `On` also occurs at `0x398` and `0x4AF` (line 17). The pair the shared face record actually points at is `0x05B4` / `0x00C6`.

UI `0x4F` on the same page uses face key 3, not key 0 (`donor.txt` line 29). Its faces are not the Off/On pair.

No UTF-16 or ASCII `Position Link` is in the 0101 block (search of the 60817344-byte file returned no match). `AF Target Mode` is present as UTF-16. A new label string would be a resource edit, which this task does not do.
