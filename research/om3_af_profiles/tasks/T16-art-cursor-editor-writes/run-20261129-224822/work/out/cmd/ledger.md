# Command ledger

An emulator start is an `open_session`. A dry import starts none and is not counted toward the eight-start cap. Eight sessions were opened, across the five launches 01–05.

## How the shell files were assembled

Runs 00–05 were each launched from PowerShell. That process redirected stdout to `NN-stdout.txt` and stderr to `NN-stderr.txt`, then read `LASTEXITCODE` in the same process. `NN-shell.txt` was written afterwards from those two streams plus a header. `NN-cmd.txt` is the command line.

Each shell header says this in its own words: the launching PowerShell redirected `node26` stdout and stderr to those files, `LASTEXITCODE` was read in that same shell immediately after the process, and the shell file was then written from those two streams. The header of every captured run records `LASTEXITCODE=0`. Stderr files are 0 bytes.

## Encoding defect

`NN-stdout.txt` is UTF-16 LE with a `FF FE` BOM. Decoded as UTF-16, run 01's stdout is 166 lines. The first line is JSON whose `step` is `open-session`. `work/out/q3.jsonl` has 166 JSON rows, the same count. The raw stdout files are the copy that reproduces the traces. The shell copies do not.

`NN-shell.txt` is a damaged assembly. The header is single-byte text. The embedded stdout is the UTF-16 byte stream read as UTF-8: the BOM becomes two U+FFFD characters, and the JSON that follows is interleaved with NUL bytes (run 00 has 361 NUL bytes in a 1105-byte shell; run 01 has 1336288 NULs). A UTF-8 reader therefore does not recover the JSONL from the shell copies.

## Attempts

| id | kind | open_session | exit | records |
| --- | --- | --- | --- | --- |
| pre-00 | dry import, uncaptured | 0 | not file-captured | No `pre-00-*.txt`. This earlier `node26 work/scripts/probe_v1.mjs dry om-emu` ran before `work/out/cmd` existed, so the redirect files were not kept. It started no session. The retained note from the original ledger is that it printed the same JSON as run 00. |
| 00 | dry import, captured repeat of pre-00 | 0 | 0 | `00-cmd.txt`, `00-stdout.txt`, `00-stderr.txt`, `00-shell.txt` |
| 01 | discover | 2 | 0 | `01-cmd.txt`, `01-stdout.txt`, `01-stderr.txt`, `01-shell.txt`, `work/out/q3.jsonl`, `work/out/nvram/q3.json`, `work/out/screens/q3-*.png` |
| 02 | effect | 1 | 0 | `02-*.txt`, `work/out/q3b.jsonl`, `work/out/nvram/q3b.json`, `work/out/screens/q3b-*.png` |
| 03 | color | 1 | 0 | `03-*.txt`, `work/out/q3c.jsonl`, `work/out/nvram/q3c.json`, `work/out/screens/q3c-*.png` |
| 04 | commit | 1 | 0 | `04-*.txt`, `work/out/q3d.jsonl`, `work/out/nvram/q3d.json`, `work/out/screens/q3d-*.png` |
| 05 | trial | 3 | 0 | `05-*.txt`, `work/out/q4.jsonl`, `work/out/nvram/q4.json`, `work/out/screens/q4-*.png` |

Total `open_session`: 2+1+1+1+3 = 8.

Runs 02, 03, and 04 each ended in one session. Their traces record `found: 0` and the note that a second session was not started. Run 01 opened a second session after the menu-close save. Run 05 opened three sessions.
