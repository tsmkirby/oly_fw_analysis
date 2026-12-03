# T35 start ledger

Seven runs. No eighth run and no retry. Each run is `node26` by name, working directory the workspace root. The same `cmd` process that launched `node26` wrote the exit file from `%ERRORLEVEL%`. Stderr is empty for all seven. The batch files under this directory clear the `QM_*` variables they do not set, then `call` `node26` and redirect the two streams.

The bundle `.mjs` files were copied to `work\scripts\` and hashed against `ref\tasks\T35-v29-dev-consolidation\bundle\SHA256SUMS` before the first run (`work\out\cmd\copy-hashes.txt`). All seven matched.

| id | command | environment | exit | reached runZone | note |
| --- | --- | --- | --- | --- | --- |
| 01 | `node26 work/scripts/codec_v4.test.mjs` | `QM_LINK`, `QM_EDGE`, `QM_SEED`, `QM_QMSAVE`, `QM_LINKOFF` cleared | 0 | no | Pure test. Not an emulator start. `codec_v4: 28/28`. |
| 02 | `node26 work/scripts/qm_v1.mjs cand q01` | those five cleared | 0 | yes | Unlinked quick move. |
| 03 | `node26 work/scripts/qm_v1.mjs cand q02` | `QM_LINK=1`; the other four cleared | 0 | yes | Linked, through All. |
| 04 | `node26 work/scripts/qm_v1.mjs cand q03` | `QM_EDGE=1`; the other four cleared | 0 | yes | Hold-boundary sequence. |
| 05 | `node26 work/scripts/qm_row_v1.mjs r04` | the five cleared; the driver sets `QM_LINKROW=1` | 0 | yes | Link row, no profile. |
| 06 | `node26 work/scripts/qm_row_v1.mjs r05` | `QM_SEED=1`, `QM_QMSAVE=1`, `QM_LINKOFF=1`; `QM_LINK` and `QM_EDGE` cleared; the driver sets `QM_LINKROW=1` | 0 | yes | Seeded profile, then link off and a quick-move save, each with a reload. |
| 07 | `node26 work/scripts/t34.mjs cand q06 rest` | the five cleared | 0 | yes | Step, ring, and portrait. |

Raw files for each run: `NN-command.txt`, `NN-stdout.txt`, `NN-stderr.txt`, `NN-exit.txt`. Each exit file is the integer `0`. `work\out\qm\cmd\starts.log` records `q01`, `q02`, `q03`, and `q06` immediately before `runZone`. `work\out\row\cmd\starts.log` records `r04` and `r05`.

The drivers set `OM_EMU_MODEL=E147` and `OM_EMU_NVRAM=off`. Checkout argument `om-emu`. Runs 02–07 were started together after run 01; each batch has its own environment, so `QM_LINK` and `QM_EDGE` did not cross runs.
