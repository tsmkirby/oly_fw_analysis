# Setup writes, correction round

Run-1 `work/out/setup-writes.md` lists the link cells, the C1 availability byte, the mirror seed, and the candidate H block. This file completes the inherited calls and separates the two dry attempts. Getter calls are reads and are not listed. `still_movie` 2 and `mode_dial` 2 are switch inputs after the open (`real_v24.mjs` is not the writer; `t25r2.mjs` calls `switch_input`). `positions()` on sessions 05 and 06 reported `mode_dial` 2 and `still_movie` 2.

Save witness was off (`saveWitness: false`). The NAND-write patch in `session_v5.mjs` was not installed.

## Inherited on every counted start, from `plan_v15.mjs` `SETUP` and `bootOps`

These are harness calls, executed by `real_v24.mjs` `setup` and by the `set` / `pose` deliveries. They are not extra stores invented by T25. The link cells are the only ones whose width is a single setter byte.

| op | address or call | bytes / arguments | reason |
| --- | --- | --- | --- |
| `zk1e-init-6071181e` | call `0x6071181e` | native call, no T25 payload | K1e bring-up, `session_v5.mjs` `bringUpSteps`. |
| `zk1e-init-608fe1b0` | call `0x608fe1b0` | native call | same |
| `zk1e-init-609df7e4` | call `0x609df7e4` | native call | same |
| `zk1e-take-focus-act` | `act_tsk` of the task whose entry is `0x609df84d`; flag byte checked at `0xa33f3640` | the call's D0 is the task id read from `0x60042da0` | start TAKE_FOCUS. The flag must already be 1 or the harness throws. |
| `zk1e-take-focus-settle` | `settle` | no store | wait for that task |
| `zk1e-lever` | `switch_input('lever', 1)` | one switch level, not a settings cell | power lever on |
| `zk1e-focus-arg` | call `0x604050e5` with D0 = 289, D1 = 0 | the return is kept as the next call's D1 | focus argument |
| `zk1e-focus-289` | call `A(0x50ac4afe)` with D0 = 289 and that argument | native call | focus API |
| `zk1e-focus-1712` | call `A(0x50ac4afe)` with D0 = 1712, D1 = 0 | native call | focus API, the step the harness labels S-AF |
| `zone-landscape` | pose inject, landscape | sensor sample inside the pose hook, not a position cell | accepted K1e pose. This session stays landscape. |
| `zone-link-1db1` | setter key `0x1db1` index 0 value 1 | 1 byte | Orientation Linked AF Target Mode. Accepted K1e construction. |
| `zone-link-1dc1` | setter key `0x1dc1` index 0 value 1 | 1 byte | Orientation Linked AF Target Point. Accepted K1e construction. |

The consumer is already `14,2,2,0,27,0,39,0,0,0` at the first sample because this bring-up ran. T25 does not store those ten bytes.

## Session 05 only

| op | key | index | value | bytes | reason |
| --- | --- | --- | --- | --- | --- |
| `offer-c1` | `0x5a11` | 5 | 1 | 1 | Trial write so the stock dial can select custom zone C1. |

## Session 06 only: mirror seed

| op | address | bytes | value | reason |
| --- | --- | --- | --- | --- |
| `mirror-seed` | `0xa031eeb0` and alias `0x6031eeb0` | 71 | zone 1 at indices 0, 2, 4; position 400 at banks 0, 2, 4 and at offset `0x22`; kind 0; size 0; other bytes `0xFF` | Trial write so the AF-ON publication is a non-centre Single point. |

`writeMirrorBytes` from `afon_hooks_v14.mjs` writes both addresses. Live cells were still 526 on the next sample.

## Session 06 only: inherited H construction

`runZone` takes this path because the image is `candidate`. Stock session 05 does not. Source: `session_v5.mjs` lines 349–378. UI id `0x3D6F`. Each of those hooks passes the call through when the low half of D0 is not `0x3D6F`. `driveSession` calls `installCombined` because the candidate spec sets `hooks: true` (`real_v24.mjs` line 283). That install hooks getter `0x60063380` and setter `0x60063431`, and the display getter `0x6041935b` reads `0xa031ed04` and substitutes only when the byte is 2 (`afon_hooks_v14.mjs` lines 757–761). None of those hooks were edited. Session 06 probes `0x6041937f` and `0x60063431` instead of calling `observe` on them, because `observe` would replace the hook. A probe does not.

| address | bytes | value | reason |
| --- | --- | --- | --- |
| `0x6158f0fc` (`PAGE27+4`) | 8 | pointer `0x6031e930`, count 3 | H page pointer |
| `0x61529cec` (`SOURCE+4`) | 8 | pointer `0x6031e928`, count 3 | H source pointer |
| `0x6150f5f0` | 4 | `0x6031ea00` | table pointer |
| `0x6150f5f4` | 4 | 3 | table count |
| `0x60320000` | 9984 from `0x615c540c`, plus 24 from `0x615c5e14` | the extra record's word 0 is rewritten to `0x1e6` and the word at +8 to `0x3D6F` | binding copy |
| `0x615cc938` | 4 | `0x60320000` | directory pointer |
| `0x615cc93c` | 2 | 417 | directory count |
| `0x6031e9b8` | 8 | descriptor `0x6031e9a0`, previous bucket head | node |
| `0x62a84970 + (0x3D6F & 0x7f)*4` | 4 | `0x6031e9b8` | bucket head |

## Dry attempts, accounted separately

Neither dry calls `runZone`. Neither is a counted emulator start.

| id | what | raw files | exit |
| --- | --- | --- | --- |
| 00a | First run-1 dry. The batch omitted `call`, so `node26.cmd` ran and the batch never reached the exit echo. Its stdout was overwritten by 00b. | no surviving quartet | not captured |
| 00b | Re-run recorded as `work/out/cmd/00-*` | command, stdout, stderr, exit `0`, shell `0` | 0. Prints spare 8, used 200, record 26, version 3, `runZone-called false`. |
| r2-05-dry | `node26 work/scripts/t25r2.mjs --dry 05` | `work/out/r2/cmd/05-dry-*` | 0. Same codec line, `T25R2 runZone-called false`. |

The failed counted start is session 01, not a dry. Its script revision is not recoverable: `work/scripts/` has one `t25.mjs`, the post-fix file, and the stack in `work/out/cmd/01-stdout.txt` is the only text of the failure (`readGetter is not a function` at the then-current line 293). No earlier copy of that file is in the workspace.
