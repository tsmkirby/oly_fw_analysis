# T15k command ledger

An emulator start is a `runZone` session. A dry import does not count. Analysis commands that only read `work/out` do not count. Three sessions were started. The cap is four.

`Tee-Object` and `Add-Content` were rejected by the command runner before a process started. Those are not starts. Each shell file is the launching PowerShell redirection `> work\out\cmd\<nn>-shell.txt 2>&1` of that command. PowerShell writes that file as UTF-16. The same command then appends `LASTEXITCODE=` as UTF-16 from `$LASTEXITCODE`. The script's own exit code is `work/out/cmd/<nn>-script-exit.txt`. The runner's exit code matched it for 00, 02, and 03. Start 01's runner transcript also printed an `Out-File` lock message; the retained `01-shell.txt` is the completed session log and ends with `LASTEXITCODE=0`, and `01-script-exit.txt` is 0.

00 not-counted dry-import. `node26 work/scripts/trace.mjs --dry`. Several completed imports, none called `runZone`. `00-*` is the last, `node26 work/scripts/trace.mjs --dry > work\out\cmd\00-shell.txt 2>&1`, with `LASTEXITCODE=0` appended in that command. Exit 0.

01 counted. `node26 work/scripts/trace.mjs hooked 01 > work\out\cmd\01-shell.txt 2>&1`. Exit 0. 37292 ms. Clean hooked `p-b-save` through `pbs-exit-enter`. Combined AF-ON hook, pose hooks, session `0x120b`. No trial write and no getter divert.

02 counted. `node26 work/scripts/trace.mjs trial-a 02 > work\out\cmd\02-shell.txt 2>&1`. Exit 0. 40088 ms. Trial A: mirror `0x5a11[5]` = the live byte, both aliases, immediately before `pbs-exit-enter`, then Up, Down and OK through `pbs-presave`.

03 counted. `node26 work/scripts/trace.mjs trial-b 03 > work\out\cmd\03-shell.txt 2>&1`. Exit 0. 40341 ms. Trial B: getter passes `0x5a11` through to the live cells from hook installation, through `pbs-presave`.

Not counted after the sessions: `node26 work/scripts/compare.mjs`, `node26 work/scripts/manifest.mjs`, and `node26 -e` readers of the jsonl files. No `runZone`.
