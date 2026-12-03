# T36 emulator ledger

Two emulator process starts. The driver appends `work/out/cmd/starts.log` before `runZone`. Both lines are `01 observe` and `02 observe`. The budget is four starts. Two were used.

| id | command | exit | what the screen was | raw files |
| --- | --- | --- | --- | --- |
| 01 | `node26 work/scripts/t36.mjs 01` | 0 | AF tab, Subject Detection. `0x0dd2` and `0x01a8` were not requested. Boundary. | `01-command.txt`, `01-stdout.txt`, `01-stderr.txt`, `01-exit.txt` |
| 02 | `node26 work/scripts/t36.mjs 02` | 0 | AF Button page, then the AF Target Mode chooser. `GetString(0x0dd2)` once, `GetString(0x01a8)` once. | `02-command.txt`, `02-stdout.txt`, `02-stderr.txt`, `02-exit.txt` |

Stderr is empty. Stdout is the session JSONL plus the driver's `T36-SUMMARY` line. The shell rejected a redirected command, so those bytes were taken from the captured console, between the metadata markers, and the exit integer was taken from that capture.

`OM_EMU_MODEL=E147` and `OM_EMU_NVRAM=off` are set in the driver. Checkout argument `om-emu`. The added hooks are `observe()` on `0x610f56a6` and `0x610eaf25`. The copied `session_v6.mjs` still installs its own behaviour hooks and the overlay that puts kind 4, label `0x0dd2`, and the ten help records of `0x01a8` on the row. `linkRow` was left false.

Not a session, and not counted: `python -I work/scripts/static_t36.py`, `static_t36b.py`, `static_t36c.py`, `static_t36d.py`.

No third or fourth start.
