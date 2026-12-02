# Command ledger

A process start is a `node26` process that constructs a Player and calls `open_session`. A dry import loads the firmware and does not construct a Player. `node26 --check` parses a script and is neither.

`OM_EMU_MODEL=E147` and `OM_EMU_NVRAM=off` are set by `work/scripts/launch.py` for every row. The checkout is `om-emu-touch`. Each row has the four raw files `work/out/cmd/<name>.cmd`, `.stdout`, `.stderr`, and `.exit`.

## Dry imports

| Name | Script | Exit file |
| --- | --- | --- |
| dry | `ed_v1.mjs` mode `dry` | `work/out/cmd/dry.exit` is `LASTEXITCODE=0` |
| dry2 | `ed_v2.mjs` mode `dry` | `work/out/cmd/dry2.exit` is `LASTEXITCODE=0` |

`ed_v1.mjs` looked for a return opcode whose second byte was `0xF0`–`0xF3` and reported no hit. `ed_v2.mjs` walks the instruction lengths and finds the return at `0x60419360`, bytes `df e0 14`. Both files are kept.

## Process starts

| # | Name | Script | Sessions opened | Exit |
| --- | --- | --- | --- | --- |
| 1 | seed | `ed_v2.mjs` mode `seed` | 2 (seed, reopen) | `LASTEXITCODE=0` |
| 2 | confirm | `ed_v2.mjs` mode `confirm` | 2 (route, reopen) | `LASTEXITCODE=0` |
| 3 | effects | `ed_v2.mjs` mode `effects` | 2 (route, reopen) | `LASTEXITCODE=0` |
| 4 | adjust | `ed_v2.mjs` mode `adjust` | 1 (the drag fault ended the first session) | `LASTEXITCODE=1` |
| 5 | adjust2 | `ed_v3.mjs` mode `adjust` | 8 (matrix, reopen, six drag sessions) | `LASTEXITCODE=0` |
| 6 | clean | `ed_v4.mjs` mode `adjust` | 7 (three filter matrices, Partial Color Up, three UI 2031 taps) | `LASTEXITCODE=0` |
| 7 | keys | `ed_v5.mjs` mode `adjust` | 3 (one fresh shooting screen per filter) | `LASTEXITCODE=0` |

Seven of the eight allowed starts were used. The eighth was not used.

The launch line for each start is the text of `work/out/cmd/<name>.cmd`.
