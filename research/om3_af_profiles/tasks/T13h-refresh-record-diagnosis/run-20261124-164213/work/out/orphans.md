# Orphans in `refresh-disp-seed-a.jsonl`

The retained record has 63,967 orphan rows (`OBSERVED-EMU`, end row `orphans` 63967; `work/out/analysis.json` `kinds.orphan`). An orphan is a `noteGetter` record taken while no refresh window is open and `outsideCategory()` is null (`STATIC`, `refresh_v4.mjs` lines 97–114; `real_v7.mjs` line 128: `asserting ? 'assert' : (phase === 'edges' ? null : phase)`).

Two populations. The class of each return site is the instruction immediately before `back` on the T6-patched main image (`STATIC`, `inputs/00_0100_50000020.decoded.bin` plus `ref/analysis/button-af/readiness/t6-afon-target-size-position/out/overlay-changed-bytes.csv`, 3,262 bytes, stock byte checked before each write). `CALL d32` is opcode `0xDD` (7 bytes); `CALL d16` is opcode `0xCD` (5 bytes). The target is `(site + displacement) >>> 0`. The getter is `0x60063380`.

| class | return sites | records | null `ret` |
|---|---:|---:|---:|
| getter (`CALL` reaches `0x60063380`) | 60 | 40,305 | 0 |
| memcpy (target `0x50002909`) | 68 | 8,945 | 8,945 |
| memset (target `0x50002a15`) | 161 | 8,835 | 8,835 |
| free (target `0x60024018`) | 10 | 871 | 871 |
| malloc (target `0x60023fe6`) | 10 | 861 | 861 |
| core-id (target `0x50002900`) | 1 | 618 | 0 |
| other call targets | 29 | 3,532 | 339 |
| total | 339 | 63,967 | 19,851 |

`OBSERVED-EMU` for the counts, `STATIC` for the class. Source: `work/out/orphan-by-site.csv` (one row per return site, with `tMin` and `tMax`) and `work/scripts/orphan-sites.mjs`. The 977 `(back, key, index)` triples, with counts and time bounds, are `work/out/orphan-triples.csv`. Of those triples, 348 are the getter class (`work/out/breakdown.json` `realOrphanTriples`).

## Are they firmware calls of `0x60063380`?

40,305 are. Every one of those 60 return sites is a direct `CALL d32` whose target is `0x60063380`, and every one of those records has a return value. The dominant site is `0x6041a202`: 34,266 orphan records, 0 nulls. The bytes at `0x6041a1fb` are `dd8591c4ffc00c` (`STATIC`, patched image). That is `CALL d32` and the return address is `0x6041a202`. The same site is the return of all 173 real getter calls inside the windows.

The overlay-inserted builder call is the same shape. Stock `inputs/00_0100_50000020.decoded.bin` is `0xFF` at file offset `0x00a6e6f5` (runtime `0x60a8f715`). After the T6 overlay the bytes are `dd6b3c5dffc00c`, `CALL d32` to `0x60063380`, return `0x60a8f71c` (`STATIC`, `work/out/tables.json` `decoded`).

The other 23,662 orphan records are shared-finish records. The instruction before `back` calls memcpy, memset, malloc, free, core-id, or one of 29 other functions. They are created because the getter hook replaces `h.finish` on the shared HLE object (`STATIC`, `afon_hooks_v7.mjs` lines 229–242; `hle.mjs` line 270 calls `stub(this, result)`, so `h` is that object). memcpy, memset, malloc and free then call that same `finish` (`STATIC`, `hle.mjs` lines 292–308). The addresses match the E147 port of the flash library:

- `A(0x3FFE18EA) = 0x3FFE18E9` (`ports.mjs` line 8). `runtime` of that is `0x50002909` (`hle.mjs` line 59, `IMAGE_BASE` `0x60021020`). memcpy.
- `A(0x3FFE19F6) = 0x3FFE19F5`. `runtime` is `0x50002a15`. memset.
- `A(0x50002FDC) = 0x50002FC6` (`ports.mjs` line 12). `runtime` is `0x60023fe6`. malloc.
- `A(0x5000300E) = 0x50002FF8`. `runtime` is `0x60024018`. free.
- `models.mjs` `flash_core_id` `0x3FFE18E0`. `runtime` is `0x50002900`. core-id finishes with `d0` (`hle.mjs` line 310), so those 618 records have a return.

