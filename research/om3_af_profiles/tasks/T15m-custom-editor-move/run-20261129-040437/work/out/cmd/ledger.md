# T15m command ledger

An emulator start is a `runZone` session. A dry import does not count. Analysis commands that only read records do not count. Three sessions were started. The cap is four.

Each counted start, and the retained dry import, was launched by `cmd /c work\out\cmd\run-NN.cmd`. The batch `call`s `node26` and redirects that process with `> work\out\cmd\NN-shell.txt 2>&1`. The same batch then appends `LASTEXITCODE=` using a space before `>>`. The shell files are that cmd capture. `NN-stdout.txt` and `NN-stderr.txt` are script-side captures: `console.log` lines that start with `{` are written only to the stdout file, and every `stdout()` line is written to both the process and the stdout file. `NN-command.txt` and `NN-script-exit.txt` are written by the script.

00a not-counted dry-import, not retained as its own files. `cmd /c work\out\cmd\run-00.cmd` before `readGetterWord` was declared. The script threw `ReferenceError: readGetterWord is not defined` at the harness import and exited 1. `00-shell.txt` at that moment ended with `LASTEXITCODE=1`. It did not call `runZone`. The retry below replaced those files.

00 not-counted dry-import. `cmd /c work\out\cmd\run-00.cmd`, which runs `node26 work/scripts/trace.mjs --dry 00`. Exit 0. `00-stdout.txt` line 14 is `runZone-called false` and line 15 is `dry ok`. `00-shell.txt` ends with `LASTEXITCODE=0`. Does not call `runZone`.

01 counted. `cmd /c work\out\cmd\run-01.cmd`, which runs `node26 work/scripts/trace.mjs trial-e 01`. Exit 0. 40204 ms. Trial E, available, stock zone pair: combined AF-ON hook, pose path, session `0x120b`, candidate image, T8 overlay. Just before `pbs-exit-enter`, live and mirror `0x5a11[5]` = 1. After `seedWork` at that entry, `0x8b54[163]` and `[240]` = 6 on both aliases. Then Up, Down and OK through `pbs-presave`. `01-shell.txt` ends with `LASTEXITCODE=0`.

02 counted. `cmd /c work\out\cmd\run-02.cmd`, which runs `node26 work/scripts/trace.mjs trial-f 02`. Exit 0. 40318 ms. Trial F: the trial E writes, plus live `0x5871[0]` = 1 and `[1]` = 1 through the setter after `seedWork` and before Up. `02-shell.txt` ends with `LASTEXITCODE=0`.

03 counted. `cmd /c work\out\cmd\run-03.cmd`, which runs `node26 work/scripts/trace.mjs live-only 03`. Exit 0. 39995 ms. Live-only availability: only live `0x5a11[5]` = 1 before `pbs-exit-enter`. The getter is unchanged. `03-shell.txt` ends with `LASTEXITCODE=0`.

Not counted, before the sessions: `node26 work/scripts/compare-up.mjs` reads the retained T15j and T15l traffic and writes `work/out/q1-align.json`. No `runZone`.
