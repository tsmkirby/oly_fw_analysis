# r2 setup writes

The unpatched display K1 session from run 1 stays the T13d comparator. It is not this control.
This control is the hook-free run-11 K1e session: `zoneK1eSession` in `plan_v15.mjs`, candidate image, T8 overlay, help, row label, `afon_hooks_v14` not installed.
The candidate size edit is native use of the stock size menu in the overlay session. It is not a direct setup write.
The availability bit changes are native OK on the stock availability row. They are not direct setup writes.

## Inherited session_v5.mjs §H writes

These run because `runZone` is called with `candidate: true` (the image is the candidate image). Line numbers are `session_v5.mjs`. They apply to the size session, the candidate availability session, and the hook-free K1e session.

| write | address | what | line |
| --- | --- | --- | --- |
| value getter hook | native `0x6041931e` | returns the profile byte for UI `0x3d6f` | 352 |
| value setter hook | native `0x6041937f` | writes the profile byte and the cached copy | 353 |
| mapped getter hook | native `0x60419446` | returns `0xA70F` for that UI | 357 |
| index getter hook | native `0x60419696` | returns 0 for that UI | 358 |
| page pointer | `0x6158f0f8+4` | 8 bytes, pointer `0x6031e930`, count 3 | 359 |
| source pointer | `0x61529ce8+4` | 8 bytes, pointer `0x6031e928`, count 3 | 360 |
| table redirect | `0x6150f5f0` and `+4` | table `0x6031ea00`, count 3 | 361 |
| binding copy | `0x60320000` | 416 records from `0x615c540c` plus one extra record | 362-365 |
| directory | `0x615cc934+4` and `+8` | binding RAM, count 417 | 366 |
| lookup node | `0x6031e9b8` | descriptor `0x6031e9a0` and the previous bucket head | 367-369 |
| lookup bucket | `0x62a84970 + (0x3d6f & 0x7f)*4` | points at the new node | 369 |
| face hook | native `0x611f7f42` | may store face `0x6031ea48` | 370-378 |

The image build that fills the descriptor from scratch does not run: every r2 session passes the T8 overlay CSV (`session_v5.mjs` lines 182-237). Help is on, so the installed help pointer is `0x6031ea6c`.

## 0x120b matrix override

`session_v5.mjs` lines 274-280. `UIIN_ENTRIES.set` installs the single `0x120b` matrix entry. The emitted step is `harness-120b`. This is a harness write on every r2 session, including the hook-free K1e control.

## Direct setup writes observed on the hook-free K1e session

Harness caller means MDR `0xa2100007`. These are the `zoneK1eSession` boot prefix, the pose and the two link sets, stopped before `zk1e-z0`.

- op `zone-link-1db1` key `0x1db1` index 0 value 1 return `0xa2100007`. zk1e bootOps, `plan_v15.mjs` `bootOps` for `0x1db1` index 0.
- op `zone-link-1dc1` key `0x1dc1` index 0 value 1 return `0xa2100007`. zk1e bootOps, `plan_v15.mjs` `bootOps` for `0x1dc1` index 0.

Every other setter in that session is caller firmware. Native keys selected C3 and cleared `0x5a11[7]` with OK. The return visit's OK left the bit at 0. That OK is a native key, recorded in `05-stock/avail.json` `reAttempts`, and it is not a setup write.