`INFERRED`: the 23,662 rows are the wrapped `finish` of those stubs, recorded with `key = d0 & 0xffff` and `index = d1 & 0xffff`. They are firmware executions of the stubs during the session. They are not calls of the getter. T13c finding 3 keeps non-sentinel getter entries. It does not ask the recorder to keep a memcpy finish.

## Time against operations, windows, and setup

Orphan times run from `4689872420` to `12046996040` (`OBSERVED-EMU`). The seed-category outside records occupy `4356216020`–`4673189600` (1,726 records) and end before the first orphan. Setup runs before `install`, and `install` is what attaches the recorder (`STATIC`, `plan_v2.mjs` lines 4–6 and 204–222; `real_v7.mjs` lines 265–269). The nine setup operations, the plants (`0x84d1`, `0x1dd1`, `0x99a1`), the links (`0x1db1`, `0x1dc1`) and the seed mirror are therefore absent from the orphan list. Their getter traffic, once the recorder is installed and while `phase` is still `seed`, is the 1,726 seed-category rows.

`prepare` sets `phase = 'edges'` and then calls `frame('boundary')` (`STATIC`, `real_v7.mjs` lines 271–278). From then on `outsideCategory()` is null except while an assertion read is running. Each edge dispatches the key (`gate_v3.mjs` lines 59–63, `kernel.deliver`) and then `settleWindow` (`real_v7.mjs` lines 298–323): `idle(25)` and `frame('boundary')` until the bound. Capture and `identityNow` run under `asserting` (`real_v7.mjs` lines 232–235), so those reads are the 28 assert-category rows, not orphans.

`INFERRED` from that phase machine plus the observed times: every orphan falls in an advancing harness step (T13c finding 4: `frame('boundary')`, `kernel.deliver`, `idle_slice`). Placement against `log.jsonl` settle intervals (`OBSERVED-EMU`, `work/out/tables.json` `edge`; `t0` values are in `work/out/breakdown.json` `edges`):

| interval | getter | spill | spill null | total |
|---|---:|---:|---:|---:|
| before e0 settle (`t < 4723238060`) | 1,228 | 707 | 644 | 1,935 |
| settle e0 | 1,995 | 1,438 | 1,105 | 3,433 |
| settle e1 | 3,035 | 1,882 | 1,517 | 4,917 |
| gap e1..e2 | 1,258 | 637 | 556 | 1,895 |
| settle e2 | 2,932 | 1,542 | 1,294 | 4,474 |
| gap e2..e3 | 1,601 | 667 | 588 | 2,268 |
| settle e3 | 2,942 | 1,464 | 1,238 | 4,406 |
| gap e3..e4 | 1,227 | 694 | 641 | 1,921 |
| settle e4 | 2,971 | 1,772 | 1,489 | 4,743 |
| settle e5 | 3,345 | 2,014 | 1,688 | 5,359 |
| settle e6 | 2,176 | 1,439 | 1,182 | 3,615 |
| gap e6..e7 | 0 | 1 | 0 | 1 |
| settle e7 | 3,014 | 1,784 | 1,503 | 4,798 |
| settle e8 | 3,214 | 1,937 | 1,627 | 5,151 |
| gap e8..e9 | 1,224 | 704 | 649 | 1,928 |
| settle e9 | 2,965 | 1,783 | 1,489 | 4,748 |
| gap e9..e10 | 0 | 2 | 0 | 2 |
| settle e10 | 2,011 | 1,286 | 1,049 | 3,297 |
| gap e10..e11 | 985 | 570 | 497 | 1,555 |
| settle e11 | 2,182 | 1,338 | 1,095 | 3,520 |
| after e11 | 0 | 1 | 0 | 1 |
| total | 40,305 | 23,662 | 19,851 | 63,967 |

