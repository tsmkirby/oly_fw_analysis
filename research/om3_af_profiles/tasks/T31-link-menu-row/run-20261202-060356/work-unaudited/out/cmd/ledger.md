# T31 emulator ledger

One emulator session. `starts.log` is appended by `work/scripts/t31.mjs` immediately before `runZone`.

| id | what | runZone | exit | raw files |
| --- | --- | --- | --- | --- |
| 01 | candidate page 27, T8 overlay, `afon_hooks_v14` `installCombined` unchanged | yes | 0 | `01-command.txt`, `01-stdout.txt`, `01-stderr.txt`, `01-exit.txt` |

`01-shell.txt` is the launcher exit, the same integer as `01-exit.txt`. Stderr is empty. Stdout is the session JSONL the harness writes to the process stream.

Not sessions, and not counted against the three-start budget:

- `node26 work/scripts/t31.mjs 01` once, before the resolve hook existed. Import of `afon_hooks_v14.mjs` failed (`ERR_MODULE_NOT_FOUND` for `../../ref/...`). Exit 1. No `starts.log` line. No `runZone`.
- `node26 work/scripts/t31.mjs 01 --import-check`. Exit 0 after the imports, before `starts.log` and before `runZone`.
- `node26 work/scripts/lang_t31.mjs`. Reads resource 0101 only. It did not return and did not call `runZone`.

The run directory has no `ref` junction, so `work/scripts/t31.mjs` resolves the harness's `../../ref` specifiers onto this workspace `ref`. No harness file was edited.
