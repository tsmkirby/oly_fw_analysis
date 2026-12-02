# Emulator start ledger

Capture: each start is `work/out/cmd/run-NN.cmd`. The batch runs `call node26` (node26 is `tools/bin/node26.cmd`; without `call`, cmd never returns to the batch and the exit file is not written). Stdout and stderr are redirected to `NN-stdout.txt` and `NN-stderr.txt`. The batch then does `set EC=%ERRORLEVEL%` and `>NN-exit.txt echo %EC%` so a zero exit is not parsed as stdin redirection. `NN-shell.txt` is the PowerShell `$LASTEXITCODE` of that `cmd /c`. `NN-command.txt` is the node26 invocation. An exit file is well formed when it is a single integer and matches the shell file.

`work/out/cmd/starts.log` is appended by `work/scripts/t25.mjs` immediately before `runZone`. A dry import exits before that line.

## Dry imports (not counted)

| id | command | exit file | shell | notes |
| --- | --- | --- | --- | --- |
| 00 | `node26 work/scripts/t25.mjs --dry 00` | `0` | `0` | Imports plan_v15, session_v5, real_v24, afon_hooks_v14, codec_v3. Prints spare 8, used 200, record 26, version 3, and `T25 runZone-called false`. Does not open a session. The first attempt omitted `call`, so node26.cmd ran and wrote stdout, and the batch did not reach the exit echo. The recorded exit file is from the re-run that uses `call`. |

## Counted starts (4 of 5)

| id | command | session opens | exit file | shell | result |
| --- | --- | --- | --- | --- | --- |
| 01 | `node26 work/scripts/t25.mjs stock 01` | one `runZone`, stock image | `1` | `1` | Body threw `readGetter is not a function` after the four bare arrows. Partial samples and 48 setter records kept under `work/out/01-stock/`. |
| 02 | `node26 work/scripts/t25.mjs stock 02` | one `runZone`, stock image | `0` | `0` | Full stock arrow, Single, custom, edge, and AF-ON session. 36 samples. |
| 03 | `node26 work/scripts/t25.mjs ring 03` | one `runZone`, stock image | `0` | `0` | Twenty-four main-dial detents on the direct screen. Zone index 0 cycles and the position stays 409. |
| 04 | `node26 work/scripts/t25.mjs cand 04` | one `runZone`, candidate image, afon_hooks_v14 | `0` | `0` | AF-ON held arrow, then one free arrow. |

No fifth counted start was used.
