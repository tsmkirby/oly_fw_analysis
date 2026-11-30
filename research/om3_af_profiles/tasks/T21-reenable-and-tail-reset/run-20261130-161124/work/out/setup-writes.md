# Setup writes

`runZone` was called with `saveWitness: false` in every capture, including the tail sessions. `session_v5.mjs` lines 292–317 did not replace `hle.finish`.

Start 05 is the run that rewrote this file. Its candidate session and its three hook-free sessions (`stock-a`, `stock-b`, `stock-c`) use the run-11 `zoneK1eSession` boot prefix from `plan_v15.mjs` (setup, landscape pose, `0x1db1` and `0x1dc1` link sets), the candidate image, the T8 overlay, help and the row label. The candidate session installs `afon_hooks_v14` unchanged. The stock sessions do not. The tail sessions are listed at the bottom. They use the same boot without the two link sets, the stock image, and no overlay.

## Inherited session_v5.mjs construction writes

These run because `candidate: true` (the image is the candidate image). Line numbers are `session_v5.mjs`. They apply to every re-enable session, candidate and stock. The tail sessions use `image: 'stock'` and do not install this block.

| write | address | bytes | line |
| --- | --- | --- | --- |
| value getter hook | native `0x6041931e` | returns the profile byte for UI `0x3d6f` | 352 |
| value setter hook | native `0x6041937f` | one byte at `0xa031e920` and the same byte at `0x6031e920` when UI is `0x3d6f` | 353–355 |
| mapped getter hook | native `0x60419446` | returns `0xA70F` for that UI | 357 |
| index getter hook | native `0x60419696` | returns 0 for that UI | 358 |
| page pointer | `0x6158f0f8+4` | 8 bytes, pointer `0x6031e930`, count 3 | 359 |
| source pointer | `0x61529ce8+4` | 8 bytes, pointer `0x6031e928`, count 3 | 360 |
| table redirect | `0x6150f5f0` and `+4` | table `0x6031ea00`, count 3 | 361 |
| binding copy | `0x60320000` | 416 records from `0x615c540c` plus one extra record | 362–365 |
| directory | `0x615cc934+4` and `+8` | binding RAM, count 417 | 366 |
| lookup node | `0x6031e9b8` | descriptor `0x6031e9a0` and the previous bucket head | 367–369 |
| lookup bucket | `0x62a84970 + (0x3d6f & 0x7f)*4` | points at the new node | 369 |
| face hook | native `0x611f7f42` | may store face `0x6031ea48` | 370–378 |

The two profile-byte destinations are `0xa031e920` (`PROFILE`) and `0x6031e920` (`PROFILE_CACHED`), `session_v5.mjs` lines 28–29 and 355.

## 0x120b matrix override

`session_v5.mjs` lines 274–280. `UIIN_ENTRIES.set` installs the single `0x120b` matrix entry. The emitted step is `harness-120b`. Both sessions.

## Pose register-buffer writes

STATIC, `ref/tasks/T7-orientation-producer/run-20261119-072701/work/scripts/pose.mjs`. `attachPose` runs because the role is not a display role (`real_v24.mjs` `constructionOf`). The destination is the caller buffer in A0, not a fixed address.

- Lines 87–93: sync read of register `0x0f` writes `0x70` as the first byte of an `n`-byte buffer (`n` is `min(A1, 16)`).
- Lines 95–99: async read of register `0x20` writes the 14-byte sample. Landscape is `(x, y, z) = (0, -16384, 0)` at offsets 8, 10 and 12 (`sampleBytes`, lines 61–71). Any other register writes 14 zero bytes.
- Lines 107–108 call `ACC_INIT` `0x6006a436` and `ROTATE_INIT` `0x60077d18`, which exercise those reads.

## Harness setter calls observed this run

MDR `0xa2100007` at the settings setter `0x60063431`. Native OK on the availability rows is not in this list.

### candidate

No harness setter calls were observed.

### stock-a, stock-b, stock-c

Each hook-free session observed the two boot link sets and nothing else:

- op `zone-link-1db1` key `0x1db1` index 0 value 1
- op `zone-link-1dc1` key `0x1dc1` index 0 value 1

## Tail session

Stock image, no overlay, no AF-ON hook, `saveWitness: false`. Boot is the zoneK1e setup and landscape pose, without the `0x1db1` / `0x1dc1` link sets. Start 03, `work/out/cmd/03-stdout.txt`.

Trial writes, session s1 only. Recorded in `work/out/tail/s1/tail.json` `writes`:

- setter `0x60063431`, key `0x8b54` index 163, value 5 (fresh value was 2, readback 5). Reason: T15f reset witness. A return to the fresh word shows Initialize All Settings ran.
- `0x62959b65`, 26 bytes `0fa703620110210a892626ea82c4b61951280602041c04dfa700`, readback the same bytes. Reason: profile A codec v3, the same bytes as T20 run 03.

No harness setter calls were observed in the tail sessions beyond that labelled witness plant. The `0x120b` matrix override (`session_v5.mjs` lines 274–280) still runs. The pose register-buffer writes in `pose.mjs` lines 87–99 still run, because the role is not a display role. Session s2 writes nothing.
