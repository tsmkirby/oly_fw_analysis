# Setup writes

Harness getter calls are reads. They are not listed. `still_movie` 2 and `mode_dial` 2 are switch inputs after the open, not cell writes. `positions()` on every counted start reported `mode_dial` 2 and `still_movie` 2.

Save witness was off on every start (`saveWitness: false`). The `MenuLab._s_nand_write` patch in `session_v5.mjs` was not installed.

## Every session: zoneK1e boot, before the body

Accepted K1e construction from `plan_v15.mjs` `bootOps`, not a silent stock default. Both link cells are 1 on the first sample of sessions 02, 03 and 04.

| op | key | index | value | bytes | reason |
| --- | --- | --- | --- | --- | --- |
| `zone-link-1db1` | `0x1db1` | 0 | 1 | 1 | Orientation Linked AF Target Mode. Accepted K1e construction. |
| `zone-link-1dc1` | `0x1dc1` | 0 | 1 | 1 | Orientation Linked AF Target Point. Accepted K1e construction. |

The same boot also runs the K1e setup list, the pose `landscape` attach, and the focus bring-up (`zk1e-init-*`, `zk1e-take-focus-*`, `zk1e-lever`, `zk1e-focus-*`). Those are calls, not stores issued by this script. They are why the consumer is already non-zero at the first sample.

## Session 02 only

| op | key | index | value | bytes | reason |
| --- | --- | --- | --- | --- | --- |
| `offer-c1` | `0x5a11` | 5 | 1 | 1 | Trial write so the stock dial can select custom zone C1. Live availability cell. |

Sessions 01 and 03 do not include this write. Session 03's dial ring therefore has no C1–C4.

## Session 04 only: mirror seed

| op | address | bytes | value | reason |
| --- | --- | --- | --- | --- |
| `mirror-seed` | `0xa031eeb0` and the alias `0x6031eeb0` | 71 | zone 1 at indices 0, 2, 4; position 400 at banks 0, 2, 4 (offset `0x0a`) and at current offset `0x22`; kind 0 at `0x20`; size 0 at `0x08`; remaining bytes `0xFF` | Trial write so the AF-ON publication has a non-centre Single point, distinct from the live centre 526. |

`writeMirrorBytes` from `afon_hooks_v14.mjs` writes both addresses. The live cells were still 526 on the next sample.

## Session 04 only: inherited session_v5 H construction

`runZone` takes this path because the spec's image is `candidate`. The stock sessions (`image: 'stock'`) do not. Source: `session_v5.mjs` lines 349–369. These writes are the harness's H menu slot for UI id `0x3D6F`, not AF target cells. The hooks on `0x6041931e`, `0x6041937f`, `0x60419446` and `0x60419696` passthrough unless the UI id is `0x3D6F`.

| address | bytes | what |
| --- | --- | --- |
| `PAGE27 + 4` (`0x6158f0fc`) | 8 | page pointer `0x6031e930`, count 3 |
| `SOURCE + 4` (`0x61529cec`) | 8 | source pointer `0x6031e928`, count 3 |
| `TABLE_PTR` (`0x6150f5f0`) | 8 | table pointer and count 3 |
| `BIND_RAM` (`0x60320000`) | binding copy plus a 24-byte extra record | binding directory, UI id `0x3D6F` written into the extra record |
| `DIR + 4` (`0x615cc938`) and `DIR + 8` | 4 and 2 | directory pointer and count |
| `NODE` (`0x6031e9b8`) and the bucket at `BUCKET_BASE + (0x3D6F & 0x7f)*4` | 8 and 4 | descriptor node for UI `0x3D6F` |

`afon_hooks_v14.installCombined` also hooks the getter `0x60063380` and the setter `0x60063431`. That is why session 04's setter observe list is empty: the hook occupies the setter. The hook was not modified.
