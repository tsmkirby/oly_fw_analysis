# Storage watch

The range watch is OM-Emu's existing debug probe (`{type:'debug', op:'probe', mem:[{addr, len:32, kind:'w'}]}`), drained with `op:'hits'` after every step. `debug_api` was set on the Player. A passthrough observer `obs-t16b-commit` was placed on commit `0x600634ee` (runtime `0x500424ce`). Both were armed on the first `tick` after `open_session` returned. `open_session` runs boot, store init, and camapp start before the script can submit that tick, so those writes are unwatched. The 16 words were read with `sim.read` of the pointer as soon as it was known.

The probe answer on every arm lists both ranges, `0x62920CA6` and `0xA2920CA6`, with `probeError` null and `hookError` null (`q3b.jsonl` and `q4.jsonl`, step `arm`).

`OM_EMU_NVRAM` was `off`. Each run passed `fileNvram` a path under `work/out/nvram/` that `existsSync` reported absent before the first `open_session` (`q3.jsonl` and `q3b.jsonl` step `nvram-absent`, `absent: true`).

Screenshots are one PNG per snapped step under `work/out/screens/`, prefixed `q3-`, `q3b-`, and `q4-`. `frame('boundary')` on the Partial Color Up surface and on `scp-ok` raises `PLANC_UNOBSERVED` channel 2 offset `0x0624` value `0x1100`. Those steps record `shotError` and the run continues.

## Question 3

The first process (`q3`) reached Pin Hole III (`Pin Hole@A02B@`, screen `direct`) and Add Effects. OK on that Add Effects page returned to shooting, and the following menu press opened the settings menu, so the later dials walked menu pages. Vintage III and Partial Color III were not reached on that process (`land-check` `ok: false`). It is kept as a start. The route below is the second process, `q3b`.

`q3b` session 1, after the arm, the 16 words were the fresh pattern and stayed that pattern on all 122 snapshots that carry cells (`work/scripts/cells_stable.py`). No memory hit was recorded on either 32-byte range. The commit hook recorded no `0x5b82` call.

Reached screens, each with arrow pairs, both dials (one detent and the opposite detent), OK, and a back-out:

- Pin Hole III at main-dial search `Pin Hole@A02B@`, then Up to Add Effects (`q3b` steps `land-check` / `surface` `pinhole`). OK on Add Effects returned to shooting, so menu was not pressed there.
- Vintage III (`Vintage@A02B@`), then Up to Add Effects. The search took 14 main-dial steps from the reopened ART page.
- Partial Color III (`Partial Color@A02B@`), three main-dial steps after Vintage. Up stayed on `SS_MENU_LV/ID_ST_DIRECT_PICTUREMODE_ART` and `frame()` raised `PLANC_UNOBSERVED`. Arrow pairs and both dials ran on that surface. OK (`partial-ok`) returned to shooting. OK (`scp-open`) opened screen `scp` with text `Partial Color@A02B@`. Arrow pairs and both dials ran there. OK (`scp-ok`) re-entered the ART GUI and raised the same compositor error. Up (`scp-route-up`) showed Add Effects and composed. That Add Effects page got the same arrow, dial, OK, and back-out sequence.

Menu presses until a posted M save: `q3-final-save-done` records posted M writes from `0x60061268` and the fresh 16 words. Session 2 armed the same pointer, loaded stores `['M','E']`, and read the same fresh 16 words (`q3-session-2`).

The first process, while it was on the settings menu (texts `Recall`, `Assign`, `Save Settings`), did record three commit-hook calls, all through the indexed setter's call site (return address `0x600634eb`): key `0x5b82`, indices 5, 12, and 13, value 3200, base `0x62920CA6` (`q3.jsonl` step `scp-effects-ok`). The halfwords already held 3200, so the commit returned before the store and the range watch stayed empty. Unnamed indices were not in that set. The corrected route did not repeat those calls.

## Question 4

Profile A is identity row `c8042ed6ace880e9fa051292e1233b52e5696b44afb10acbef41f35d1d701816:p-a-save:pas-presave`, `before.cells5b82`. The labelled write is 13 calls of indexed setter `FUN_60063431` for the unnamed indices only. Indices 5, 12, and 13 were left at 3200. `seed-check` records `unnamedOk: true` and `namedOk: true`.

The range watch on that step recorded 26 halfword stores: each of the 13 words once at `0x62920CA6+index*2` and once at the `0xA2920CA6` alias. The writing instruction is `0x60063534` (notation `0x50042514`) and the alias store is the next instruction `0x60063536`. At those stores `mdr` is `0x600634fc`. The commit hook listed the same 13 indices and values, with `mdr` `1611019499` (`0x600634eb`), the indexed setter's return into the commit. The first three stores were index 0 value `0xA70F` (42767), index 1 value `0x2203` (8707), index 2 value `0x4002` (16386).

`codec_v3` `decode` of the 13 unnamed words, packed little-endian in index order 0,1,2,3,4,6,7,8,9,10,11,14,15, returned:

```
zone {landscape:2, exif6:2, exif8:2}
size 0
position {landscape:292, exif6:409, exif8:526}
dim [3,3,3,3,3,3,3,3,3,3]
step [1,1,1,1,1,1,1,1]
kind 3
priority 1
aux90d1 2
current 526
```

`decode` returns null when the CRC bits disagree (`codec_v3.mjs` line 180). This call returned the object.

A posted M save then ran (`seed-save-done`, posted count 1, cells unchanged). Session 2's arm, still before any input, read the seeded 16 words and loaded M and E. The full route of question 3 ran again, including Partial Color Up (`PLANC_UNOBSERVED`) and the Super Control Panel route through Add Effects. Every cells snapshot from the seed through session 3 matches the seeded 16 words (`work/scripts/q4_cells.py`, `bad 0`). No memory hit and no `0x5b82` commit was recorded on any route step. Session 3's arm read the same 16 words, loaded M and E.

## Writes

| step | process | address | value | caller return | memory store |
| --- | --- | --- | --- | --- | --- |
| menu page after the route had left ART | q3 | commit of index 5, 12, 13 | 3200 | `0x600634eb` (indexed setter) | none, value already stored |
| `seed-profile-a` | q4 | `0x62920CA6+2*index` and `0xA2920CA6+2*index`, unnamed indices | the pas-presave word | commit hook `0x600634eb`; store `mdr` `0x600634fc`; store pc `0x60063534` and `0x60063536` | yes, 26 hits |

No other write to the 32 bytes was recorded. The 16 words after every `q3b` step are the fresh pattern. The 16 words after every `q4` step from the seed onward are the seeded pattern.
