# Leak trace (EMULATOR-ONLY)

The faithful `p-a-save` is `work/out/obs-p-a-save/`. Its three profile images match the retained identity log line for line (`session-p-a-save.jsonl` afon-store rows). `p-k2-save` is `work/out/obs-p-k2-save/`. Earlier `p-a-save` attempts did not pass the plan's setter values and are not this trace.

Bank 7 live RAM is `0x62920700`. An M offset is that base plus the offset. The working-copy key `0x8b54` is 2300 little-endian dwords at live `0x62952724` (M+204836). Element `i` is at `0x62952724 + 4*i`.

## The two cells

| M offset | live address | key and index | UI id | name | candidate | K2 |
| --- | --- | --- | --- | --- | --- | --- |
| 210188 | `0x62953c0c` | `0x8b54[1338]` | 1338 | MODE_AF_FRAME_POS | 292 | 526 |
| 211428 | `0x629540e4` | `0x8b54[1648]` | 1648 | MODE_AF_FRAME_POS_CW | 409 | 526 |

STATIC from the registration walk in `work/out/layout-ui.json` (`workDiffs`) and the retained M images. `1338` is the working copy of property `0x5962[0]` (landscape saved position). `1648` is the working copy of property `0x5962[4]` (EXIF 6 / CW saved position). `1648 - 1338 = 310` and `310 * 4 = 1240 = 211428 - 210188`.

They are not among the 63 slots in `state_v1.mjs` `LIVE` (lines 6–17). That table's `0x5962` lives at `0x62920bf0` (M+1264), which both final images leave at 526. They are not a C1–C4 slot and not a home-position key.

UI 1646 (`0x8b54`, MODE_AF_FRAME_POS_CCW, the EXIF 8 saved index) is the third cell of the same kind. The final images agree on it (526), so it is not in the diff.

## Who writes 292 and 409

OBSERVED-EMU, `work/out/obs-p-a-save/hits.jsonl` and `calls.jsonl`. MODE is the byte at `0xa031eef7`. MODE 1 means the editor is open.

Both leaked values are stored by the dword arm of the stock setter `0x60063431`:

- primary store `0x60063519`, bytes `f0 1e`, `mov A3,(A2)` (`disasm-setter-b1.txt` line 107)
- alias store `0x6006351b`, bytes `f3 f8`, `mov A3,(D2,A0)` (line 108)

The setter entry's MDR for these writes is `0x6041987e`. STATIC: that is the return address of the call at `0x60419877`, bytes `dd ba 9b c4 ff f0 28`. The call at `0x604193c0`, bytes `dd 71 a0 c4 ff f0 28`, is the mapped setter's call of `0x60063431` (T3b `stock-target-screen.md`). The two displacements differ by `0x4b7`, which is the distance between the sites, so both calls target the setter. T3d names the function that returns to `0x6041987e` `FUN_6041985d` and records it committing key `0x8b54` (D0 35668) with the UI id as D1.

The stack at the store holds the value, the working-copy base `0x62952724`, the index, and the key `0x8b54` (35668).

| op | MODE | cell | value written | stays until save |
| --- | --- | --- | --- | --- |
| `pas-e-open-down` | 1 | `0x8b54[1338]` | 409 | no, overwritten |
| `pas-e-up-down` | 1 | `0x8b54[1338]` | 292 | yes |
| `pas-p-up-down` | 1 | `0x8b54[1648]` | 409 | yes |
| `pas-x8-open-down` | 1 | `0x8b54[1646]` | 409 | no |
| `pas-x8-down-down` | 1 | `0x8b54[1646]` | 526 | yes, matches K2 |

The writes happen while the editor is open, not after the exit. Samples after `pas-e-ok-up` and `pas-p-menu-down` (MODE already 0) still show 292 and 409, and no later hit changes them. The final sample, after `pas-sv-menu2-down`, is generation 3, cell 1338 = 292, cell 1648 = 409.

On the same keypresses the firmware also calls the setter for the property key, MDR `0x604193c7` (the pose-copier return the hook already names):

- `pas-e-up-down`: `0x5962[0] = 292`, MODE 1
- `pas-p-up-down`: `0x5962[4] = 409`, MODE 1

MODE is 1 and `0x5962` is a LAYOUT key, so the hook writes the mirror and `finish()`es. The native body does not run, and the live `0x5962` cells stay 526. `0x8b54` is not a LAYOUT key, so that call is passthrough and the native dword store runs. That split is why `pas-live` can match K2 on the 63 slots while these two working-copy dwords differ.

Boot, before any editor, stores the factory 526 into both cells with the same instruction, MODE 255 (`hits.jsonl` n=5 and n=7). K2's trace has those factory stores and no later write of 292 or 409 (`obs-p-k2-save/hits.jsonl`).

## Why the exit restore misses them

STATIC, `afon_hooks_v10.mjs` lines 35–40 and 235–258. `restoreLeaks` writes back only:

- global position `0x60379d64`, 16 bytes
- shadow `0x62953c10`, 4 bytes (`SHADOW_N`)
- size record `0x62954108`, 72 bytes
- the editor object's halfword at `+0x42`

`0x62953c10` is `0x8b54[1339]`, the landscape change-index word (UI 1339), four bytes after the leaked landscape cell. The restore was built for that change-index leak. It does not include `0x62953c0c`.

`0x629540e4` is `0x24` bytes before the size record, outside that 72-byte window.

The hook's setter body redirects a key only when MODE is 1 and the key is in LAYOUT (`afon_hooks_v10.mjs` around the `slotAddr` test). `0x8b54` is not in that map, so the native store of the saved-index UI ids is left in place through the exit, and the later menu save copies those dwords into M.
