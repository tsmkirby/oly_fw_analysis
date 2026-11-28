# Start ledger

An emulator process start is counted only when effect.mjs writes `work/out/cmd/<id>-started.txt` containing `before-runZone`, which it does immediately before `runZone`. A dry import does not call `runZone` and is not counted. Ghidra is not an emulator start.

The launching shell redirects that process's stdout and stderr to `<id>-stdout.txt` and `<id>-stderr.txt`, then writes `<id>-shell.txt` with the command line and `$LASTEXITCODE`.

| id | counted | exit | command | note |
|----|---------|------|---------|------|
| 00 | no | 0 | `node26 work/scripts/effect.mjs --dry --cap 00` | First dry import. No `runZone`. The shell printed `dry-ok` and exited 0. That invocation did not write a shell file. |
| ghidra | no | 0 | `tools\bin\run-ghidra.cmd -postScript YesHandler.java C:\Dev\OM3-tasks\T15f-reset-effect-control\ws\work\out\static\ghidra-yes.txt -log work\out\ghidra-yes.log` | Read-only Ghidra. Not an emulator start. |
| 00b | no | 1 | `node26 work/scripts/effect.mjs --dry --cap 00b` | Dry import failed before `runZone`: the script truncated the stdout file the shell had already redirected (`EBUSY`). No emulator session. |
| 00c | no | 0 | `node26 work/scripts/effect.mjs --dry --cap 00c` | Dry import repeated after that truncate was removed. No `runZone`. Shell file `00c-shell.txt`. |
| 01 | yes | 0 | `node26 work/scripts/effect.mjs reset --cap 01` | Stock fresh boot, three plants, Initialize All Settings Yes, harness teardown. |
| 02 | yes | 0 | `node26 work/scripts/effect.mjs reboot --cap 02` | Second boot from `work/out/reset/nvram.json`. No further setting changes. |
| 03 | yes | 0 | `node26 work/scripts/effect.mjs control --cap 03` | Same plants, no reset, menu exit so store M is saved. |
| 04 | yes | 0 | `node26 work/scripts/effect.mjs creboot --cap 04` | Second boot from `work/out/control/nvram.json`. No further setting changes. |

Counted emulator starts: 4. Cap: 5.
