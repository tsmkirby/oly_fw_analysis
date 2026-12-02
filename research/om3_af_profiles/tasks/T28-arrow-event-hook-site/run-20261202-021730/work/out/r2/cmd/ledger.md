# Emulator start ledger (continued)

Run 1's ledger stays at `work/out/cmd/ledger.md`. This file is the correction. The dry import is counted on its own, separate from session opens.

A start's four raw files are `NN-command.txt`, `NN-stdout.txt`, `NN-stderr.txt`, and `NN-exit.txt`. `NN-shell.txt` is the PowerShell `$LASTEXITCODE` of `cmd /c` on the batch. An exit file is well formed when it is a single integer and matches the shell file. `starts.log` is appended immediately before `runZone`. The dry import exits before that line.

## Dry import

| id | command | kind | exit | shell | files |
| --- | --- | --- | --- | --- | --- |
| 00 | `node26 work/scripts/t28.mjs --dry 00` | dry-import | `0` | `0` | `work/out/cmd/00-command.txt`, `00-stdout.txt`, `00-stderr.txt`, `00-exit.txt`, `00-shell.txt` |

The text that ran is `work/scripts/t28-r0.mjs`. It imports `plan_v15.mjs`, `session_v5.mjs`, `real_v24.mjs`, `afon_hooks_v14.mjs`, `codec_v3.mjs`, and `model.mjs`. It does not call `runZone`. Stderr is empty.

## Session opens, run 1

Three of the original six. Files under `work/out/cmd/`. Stderr empty. `work/out/cmd/starts.log` has `01 stock`, `02 k1e`, `03 cand`.

| id | command | exit | shell | session |
| --- | --- | --- | --- | --- |
| 01 | `node26 work/scripts/t28.mjs stock 01` | `0` | `0` | stock image, mode dial P, stills |
| 02 | `node26 work/scripts/t28.mjs k1e 02` | `0` | `0` | T8 overlay, `hooks` false, no `afon_hooks_v14` |
| 03 | `node26 work/scripts/t28.mjs cand 03` | `0` | `0` | T8 overlay, `afon_hooks_v14` unchanged |

## This round

Budget: four further process starts. Two used. `06` and `07` were not used. Files under `work/out/r2/cmd/`. Stderr for 04 and 05 is empty. `work/out/r2/cmd/starts.log` is `04 stock` then `05 cand`. The script is `work/scripts/t28-r2.mjs`, kept as its own revision, and it was not edited between the two starts.

| id | command | exit | shell | session |
| --- | --- | --- | --- | --- |
| 04 | `node26 work/scripts/t28-r2.mjs stock 04` | `0` | `0` | stock, free Right, then AF-ON held, four directions |
| 05 | `node26 work/scripts/t28-r2.mjs cand 05` | `0` | `0` | candidate, AF-ON held, four directions, release, free Right |

## Not emulator starts

| command | exit |
| --- | --- |
| `node26 work/scripts/static-image.mjs` | 0 |
| `node26 work/scripts/r2static.mjs` | 0 |
| `tools\bin\run-ghidra.cmd -postScript T28Disasm.java work\out\static-listing.txt -log work\out\ghidra-static.log` | 0 |
| `tools\bin\run-ghidra.cmd -postScript T28Gate.java work\out\gate-listing.txt -log work\out\ghidra-gate.log` | 0 |
| `tools\bin\run-ghidra.cmd -postScript T28R2.java work\out\r2\ghidra-r2.txt -log work\out\r2\ghidra-r2.log` | 0 |
| `tools\bin\run-ghidra.cmd -postScript T28R2b.java work\out\r2\ghidra-r2b.txt -log work\out\r2\ghidra-r2b.log` | 0 |

Ghidra was read-only (`-readOnly -noanalysis` via the launcher).
