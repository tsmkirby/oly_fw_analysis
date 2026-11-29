# Command ledger

Capture method. Each attempt is its own set of files. Nothing here overwrites an earlier capture. The launching command is `cmd /c work\out\cmd\run-NN.cmd`. That batch file runs `call node26 ... > work\out\cmd\NN-shell.txt 2>&1` and then, in the same cmd process, appends `echo LASTEXITCODE=%ERRORLEVEL% >> work\out\cmd\NN-shell.txt`. The shell file is that redirect plus the appended line. The script also writes `NN-command.txt`, `NN-script-exit.txt`, `NN-stdout.txt`, and `NN-stderr.txt`. `stdout()` goes to file descriptor 1, so those lines are in the shell file, and the same text is appended to `NN-stdout.txt`. `console.log` lines that start with `{` are written only to `NN-stdout.txt`. `console.error` goes to file descriptor 2 and to `NN-stderr.txt`. Every stderr file below is empty.

A dry import that never calls `runZone` is not a counted start. Four counted starts were used. No fifth start was launched.

## 00 — dry import, not counted

Command: `node26 work/scripts/trace.mjs --dry 00`, from `work/out/cmd/00-command.txt`. Launcher: `work/out/cmd/run-00.cmd`.

`runZone` was not called (`work/out/cmd/00-stdout.txt` line 14). Exit 0 (`00-script-exit.txt`, `00-shell.txt` line 16 `LASTEXITCODE=0`). Stderr empty.

Checks recorded on stdout: bank-7 record of `0x5871` is count 2, width 1, live `0x62920be4`, ROM `0x600e571c` (line 5); `LAYOUT` does not contain `0x5871` (line 13); plan set ops of `0x5871` are 0 in `p-b-save` and 0 in `zk1e` (line 4); `encode(fixture B)` is `[15,167,3,38,2,160,3,7,57,72,68,68,68,68,36,73,34,34,14,0,2,116,0,52,113,0]` (line 2).

## 01 — hooked p-b-save passthrough watch, counted

Installed: candidate image, T8 overlay, combined AF-ON hook, pose path, session `0x120b`. Passthrough log of setter `0x60063431` for key `0x5871`. No trial write. Stopped at `pbs-exit-enter`.

Command: `node26 work/scripts/trace.mjs watch-pbs 01`. Launcher: `work/out/cmd/run-01.cmd`. Session time 36903 ms (`work/out/watch-pbs/summary.json`). Exit 0 (`01-script-exit.txt`, `01-shell.txt` line 132 `LASTEXITCODE=0`). Stderr empty. Records: `work/out/watch-pbs/` and `work/out/cmd/01-*`.

## 02 — candidate control, zk1e through edit-open-down, counted

Installed: candidate image, T8 overlay, pose hooks, session `0x120b`. No combined AF-ON hook. Passthrough log of setter `0x60063431` for key `0x5871`. No trial write. Ops are `zoneK1eSession` plus `edit-open-down`.

Command: `node26 work/scripts/trace.mjs watch-cand 02`. Launcher: `work/out/cmd/run-02.cmd`. Session time 43128 ms (`work/out/watch-cand/summary.json`). Exit 0 (`02-script-exit.txt`, `02-shell.txt` line 85 `LASTEXITCODE=0`). Stderr empty. Records: `work/out/watch-cand/` and `work/out/cmd/02-*`.

## 03 — Trial G, counted

Installed: candidate image, T8 overlay, combined AF-ON hook, pose path, session `0x120b`. Clean hooked replay of `p-b-save` through `pbs-presave`. Before `pbs-exit-enter`, live and both mirror aliases of `0x5a11[5]` were written to 1. After `seedWork` on that enter, live `0x5871[0]` and `[1]` were written to 1 through the setter. `0x8b54[163]` and `[240]` were not written by the trial.

Command: `node26 work/scripts/trace.mjs trial-g 03`. Launcher: `work/out/cmd/run-03.cmd`. Session time 39337 ms (`work/out/trial-g/summary.json`). Exit 0 (`03-script-exit.txt`, `03-shell.txt` line 140 `LASTEXITCODE=0`). Stderr empty. Records: `work/out/trial-g/` and `work/out/cmd/03-*`.

## 04 — Trial G0, counted

Same install and the same availability write as Trial G. After `seedWork`, only live `0x5871[0]` was written to 1. Index 1 was left as the session had it. `0x8b54[163]` and `[240]` were not written by the trial.

Command: `node26 work/scripts/trace.mjs trial-g0 04`. Launcher: `work/out/cmd/run-04.cmd`. Session time 39449 ms (`work/out/trial-g0/summary.json`). Exit 0 (`04-script-exit.txt`, `04-shell.txt` line 140 `LASTEXITCODE=0`). Stderr empty. Records: `work/out/trial-g0/` and `work/out/cmd/04-*`.
