# Question 4 — what was written

`OBSERVED-EMU` unless a line says `STATIC`. The editors in question 3 were not entered, so move, confirm, cancel, and reset of those editors were not observed. The watch was armed from before the seed, and the actions the script did run are recorded here. Instrumentation names begin with `obs-` and are passthrough.

## Watch

`STATIC`, disassembly notation, and the runtime address this process hooked:

| Role | Disassembly | Runtime (`native`) |
| --- | --- | --- |
| Indexed setter | `0x60063431` | `0x50042411` |
| Commit | `0x600634ee` | `0x500424ce` |
| Mapped setter | `0x6041937f` | `0x503f835f` |

The range watch is 32 bytes at `0x62920CA6` and at the alias `0xA2920CA6`. The gate word at `0xA32A9908` was 0, so the script read the cells through pointer B at `0xA32AC6D0`. Boot writes that happen inside `open_session`, before the arm, are outside this watch.

## The labelled seed

The only host write to key `0x5b82` is the profile A seed. Source row `c8042ed6ace880e9fa051292e1233b52e5696b44afb10acbef41f35d1d701816:p-a-save:pas-presave`, field `before.cells5b82`. For each unnamed index `[0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 14, 15]` the script called the indexed setter:

`l.call(0x50042411, { d0: 0x5b82, d1: index, a0: 0, a1: value })`

Each call is labelled in `q3.jsonl` step `seed-profile-a`, field `wrote`: address `0x60063431`, the word, and reason `T16b profile A unnamed word, pas-presave`. Indices 5, 12, and 13 were not in that loop. `seed-check`: `unnamedOk` true, `namedOk` true, `crc` 41527, `wantCrc` 41527 (`0xa237`).

Words written, little-endian:

| Index | Word | Stored bytes |
| --- | --- | --- |
| 0 | 42767 | `0xa70f` |
| 1 | 8707 | `0x2203` |
| 2 | 16386 | `0x4002` |
| 3 | 52370 | `0xcc92` |
| 4 | 18488 | `0x4838` |
| 6 | 17476 | `0x4444` |
| 7 | 17476 | `0x4444` |
| 8 | 18724 | `0x4924` |
| 9 | 8738 | `0x2222` |
| 10 | 518 | `0x0206` |
| 11 | 7172 | `0x1c04` |
| 14 | 14084 | `0x3704` |
| 15 | 162 | `0x00a2` |

The range watch on that step has 26 hits and `dropped` 0. Each word is one 2-byte store seen at both addresses. The store `pc` is `0x50042514` on `0x62920Cxx` and `0x50042516` on the alias. `STATIC`: `0x50042514` is disassembly `0x60063534`, inside the commit function that starts at `0x600634ee`. The hit `mdr` is `0x600634fc`. The first hit is index 0, value `0x0000a70f`, `d0` `0x00005b82`, `a0` `0xa2920ca6`. Addresses skip `0x62920CB0`, `0x62920CBE`, and `0x62920CC0`, which are indices 5, 12, and 13.

The commit hook recorded 13 calls, `other` 0. Every one has `d0` 23426 (`0x5b82`), `d1` the unnamed index, `a0` 1653738662 (`0x62920CA6`), `a1` the word, `mdr` and `cpu` 1611019499 (`0x600634eb`). `0x600634eb` is the return site immediately before the commit entry, in the indexed setter.

The indexed-setter hook recorded the same 13 calls. `d0` `0x5b82`, `d1` the index, `a0` 0, `a1` the word, `mdr` and `cpu` 2718957575 (`0xa2100007`). That `mdr` is the host `l.call`, not a firmware caller.

The mapped setter recorded nothing on the seed step.

After the seed the script opened the menu and posted one M save (`seed-session-end`, `posted` 1, file `work/out/nvram/q3.json`). Cells stayed the seeded 16 words through `seed-menu-open` and `seed-save-done`.

## Survival

Session 2 booted from that file (`q3-session-2-boot`): cells equal the seed, crc 41527, decode below. Session 2 ended at the same crc (`q3-session-2-end`). The final save (`q3-final-save-done`) and session 3 (`q3-session-3`) read the same 16 words and the same crc.

Every `cells` array after `seed-profile-a` is that seeded pattern. The only other pattern in the log is the fresh pattern on the four samples taken before the seed (`after-arm-idle`, `still`, `mode-p`, `seed-before`), crc 64330.

Decode of the seeded record, from `codec_v3.mjs` `decode`, on the boot, the reopen check, and session 3:

zone landscape/exif6/exif8 all 2; positions 292, 409, 526; dim all 3; step all 1; kind 3; priority 1; aux90d1 2; current 526. `decode` is non-null. CRC 41527 equals `0xa237`.

The unnamed words survived every later tap, every false-path action, Partial Color Up, SCP OK, the final save, and the session-3 reopen. The named cells stayed 3200.

## Calls after the seed

Across the whole q3 log: 26 range hits, 13 key commits, 13 key indexed-setter calls. All of them are the seed. No later range hit, no later `d0` `0x5b82` commit, and no later `d0` `0x5b82` indexed set. `dropped` stays 0.

The mapped setter was called 7002 times. All 7002 stored rows have `mdr` 1614910332 (`0x6041937c`), three bytes before the hooked entry `0x6041937f`. `d0` is never 2017, 2031, or 2034. The most frequent `d0` values, 146 calls each, include 111, 361, 903, 989, 8, 7, 59, 306, 130, 131, 105, and 159. `INFERRED`: a single `mdr` sitting on the entry does not identify which firmware site called the setter.

## Actions on the path the script treated as an editor

The 11 `editor-entered` labels are GUI-name changes away from ART, to CA, on the taps listed in `editor-route.md`. For each, the script then pressed up, down, left, right, main dial +1, sub dial +1, a drag, OK, and Menu. The drag's HFW gestures are `PRESS` at the tap, `SLIDE` about 40 px to the right, and `LIFTOFF`. After those keys the GUI is `SS_MENU_LV/ID_ST_MENU_DIRECT` with empty texts. Eleven `reset-not-offered` rows: no reset string was on the screen. None of these actions wrote a byte of the 32, and none called the commit or the indexed setter with `d0` `0x5b82`.

Because UI 2017, 2031, and 2034 were not entered, there is no observation of whether an entered editor writes only its own index.
