# Null returns in `refresh-disp-seed-a.jsonl`

20,937 records have `ret` null: 534 inside windows, 552 outside (seed 546, assert 6), 19,851 orphans (`OBSERVED-EMU`). The recomputed `problems()` histogram is 534 `null r*`, 552 `null-outside`, 19,851 `null-orphan`, plus 63,967 `orphan`, total 84,904 (`work/out/analysis.json` `problems.total`). That matches the retained run. `refusedReturns` is empty: 0 `refusedReturn` rows, and `real_v7.mjs` lines 353–354 would have added a problem string if the list were non-empty.

Every null record fails the same static test. The instruction before `back`, on the T6-patched image, is a `CALL` whose target is not `0x60063380`. Every record whose preceding instruction does call `0x60063380` has a return: 41,475 such records (173 in windows, 997 outside, 40,305 orphans), 0 nulls (`OBSERVED-EMU` + `STATIC`, `work/out/breakdown.json` `tally`).

## Cause

The cause is (d) for all 20,937. The counts for (a), (b) and (c) are 0.

The getter hook, on its first entry, replaces `finish` on the shared HLE object (`STATIC`, `afon_hooks_v7.mjs` lines 229–242). The replacement calls `opts.onGetter` with `key = rr.d0 & 0xffff`, `index = rr.d1 & 0xffff`, `back = rr.mdr >>> 0`, and `ret = val.d0` when `val.d0 != null`, otherwise `ret` null. `stub(this, result)` (`hle.mjs` line 270) passes the HLE instance as `h`, so the replacement is the instance method. memcpy, memset and malloc call `finish` with `{ a0 }` only. free calls `finish` with no results (`hle.mjs` lines 292–308). `val.d0` is absent, so the wrapper stores `ret: null` and `noteGetter` sets `pending` (`refresh_v4.mjs` line 98). The wrapper does not install a return hook. Nothing later writes `ret`.

The call targets are the E147 runtimes of those stubs (`STATIC`, arithmetic in `work/out/orphans.md`):

| target | stub | window nulls | outside nulls | orphan nulls | total nulls |
|---|---|---:|---:|---:|---:|
| `0x50002909` | memcpy | 390 | 247 | 8,945 | 9,582 |
| `0x50002a15` | memset | 144 | 259 | 8,835 | 9,238 |
| `0x60023fe6` | malloc | 0 | 18 | 861 | 879 |
| `0x60024018` | free | 0 | 18 | 871 | 889 |
| other non-getter targets | — | 0 | 10 | 339 | 349 |
| total | | 534 | 552 | 19,851 | 20,937 |

The 339 orphan nulls at other targets are `0x6129278a` (262), `0x60068a54` (76) and `0x60023deb` (1) (`work/out/breakdown.json` `otherTargets`). The 10 outside nulls are the rest of that remainder. core-id (`0x50002900`, 641 records: 23 outside and 618 orphan) finishes with `d0` (`hle.mjs` line 310), so its `ret` is present. That is the same wrapper, writing a value because the stub passed `d0`.

`INFERRED`: a null `ret` in this record is a stub `finish` that did not pass `d0`, observed through the replaced shared `finish`. The key and index on those rows are `d0 & 0xffff` and `d1 & 0xffff` of the stub. For memcpy, `d0` is the byte count (`hle.mjs` line 297), which is why the in-window null keys are `0x8`, `0x38` and `0x148` rather than property keys. For memset, `d0` is the fill byte and `d1` is the length (`hle.mjs` line 293), which is why the repeated nulls are key `0x0` with index 4, 6 or 8.

### Why (a), (b) and (c) are empty

(a) A pending one-shot, or another hook, already holding the return site. The one-shot is installed only on the getter's passthrough path, and only when `l.hooks` does not already contain the site (`afon_hooks_v7.mjs` lines 303–321). The null rows are not created there. They are created by the wrapper, which installs nothing. The 41,475 direct getter calls all have a return, so a site that already held a hook did not leave a getter return null in this record.

(b) The `hook_rt` range guard. `real_v7.mjs` lines 201–204 refuse an address outside `[0x50000000, 0x70000000)` and push `refusedReturns`. The record has no `refusedReturn` row (`OBSERVED-EMU`). Every null `back` is inside that range, and the library targets above are inside it as well. The guard did not refuse these sites.

