# T15l command ledger

An emulator start is a `runZone` session. A dry import does not count. Analysis commands that only read `work/out` do not count. Three sessions were started. The cap is four.

PowerShell `>` and `Out-File` were rejected by the command runner before a process started. Those are not starts. The counted starts were launched by `cmd /c work\out\cmd\run-NN.cmd`. Each batch `call`s `node26` (it is `tools\bin\node26.cmd`) and redirects that process with `> work\out\cmd\NN-shell.txt 2>&1`. The same batch then appends `LASTEXITCODE=` and the cmd `ERRORLEVEL`, using a space before `>>` so a value of 0 is not parsed as a handle redirect. The shell files are that cmd capture. They are ASCII. `NN-stdout.txt` and `NN-stderr.txt` are script-side captures: `console.log` lines that start with `{` are written only to the stdout file, and every `stdout()` line is written to both the process and the stdout file.

00 not-counted dry-import. `node26 work/scripts/trace.mjs --dry 00`. The launching shell was PowerShell with no redirection, because `>` had just been rejected. There is no `00-shell.txt`. The script wrote `00-command.txt`, `00-stdout.txt`, `00-stderr.txt`, and `00-script-exit.txt`. Exit 0. Does not call `runZone`.

04 not-counted dry-import. `cmd /c work\out\cmd\run-04.cmd`. The batch invoked `node26` without `call`, so cmd did not return to append `LASTEXITCODE`. `04-shell.txt` is the redirected process output and has no `LASTEXITCODE` line. `04-script-exit.txt` is 0. Does not call `runZone`.

05 not-counted dry-import. `cmd /c work\out\cmd\run-05.cmd`. This batch uses `call`. The append line was `echo LASTEXITCODE=%CODE%>> file` with no space, and cmd parsed `0>>` as a handle redirect, so the line was not written into `05-shell.txt`. The launching cmd's own stdout, captured by the tool, was `LASTEXITCODE=` followed by `LASTEXITCODE=0`. `05-script-exit.txt` is 0. Does not call `runZone`.

Not counted, and not a dry import: `cmd /c work\out\cmd\run-echo-test.cmd` runs `node26 -e "process.exit(0)"` to check the spaced append. `echo-test.txt` is `LASTEXITCODE=0` with a trailing space. No harness import and no `runZone`.

01 counted. `cmd /c work\out\cmd\run-01.cmd`, which runs `node26 work/scripts/trace.mjs trial-c 01`. Exit 0. 39968 ms. Trial C, available with the mirror at 1: combined AF-ON hook, pose path, session `0x120b`, candidate image, T8 overlay. Just before `pbs-exit-enter`, live `0x5a11[5]` = 1 through the setter and mirror `0x5a11[5]` = 1 on both aliases, then Up, Down and OK through `pbs-presave`. `01-shell.txt` ends with `LASTEXITCODE=0`.

02 counted. `cmd /c work\out\cmd\run-02.cmd`, which runs `node26 work/scripts/trace.mjs trial-d 02`. Exit 0. 40417 ms. Trial D, available with passthrough: the same hook, with `0x5a11` getter passthrough from hook installation, and only the live write of 1 before `pbs-exit-enter`. `02-shell.txt` ends with `LASTEXITCODE=0`.

03 counted. `cmd /c work\out\cmd\run-03.cmd`, which runs `node26 work/scripts/trace.mjs control 03`. Exit 0. 42315 ms. Unavailable candidate control: no combined hook. The `zk1e` ops select the custom zone, then live `0x5a11[5]` = 0, then Up, Down and OK. `03-shell.txt` ends with `LASTEXITCODE=0`.

Not counted after the sessions: `node26 work/scripts/peek.mjs`, `node26 work/scripts/manifest.mjs`, and `node26 -e` readers of the jsonl files. No `runZone`.
