# Emulator start ledger

Capture: each start is `work/out/cmd/run-NN.cmd`. The batch runs `call node26` (without `call`, node26.cmd does not return and the exit file is not written). Stdout and stderr go to `NN-stdout.txt` and `NN-stderr.txt`. The batch then does `set EC=%ERRORLEVEL%` and `>NN-exit.txt echo %EC%`. `NN-command.txt` is the node26 invocation. `NN-shell.txt` is the PowerShell `$LASTEXITCODE` of that `cmd /c`. An exit file is well formed when it is a single integer and matches the shell file.

`work/out/cmd/starts.log` is appended by `work/scripts/t28.mjs` immediately before `runZone`. A dry import exits before that line.

Counted starts: 3 of 6. Starts 04 and 05 were not used.

## Dry import (not counted)

| id | command | exit file | shell | notes |
| --- | --- | --- | --- | --- |
| 00 | `node26 work/scripts/t28.mjs --dry 00` | `0` | `0` | Imports plan_v15, session_v5, real_v24, afon_hooks_v14, codec_v3, and model.mjs. Prints spare 8, used 200, record 26, version 3, the E147 ports, and `T28 runZone-called false`. Does not open a session. The text that ran is kept as `work/scripts/t28-r0.mjs`. |

## Counted starts

| id | command | session opens | exit file | shell | result |
| --- | --- | --- | --- | --- | --- |
| 01 | `node26 work/scripts/t28.mjs stock 01` | one `runZone`, stock image | `0` | `0` | Free Right, then AF-ON held, four directions. Mode dial P, stills. |
| 02 | `node26 work/scripts/t28.mjs k1e 02` | one `runZone`, T8 overlay, `hooks: false` | `0` | `0` | Shooting screen, free Right, return to shooting, S1 down. Writer entered. |
| 03 | `node26 work/scripts/t28.mjs cand 03` | one `runZone`, T8 overlay, `afon_hooks_v14` unchanged | `0` | `0` | AF-ON held, four directions, release, one free Right. Owner byte 2 during the hold. |

Stderr for 00, 01, 02, and 03 is empty. `starts.log` contains `01 stock`, `02 k1e`, and `03 cand`.
