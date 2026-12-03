# T34 start ledger

A start is a `node26` process that reaches `runZone`. An import failure before `runZone` is not a start. Seven starts were used. The cap is eight.

| id | image | body | command | exit | shell | reached runZone | note |
| --- | --- | --- | --- | --- | --- | --- | --- |
| preflight | — | — | `node26 work\scripts\t34.mjs stock q01 edges` | 1 | — | no | `ERR_MODULE_NOT_FOUND` for `work\scripts\codec_v4.mjs`, before `runZone`. Not a start. The stderr file was overwritten by the successful q01 rerun. |
| q01 | stock | edges | `node26 work\scripts\t34.mjs stock q01 edges` | 0 | 0 | yes | Preset edges. C1 was not reached (offer set before the direct screen opened). |
| q02 | stock | rest | `node26 work\scripts\t34.mjs stock q02 rest` | 0 | 0 | yes | Preset edges completed. C1 still not reached. Portrait. |
| q03 | cand | edges | `node26 work\scripts\t34.mjs cand q03 edges` | 0 | 0 | yes | Quick move at each zone, including C1. |
| q04 | cand | rest | `node26 work\scripts\t34.mjs cand q04 rest` | 0 | 0 | yes | Quick-move step, outer ring, portrait without `refresh()`. |
| q05 | stock | step | `node26 work\scripts\t34.mjs stock q05 step` | 0 | 0 | yes | Preset bound rewrites, then C1 edges. |
| q06 | stock | more | `node26 work\scripts\t34.mjs stock q06 more` | 0 | 0 | yes | C1 step 1×1 and labelled 1×2. |
| q07 | cand | more | `node26 work\scripts\t34.mjs cand q07 more` | 0 | 0 | yes | Portrait after `hooks.refresh()`. |

Each counted start has `work\out\cmd\run-NN.cmd`, `NN-command.txt`, `NN-stdout.txt`, `NN-stderr.txt`, `NN-exit.txt`, and `NN-shell.txt`. The shell file is the `%ERRORLEVEL%` printed after `call` of the cmd file. `work\out\qm\cmd\starts.log` is written inside `openOne` immediately before `runZone`.

`node26 --check` was used on the driver and is not a start. `node26 work\scripts\peek-zones.mjs` only read `live-edges.json` and is not a start.

Switches, logged on q01 and repeated by every body: `still_movie` 2, `mode_dial` 2. `creative_dial` was already 1 and was not written. `OM_EMU_MODEL=E147`, `OM_EMU_NVRAM=off`. Checkout argument `om-emu`.
