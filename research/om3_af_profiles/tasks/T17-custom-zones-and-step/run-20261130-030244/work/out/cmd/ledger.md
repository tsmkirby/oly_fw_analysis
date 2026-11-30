# T17 command ledger

Capture method. Each launch is `cmd /c work\out\cmd\run-NN.cmd`. The batch calls `node26` by name and redirects that process's stdout and stderr into `work\out\cmd\NN-shell.txt`. The script also writes `NN-command.txt`, `NN-stdout.txt` (every `stdout()` line, including lines that start with `{`), `NN-stderr.txt`, and `NN-script-exit.txt`. Setter rows and samples stay under `work\out\<id>-<role>\` and are not rewritten by a later start. Screenshots are copied to `work\out\screens\` under a tag that includes the capture id from start 02 on. Start 01's screenshots keep the tag `t17-stock`.

A dry import that never calls `runZone` is not a counted start. Counted starts are the lines in `work\out\cmd\starts.log`. Four counted starts. Cap is eight.

`OM_EMU_NVRAM=off`, `OM_EMU_MODEL=E147`, checkout `om-emu`. No Ghidra. No hardware. The hook, codec, plan, and harness were not modified.

## 00 dry

Command: `node26 work/scripts/zones.mjs --dry 00` via `cmd /c work\out\cmd\run-00.cmd`.

`00-script-exit.txt` is 0. `00-stderr.txt` is empty. Stdout records the bank-7 registrations, `layout-has-5871 no`, `shared-5a11 yes`, codec zones `[0,1,2,3,5,10,6,7,8,9]`, and `runZone-called false`. The shell file's last line is `LASTEXITCODE=work\out\cmd\run-00.cmd` because the first launcher lost `%ERRORLEVEL%` while the batch file was being written. The node process itself exited 0. Not a counted start.

## 01 stock, checkbox page, zones not enabled

Command: `node26 work/scripts/zones.mjs stock 01` via `cmd /c work\out\cmd\run-01.cmd`.

`01-script-exit.txt` is 0. `01-stderr.txt` is empty. Summary: ok, 77530 ms, zones empty, 230 setters. The dial cycled 2, 3, 5, 10, 0, 1. `0x5a11` indices 5–8 stayed 0. The shell file has no `LASTEXITCODE` line: with exit code 0, `echo LASTEXITCODE=%ERRORLEVEL%>>file` is parsed as a stdin redirect. The process exit captured for the launch is 0.

Records: `work/out/01-stock/` (moved from `work/out/stock` after the run, contents unchanged), screenshots `work/out/screens/t17-stock-*.png`.

## 02 stock control

Command: `node26 work/scripts/zones.mjs stock 02` via `cmd /c work\out\cmd\run-02.cmd`.

`02-shell.txt` ends `LASTEXITCODE=0`. `02-script-exit.txt` is 0. Stderr empty. Summary: ok, 81382 ms, zones 6, 7, 8, 9, 222 setters.

Records: `work/out/02-stock/` (`zones.json`, `setters.json`, `menu-toggles.json`, `nvram.json`, `summary.json`), screenshots `work/out/screens/t17-02-stock-*.png`.

## 03 candidate, four zones, step trial, size probe

Command: `node26 work/scripts/zones.mjs cand 03` via `cmd /c work\out\cmd\run-03.cmd`.

`03-shell.txt` ends `LASTEXITCODE=0`. `03-script-exit.txt` is 0. Stderr empty. Summary: ok, 130025 ms, zones 6, 7, 8, 9, mismatch, 613 setters.

The trial write of live `0x5871` to `3,3` is `work/out/03-cand/trial-write.json`. NVRAM copy for the reopen is `work/out/cand-nvram.json`. Screenshots `work/out/screens/t17-03-cand-*.png`.

## 04 reopen

Command: `node26 work/scripts/zones.mjs reopen 04` via `cmd /c work\out\cmd\run-04.cmd`.

`04-shell.txt` ends `LASTEXITCODE=0`. `04-script-exit.txt` is 0. Stderr empty. Summary: ok, 12472 ms. Load decoded the start-03 record. Writer bytes `131 02 07 00 03 00 03 00 00 00`.

Records: `work/out/04-reopen/reopen.json`, screenshots `work/out/screens/t17-04-reopen-*.png`.
