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

## Round 2

The failed run-1 script is not recoverable. `work/scripts/t25.mjs` is the post-fix file. The only text of the failure is the stack in `work/out/cmd/01-stdout.txt` (`readGetter is not a function` at the then-current line 293). `t25.mjs` was not edited in this round. The new script is `work/scripts/t25r2.mjs`.

Dry 00 is two attempts under one id. 00a omitted `call`, so the batch never wrote an exit file and its stdout was overwritten. 00b is the surviving quartet `work/out/cmd/00-*`, exit 0, shell 0, `runZone` not called.

Round-2 dry `node26 work/scripts/t25r2.mjs --dry 05` is `work/out/r2/cmd/05-dry-*`. Exit file `0`, shell `0`, `T25R2 runZone-called false`. Not counted. It exits before `starts.log`.

Further counted starts, 2 of 4. `work/out/cmd/starts.log` gained `r2 05 stock` and `r2 06 cand`. Each line is written immediately before `runZone`.

| id | command | session opens | exit file | shell | result |
| --- | --- | --- | --- | --- | --- |
| 05 | `node26 work/scripts/t25r2.mjs stock 05` | one `runZone`, stock image | `0` | `0` | Free right, four held directions, Single → Large → All → Single with S1 held down, C1, edge walks. |
| 06 | `node26 work/scripts/t25r2.mjs cand 06` | one `runZone`, candidate image, `afon_hooks_v14` | `0` | `0` | AF-ON held, four directions, release, one free right. |

Raw files for 05 and 06, and for the round-2 dry, are command, stdout, stderr, and exit under `work/out/r2/cmd/`. Each exit file is the integer 0. Each shell file is `LASTEXITCODE=0`. Stderr files are empty. Two of the four allowed further starts were not used.
