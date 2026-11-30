# T20 command ledger

Emulator process starts: 2 of the cap of 4. A start is a process that reaches `session.mjs`. The logger's failed spawn (row 02) did not create one.

| id | kind | exit | command | record |
| --- | --- | --- | --- | --- |
| 01 | emulator | 0 | `node26 om-emu/emu/bin/session.mjs --model E147 --nvram work/out/trial/nvram.json --no-card --osd-errors report --settle 200 --out work/out/trial --script work/scripts/trial-session.txt` | Runner returned one combined stream. No separate stdout, stderr, or same-shell exit file. Host image copied to `work/out/trial/nvram-run1.json` (same bytes as `nvram.json`). |
| 02 | logger | 127 | `node26 work/scripts/log-run.mjs 02 node26 om-emu/emu/bin/session.mjs --model E147 --nvram work/out/trial/nvram-run2.json --no-card --osd-errors report --settle 200 --out work/out/trial --script work/scripts/trial-session.txt` | `log-run-r1.mjs` spawned `node26` with no shell. `node26` is `tools\bin\node26.cmd`, so the child was ENOENT. Four files: `02-command.txt`, `02-stdout.txt` (empty), `02-stderr.txt`, `02-exit.txt` (`LASTEXITCODE=127`). |
| 03 | emulator | 0 | `node26 work/scripts/log-run.mjs 03 node26 om-emu/emu/bin/session.mjs --model E147 --nvram work/out/trial/nvram-run2.json --no-card --osd-errors report --settle 200 --out work/out/trial --script work/scripts/trial-session.txt` | Child command in `03-command.txt`. Four files. `03-exit.txt` is `LASTEXITCODE=0`. This is the cited trial. |

Static commands, not emulator starts:

- `node26 work/scripts/registry.mjs` (exit 0; wrote `work/out/registry-data.txt` and `work/out/registry-hits.json`)
- `node26 --input-type=module -e` import of `codec_v3.mjs` `encode(PROFILE_A)` (exit 0)
- `node26 --input-type=module -e` fd1 cursor and M-image halfword sum (exit 0)
- `node26 --version` → `v26.12.1`

Ghidra was not opened.