(c) A return hook installed and never fired. The passthrough one-shot is what fills a real getter return (`afon_hooks_v7.mjs` lines 315–318, `rec.ret = rr.d0 & 0xffff`). It fired for every direct getter call in this record: 0 nulls on those 41,475 calls. The null rows never had that hook installed.

A change that only adds or restacks return hooks would leave the 20,937 null rows in place. The wrapper writes them already finished, with `ret` null, at the stub's return address.

## In-window nulls

534 of the 779 in-window calls have `ret` null. All 534 are memcpy (390) or memset (144). The 173 real getter calls inside windows, all with `back` `0x6041a202`, have a return. The other 72 in-window calls with a return are finishes that passed `d0`: 66 at `back` `0x6041aee8` (the call targets `0x60419315`) and 6 substitutions at `back` `0x60419360` (`work/out/tables.json` `windowOther`).

`r0` is the stated example: 46 nulls of 55 calls, phase `seed`, `t` `4432000000`. The 9 calls with a return are 7 getter calls and 2 finishes that passed `d0`. The 46 nulls (`OBSERVED-EMU`, `work/out/breakdown.json` `wins[0]`):

| n | stub | back | key | index |
|---:|---|---|---|---:|
| 12 | memcpy | `0x610f3b48` | `0x8` | 265 |
| 12 | memcpy | `0x610f3b99` | `0x8` | 1 |
| 3 | memcpy | `0x610f3a78` | `0x8` | 16948 |
| 3 | memcpy | `0x610f3a78` | `0x8` | 16052 |
| 3 | memcpy | `0x610f3a78` | `0x8` | 62388 |
| 3 | memcpy | `0x610f3a78` | `0x8` | 29400 |
| 1 | memcpy | `0x610f3a78` | `0x8` | 16940 |
| 1 | memcpy | `0x610f3a78` | `0x8` | 16044 |
| 1 | memcpy | `0x610f3a78` | `0x8` | 62380 |
| 1 | memcpy | `0x610f3a78` | `0x8` | 29392 |
| 1 | memcpy | `0x610cd723` | `0x38` | 1076 |
| 1 | memcpy | `0x610cd723` | `0x148` | 980 |
| 1 | memset | `0x60411ca6` | `0x0` | 6 |
| 1 | memset | `0x601f22bc` | `0x0` | 4 |
| 1 | memset | `0x601f22ca` | `0x0` | 4 |
| 1 | memset | `0x601f22d8` | `0x0` | 4 |

The same four memset rows (key `0x0`, indexes 6, 4, 4, 4 at `0x60411ca6`, `0x601f22bc`, `0x601f22ca`, `0x601f22d8`) occur once in every window: 132 of the 144 memset nulls. `r7`, `r13` and `r21` each add 4 memset at `0x6128ace5` key `0x0` index 8.

26 windows have only those 4 memset nulls (the 11-call windows: 5 getter calls with returns, 2 finishes with `d0`, 4 nulls). `r0`, `r8`, `r16` and `r31` add the memcpy group above (42 memcpy + 4 memset = 46 nulls, 7 getter calls). `r13` and `r21` are that memcpy group plus the extra memset (42 + 8 = 50 nulls). `r7` is the same memcpy sites with larger counts (44, 44, 11, 11, 11, 11, plus the single rows) and the extra memset: 138 memcpy + 8 memset = 146 nulls. Per-window groups are `work/out/breakdown.json` `wins`.

## Outside nulls

552 outside nulls are the same stubs: memcpy 247, memset 259, malloc 18, free 18, and 10 at other targets. Seed holds 546 of them, assert holds 6 (`OBSERVED-EMU`). The 997 outside getter calls have returns, as do the 23 outside core-id calls.

## Smallest change to the mechanism

Causes (a) and (c) do not produce these nulls, so a return-hook change is not the fix. The smallest change that removes the nulls and keeps every real getter return (`description only`, not implemented):

Stop assigning `h.finish` on the shared HLE object (`afon_hooks_v7.mjs` lines 229–244). Leave the passthrough path (lines 303–324) as it is: it already records the entry and its one-shot already filled all 41,475 direct getter returns in this record. On each path inside the getter hook that calls `h.finish(r, { d0 })`, call `onGetter` with that `d0` before finishing, so those known returns stay in the record without watching every other stub. Leave the display hooks (lines 547–583) as they are: they already pass `ret` and `substituted: true`.

After that change the 534 in-window nulls, the 552 outside nulls and the 19,851 orphan nulls in this record would not be written. The in-window getter calls would still have their returns.
