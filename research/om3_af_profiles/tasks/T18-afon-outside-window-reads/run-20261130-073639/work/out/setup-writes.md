# Setup writes

Stock controls are the plan's `zoneK1eSession` shape with `afon_hooks_v14` not installed. Display stock is `disp-k1`: `hooks` false, stock image, overlay null. Candidate sessions install `afon_hooks_v14` unchanged. No trial write used `setKey`.

## Construction writes on every candidate session

`session_v5.mjs` performs these when `candidate` is true, including when an overlay CSV is applied. Display seed-a, seed-b and k2, and both trials, are candidate. Display k1 is not, so it does not get this list. Line numbers are `ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/session_v5.mjs`.

| write | address | what | line |
| --- | --- | --- | --- |
| value getter hook | native `0x6041931e` | returns the profile byte for UI `0x3d6f` | 352 |
| value setter hook | native `0x6041937f` | writes the profile byte and the cached copy | 353 |
| mapped getter hook | native `0x60419446` | returns `0xA70F` for that UI | 357 |
| index getter hook | native `0x60419696` | returns 0 for that UI | 358 |
| page pointer | `0x6158f0f8+4` | 8 bytes, pointer `0x6031e930`, count 3 | 359 |
| source pointer | `0x61529ce8+4` | 8 bytes, pointer `0x6031e928`, count 3 | 360 |
| table redirect | `0x6150f5f0` and `+4` | table `0x6031ea00`, count 3 | 361 |
| binding copy | `0x60320000` | 416 records from `0x615c540c` plus one extra record | 362-365 |
| directory | `0x615cc934+4` and `+8` | binding RAM, count 417 | 366 |
| lookup node | `0x6031e9b8` | descriptor `0x6031e9a0` and the previous bucket head | 367-369 |
| lookup bucket | `0x62a84970 + (0x3d6f & 0x7f)*4` | points at the new node | 369 |
| face hook | native `0x611f7f42` | may store face `0x6031ea48` | 370-378 |

The image build that fills the descriptor, the row, the action table and the face record runs only when no overlay CSV is passed (`session_v5.mjs` lines 182-237). Every candidate session in this task passed an overlay CSV, so those bytes came from the CSV rather than from that branch.

Display candidates use the T6 overlay, `help` false and `rowLabel` false. The runtime face step then leaves the help pointer at `0x61576520` (`session_v5.mjs` line 383). The trials use the T8 overlay, `help` true and `rowLabel` true, so the installed help pointer is `0x6031ea6c`.

Observed in each candidate session jsonl as `step` `hooks` and `step` `h-installed`.

## zoneK1e boot sets, trials only

`plan_v15.mjs` lines 98-99, carried by `zoneK1eSession` and stopped before `zk1e-z0`. Both trials run this prefix. These are setup writes, not trial writes.

| op | setter | index | value |
| --- | --- | --- | --- |
| `zk1e-link-1db1` | `0x1db1` | 0 | 1 |
| `zk1e-link-1dc1` | `0x1dc1` | 0 | 1 |

## Display plant sets, candidate display sessions only

`plan_v15.mjs` `displaySession`, before the twelve edges. Not used on `disp-k1`. Not trial writes.

| keys | value |
| --- | --- |
| `0x84d1[0]`, `0x1dd1[0]`, `0x1dd1[1]` | 2, then 1, then 1 |
| `0x99a1[0]` | 0 |
| `0x1db1[0]`, `0x1dc1[0]` | 1, 1 |
| mirror seed | the session's seed op |

Harness setter calls for these are in each session's `setters.json` with `harness: true`. `disp-seed-a` recorded 6 harness setters.

## Trial writes

None. The C3 size change and the availability change were native menu keys and native dials. The resume on start 03 loaded the NVRAM document start 02 had already saved. That load is the saved profile, not a new cell write.