The gap rows are the next edge's key delivery, which runs before that edge's `settle.t0`. The before-e0 row is `prepare`'s frame after `phase = 'edges'` plus e0's key delivery. The first orphan time equals window `r1` (`4689872420`), which is before e0's `t0`.

Against the windows (`OBSERVED-EMU`, `work/out/analysis.json` `orphans.place`): 0 before the first window, 49,259 share a window's exact timestamp, 14,600 fall strictly between windows, 108 have `t` greater than the last window (`r32` at `11872000000`). Strictly-inside is 0 because every window has `tEntry === tEnd` (`work/out/breakdown.json` `wins`, `span` 0). The clock does not advance inside `0x61184dd6`, so a shared timestamp means the record was taken outside the refresh call, in the same lab-time quantum.

The 40,305 getter orphans deserve a declared category. They are firmware getter calls (non-sentinel; the sentinel filter in `real_v7.mjs` lines 185–198 drops direct harness `l.call` before recording) during advancing steps, and `phase === 'edges'` leaves them with no category. Live firmware produces them on every edge. The 23,662 spill orphans do not deserve a getter category. They are an instrumentation defect; see `work/out/nulls.md`.

## Display-relevant orphans

114 orphan records use the display keys, all in the getter class, all with a return (`OBSERVED-EMU`, `work/out/analysis.json` `displayKeys`; backs from `work/out/tables.json` `dispBacks`):

| key | index | back | n |
|---|---:|---|---:|
| `0x1dd1` | 0 | `0x609b3c99` | 19 |
| `0x1dd1` | 1 | `0x609b3caa` | 19 |
| `0x1e01` | 0 | `0x609b3cee` | 19 |
| `0x1e01` | 0 | `0x60a8f789` | 12 |
| `0x1e71` | 0 | `0x60a8f15f` | 7 |
| `0x1e71` | 0 | `0x6041a202` | 38 |

`0x60a8f789` is the AF-ON builder's `RET_PLUS9` (`STATIC`, `afon_hooks_v7.mjs`). `0x6041a202` is the return site of every in-window getter call.

Ten return sites appear both inside a window and as orphans (`OBSERVED-EMU` + `STATIC`, `work/out/tables.json` `sharedBoth`). One of them is the getter site. The other nine are spill sites.

| back | class | in windows | orphans | orphan nulls |
|---|---|---:|---:|---:|
| `0x6041a202` | getter `0x60063380` | 173 | 34,266 | 0 |
| `0x610cd723` | memcpy | 14 | 1,718 | 1,718 |
| `0x6041aee8` | other, target `0x60419315` | 66 | 1,238 | 0 |
| `0x610f3a78` | memcpy | 144 | 408 | 408 |
| `0x60411ca6` | memset | 33 | 383 | 383 |
| `0x601f22bc` | memset | 33 | 383 | 383 |
| `0x601f22ca` | memset | 33 | 383 | 383 |
| `0x601f22d8` | memset | 33 | 383 | 383 |
| `0x610f3b48` | memcpy | 116 | 178 | 178 |
| `0x610f3b99` | memcpy | 116 | 178 | 178 |

34,266 of the getter orphans use the site the windows use. 38 of those are key `0x1e71` index 0. The largest getter keys outside the three display keys, by record count, start `0x52b1` (2,662), `0x8551` (1,783), `0x85c1` (1,667), `0x5611` (1,501), `0x52c1` (1,358) (`work/out/breakdown.json` `topRealKeys`).

34 further orphan records are AF-ON substitutions (`substituted: true`), all with a return: 17 of key `0x99a1` index 0 ret 2, and 17 of key `0x88b2` index 0 ret 529, both with `back` `0x6041934a` (`work/out/tables.json` `subst`). The hook at `0x6041935b` writes those rows itself (`STATIC`, `afon_hooks_v7.mjs` lines 547–568) and records `r.mdr` of the function that contains the call. The bytes at `0x6041935b` are `cd9e0e0004`, `CALL d16` to `0x6041a1f9` (`STATIC`, `work/out/tables.json`). That target is the size-call function, not the getter.
