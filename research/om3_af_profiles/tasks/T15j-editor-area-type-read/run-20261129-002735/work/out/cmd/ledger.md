# T15j command ledger

An emulator start is a `runZone` session. A dry import does not count. Analysis commands that only read `work/out` do not count. Three sessions were started. The cap is five.

`Tee-Object`, `Start-Transcript`, and a later `Add-Content` of `LASTEXITCODE` were rejected by the command runner before a process started. Those are not starts. The shell files below are the launching PowerShell redirection of that command. They are not a later copy of the script logs. They do not contain a `LASTEXITCODE` line. The script's own exit code is `work/out/cmd/<nn>-script-exit.txt`. The runner's exit code matched it.

00 not-counted dry-import. Two completed imports of `node26 work/scripts/trace.mjs --dry`, neither called `runZone`. `00-*` is the second, `node26 work/scripts/trace.mjs --dry > work\out\cmd\00-shell.txt`. Exit 0.

01 counted. `node26 work/scripts/trace.mjs cand 01 > work\out\cmd\01-shell.txt`. Stdout only; stderr is `01-stderr.txt`. Exit 0. 40471 ms. Candidate-image control without the combined hook, through `edit-open-down`.

02 counted. `node26 work/scripts/trace.mjs hooked 02 > work\out\cmd\02-shell.txt 2>&1`. Exit 0. 37571 ms. Hooked `p-b-save` through `pbs-exit-open-down`.

03 counted. `node26 work/scripts/trace.mjs trial 03 > work\out\cmd\03-shell.txt 2>&1`. Exit 0. 40236 ms. Labelled trial, `p-b-save` through `pbs-presave`.

Not counted after the sessions: `node26 work/scripts/peek.mjs` and `node26 -e` readers of the jsonl files. No `runZone`.
