# Copies of the T30 dev driver

Source (unchanged in `ref\`):

- `ref/tasks/T30-v29-harness/dev/edge/qm_v1.mjs` → `work/scripts/qm_v1.mjs`
- `ref/tasks/T30-v29-harness/dev/edge/afon_hooks_qm.mjs` → `work/scripts/afon_hooks_qm.mjs`
- `ref/tasks/T30-v29-harness/dev/codec_v4.mjs` → `work/scripts/codec_v4.mjs` (the hook's `./codec_v4.mjs` import)

`afon_hooks_qm.mjs` and `codec_v4.mjs` are byte copies. No behaviour change. The hook's claim at `0x61081e41` and `0x61081e59` is the T30 claim.

`qm_v1.mjs` is the T30 driver plus passthrough observers. The edge body is the T30 `edgeBody`. `QM_EDGE=1` selects it. Nothing in the hook, OM-Emu, or the run-11 harness was edited.

## Revision used by starts 01 and 02

- Write watchpoints on `0x6246593c`, `0x62465954`, and the uncached aliases `0xa246593c`, `0xa2465954`. Armed in `install` and restored by `clearWatch`. `armWatch` keeps those ranges and routes their hits to the same log.
- Each value change is appended to `mode-changes`. Repeated stores of the same value from the same pc collapse in `mode-writes`.
- `sample` reads both words. `edgeBody`'s `note` records them. `k` sets `currentOp` and `record`.
- A passthrough observe on `0x610b9e01` logs the first constructor entries. It printed nothing: the constructor did not run after `install`.

## Revision used by starts 03 and 04

The revision above, plus:

- An observe on the publisher store `0x610ba1b2`. It logs the destination base (`A0 - 0xc`) and the source base (`A1 - 0x20`). When the destination is the Right-key object `0x62465930` and the source base is in `0x60000000..0x6fffffff`, it arms write watchpoints on source+0x20 and source+0x38 together with the four mode-word ranges.
- Those source hits go to `source-changes`. The publish log goes to `source-pubs`.
- `QM_INEDIT=1` selects `ineditBody`, a stock-only sequence added in this copy: free Right (opens the direct screen), Right again, AF-ON down, a Right while AF-ON is held, OK via `home`, then a free Right. Start 03 used it. Start 04 set `QM_EDGE=1` and ran the unchanged `edgeBody`.

The script was not edited between start 03 and start 04.
