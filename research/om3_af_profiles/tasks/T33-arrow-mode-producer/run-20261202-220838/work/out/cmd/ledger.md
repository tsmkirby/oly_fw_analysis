# Emulator ledger

Four starts. The budget is five. The fifth was not used.

A start is a process that reaches `runZone`. The driver appends `work/out/qm/cmd/starts.log` immediately before that. `node26 --check`, `work/scripts/scan-imm.mjs`, `work/scripts/dump-sites.mjs`, and the instruction walk of `FUN_61082377` do not call `runZone` and are not starts. Ghidra was not launched.

`node26` is Node v26.12.1. The checkout argument is `om-emu`. `OM_EMU_MODEL` is E147. `OM_EMU_NVRAM` is off.

The shell file is the exit code of `cmd /c work\out\cmd\run-NN.cmd`. Each run returned 0, and the cmd script wrote the same 0 into `NN-exit.txt`.

| Start | Image | Body | Cap | Command file | Stdout | Stderr | Exit file | Shell file | Result |
|---|---|---|---|---|---|---|---|---|---|
| 01 | stock | `QM_EDGE=1` `edgeBody` | q01 | `01-command.txt` | `01-stdout.txt` | `01-stderr.txt` | `01-exit.txt` = 0 | `01-shell.txt` = 0 | summary ok, 15357 ms, 580 hits |
| 02 | cand | `QM_EDGE=1` `edgeBody` | q02 | `02-command.txt` | `02-stdout.txt` | `02-stderr.txt` | `02-exit.txt` = 0 | `02-shell.txt` = 0 | summary ok, 19310 ms, 406 hits |
| 03 | stock | `QM_INEDIT=1` `ineditBody` | q03 | `03-command.txt` | `03-stdout.txt` | `03-stderr.txt` | `03-exit.txt` = 0 | `03-shell.txt` = 0 | summary ok, 13970 ms, 442 hits |
| 04 | cand | `QM_EDGE=1` `edgeBody` | q04 | `04-command.txt` | `04-stdout.txt` | `04-stderr.txt` | `04-exit.txt` = 0 | `04-shell.txt` = 0 | summary ok, 19253 ms, 406 hits |

Each command is `cmd /c work\out\cmd\run-NN.cmd`. The cmd file sets the one environment variable, calls `node26 work\scripts\qm_v1.mjs <stock|cand> <cap>`, and writes stdout, stderr, and the exit file. Starts 01 and 02 used the first observer revision in `copies.md`. Starts 03 and 04 used the second. The script was not edited between 03 and 04.

`starts.log` lines, in order: `q01 stock`, `q02 cand`, `q03 stock`, `q04 cand`.

Session files for each cap are under `work/out/qm/q01-stock`, `q02-cand`, `q03-stock`, and `q04-cand`.

## Not starts

- `node26 --check work\scripts\qm_v1.mjs`
- `node26 work\scripts\scan-imm.mjs` → `work/out/scan-imm.txt`
- `node26 work\scripts\dump-sites.mjs` → `work/out/sites.txt`
- `node26 --input-type=module -e ...` walking `FUN_61082377` for calls of `FUN_610ba097`. Those two calls are appended at the end of `sites.txt`.
