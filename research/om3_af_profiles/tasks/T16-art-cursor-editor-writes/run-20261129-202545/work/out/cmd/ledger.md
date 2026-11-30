# Command ledger

Capture: each `node26` command below ran in PowerShell with stdout redirected to `NN-stdout.txt` and stderr to `NN-stderr.txt` in that same invocation. That invocation then printed `LASTEXITCODE=`. Runs 01 through 05 each printed `LASTEXITCODE=0`. `NN-shell.txt` was assembled from those two streams plus that exit line. `NN-cmd.txt` is the command.

An emulator start is an `open_session`. A dry import starts none and is not counted. Eight sessions were opened.

| id | kind | open_session | exit | records |
| --- | --- | --- | --- | --- |
| 00 | dry import | 0 | 0 | `00-cmd.txt`, `00-stdout.txt`, `00-stderr.txt`, `00-shell.txt` |
| 01 | discover | 2 | 0 | `01-cmd.txt`, `01-stdout.txt`, `01-stderr.txt`, `01-shell.txt`, `work/out/q3.jsonl`, `work/out/nvram/q3.json`, `work/out/screens/q3-*.png` |
| 02 | effect | 1 | 0 | `02-*.txt`, `work/out/q3b.jsonl`, `work/out/nvram/q3b.json`, `work/out/screens/q3b-*.png` |
| 03 | color | 1 | 0 | `03-*.txt`, `work/out/q3c.jsonl`, `work/out/nvram/q3c.json`, `work/out/screens/q3c-*.png` |
| 04 | commit | 1 | 0 | `04-*.txt`, `work/out/q3d.jsonl`, `work/out/nvram/q3d.json`, `work/out/screens/q3d-*.png` |
| 05 | trial | 3 | 0 | `05-*.txt`, `work/out/q4.jsonl`, `work/out/nvram/q4.json`, `work/out/screens/q4-*.png` |

Total `open_session`: 2+1+1+1+3 = 8.

One earlier dry import of `probe_v1.mjs dry om-emu` also started no session. It printed the same JSON as run 00 and was not file-captured, because `work/out/cmd` did not exist yet. Run 00 is the captured repeat.
