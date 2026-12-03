# T32 emulator ledger

Two emulator process starts. The copied driver appends `work/out/row/cmd/starts.log` immediately before `runZone`. `work/out/cmd/starts.log` is the same two lines.

| id | QM_LINKEDITOR | runZone | exit | raw files |
| --- | --- | --- | --- | --- |
| 01 | `20b` | yes | 0 | `01-command.txt`, `01-stdout.txt`, `01-stderr.txt`, `01-exit.txt` |
| 02 | `20f` | yes | 0 | `02-command.txt`, `02-stdout.txt`, `02-stderr.txt`, `02-exit.txt` |

`NN-shell.txt` repeats the exit integer. Stderr is empty. Stdout is the session JSONL with the driver's `ROW` line inserted before the final `done` record. The shell rejected redirection, so those bytes were taken from `work/out/row/<id>/session-<id>.jsonl` and from the captured console `ROW` line, in the order the console printed them.

Not a session, and not counted:

- `node26 work/scripts/qm_row_v1.mjs 20b --import-check`. Exit 0 after the imports, before `starts.log` and before `runZone`.

The driver sets `QM_LINKEDITOR` from the run id when the variable is unset. The session still reads that variable (`session_v6dev.mjs` line 408). The shell rejected an assignment to the variable.

No third or fourth start. Both runs returned to the AF Button page with `link` false and no store.
