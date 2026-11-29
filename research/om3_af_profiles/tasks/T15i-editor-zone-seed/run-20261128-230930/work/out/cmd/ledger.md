# Command ledger

Emulator process starts are counted. A dry import that never calls `runZone` is not counted. In-shell redirection into `*-shell.txt` was rejected by the runner before the process started, so those attempts are not starts. Each `*-shell.txt` is the runner's captured stdout of the shell that ran the command and then printed `LASTEXITCODE`, copied verbatim (starts 02–04 were recovered from the script's simultaneous stdout copy, which is the same `writeSync` stream, plus the echoed exit code).

| id | counted | command | exit | note |
|---|---|---|---|---|
| 00 | no | `node26 work/scripts/trace.mjs --dry` then the same command followed by `Write-Output LASTEXITCODE` | 0 | Dry import. No `runZone`. `00-shell.txt` is the second of these two identical imports. |
| 01 | yes | `node26 work/scripts/trace.mjs nohook 01` | 1 | Emulator started. Failed in the first sample: `sim.read` returns a byte array, and the script called `readUInt32LE` on it. |
| 02 | yes | `node26 work/scripts/trace.mjs nohook 02` | 0 | No-hooks stock control. 33480 ms. |
| 03 | yes | `node26 work/scripts/trace.mjs cand 03` | 0 | Candidate-image control without the combined hook. 41638 ms. |
| 04 | yes | `node26 work/scripts/trace.mjs trial 04 6 6` | 0 | Hooked `p-b-save` through `pbs-presave`, with the labelled trial write. 39497 ms. |

Counted starts: 4. Cap: 5.
