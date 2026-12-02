# T31 emulator ledger

One emulator process start. `work/scripts/t31.mjs` appends `starts.log` immediately before `runZone`.

| id | what | runZone | exit | raw files |
| --- | --- | --- | --- | --- |
| 01 | candidate page 27, T8 overlay unchanged, `afon_hooks_v14` `installCombined` unchanged | yes | 0 | `01-command.txt`, `01-stdout.txt`, `01-stderr.txt`, `01-exit.txt` |

`01-shell.txt` repeats the exit integer. Stderr is empty. Stdout is the session JSONL (44 lines), the same bytes the harness wrote to `work/out/screens/session-01.jsonl`.

Not a session, and not counted against the three-start budget:

- `node26 work/scripts/t31.mjs 01 --import-check`. Exit 0 after the imports, before `starts.log` and before `runZone`.

No setting was written by the driver. The getter probes in step `ui-probe` restore the registers. Every behaviour row in the JSONL carries its label. The overlay and `installCombined` are the unchanged run-11 pieces.
