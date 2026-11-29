# T15h profile B editor exit

Hooked replay is start 03 (`node26 work/scripts/trace.mjs hooked 03`, exit 0, 60874 ms). Stock control is start 01 (`node26 work/scripts/trace.mjs stock`, exit 0, 61935 ms). Rows below are `work/out/hooked/steps.jsonl` and `work/out/stock/steps.jsonl`, reduced in `work/out/hooked/report-rows.json`. The mirror decode is `profileOf` (`afon_hooks_v13.mjs` 98–112). The 13 unnamed `0x5b82` cells are indexes `[0,1,2,3,4,6,7,8,9,10,11,14,15]`, packed by `recordOfCells` and decoded by `codec_v3.decode`. Fixture B landscape is zone 6, position 58, dimensions all 3, kind 7, current 58. EXIF 6 and EXIF 8 are zone 2, position 526. `encode(fixture B)` is `[15,167,3,38,2,160,3,7,57,72,68,68,68,68,36,73,34,34,14,0,2,116,0,52,113,0]` (`work/out/cmd/00-stdout.txt`).

Landscape bank means zone, position, size, the ten dimension bytes, kind, and current. EXIF banks are reported beside it. `landLeft` is true when any landscape field differs from fixture B.

## 1. Per step, hooked

`OBSERVED-EMU`. The first step at which the landscape bank leaves fixture B is `pbs-exit-open-down` (the Up down-edge). `pbs-custom-flag-clear`, `pbs-zcand-custom-af-up`, and `pbs-exit-enter` still have `fullEqualsFixture` true.

Live and half-press targets are the same 10 bytes on every row below. From `pbs-zcand-custom-af-up` through `pbs-presave` they are `[58,0,7,0,3,0,3,0,0,0]`. At `pbs-custom-flag-clear`, before the custom AF-ON press, they are `[58,0,0,0,1,0,1,0,0,0]`.

Unnamed cells from `pbs-custom-flag-clear` through `pbs-exit-ok-down` (decode: landscape zone 1, position 58, dimensions `[1,1,3,3,3,3,3,3,3,3]`, kind 0, current 58; EXIF banks fixture B):

`[42767,8451,40962,1795,10297,17476,17474,18724,8738,512,29698,38656,87]`

Named cells `[5,12,13]` stay `[3200,3200,3200]` on every reported step, including the store.

| Step | Screen | Flag | Mirror landscape | Cells |
|---|---|---|---|---|
| `pbs-custom-flag-clear` | shooting | 0 | fixture B | zone 1, position 58, kind 0 (above) |
| `pbs-zcand-custom-af-up` | shooting | 0 | fixture B | same cells |
| `pbs-exit-enter` | shooting | 1 | fixture B | same cells |
| `pbs-exit-open-down` | direct | 1 | zone 1, position 58, dim `[1,1,3,3,3,3,3,3,3,3]`, kind 0, current 58 | same cells |
| `pbs-exit-open-up` | direct | 1 | same as open-down | same cells |
| `pbs-exit-back-down` | direct | 1 | zone 1, position 175, same dim, kind 0, current 175 | same cells |
| `pbs-exit-back-up` | direct | 1 | same as back-down | same cells |
| `pbs-exit-ok-down` | direct | 1 | same as back-down | same cells |
| `pbs-exit-ok-up` | shooting | 0 | same as back-down | store below |
| `pbs-presave` | shooting | 0 | same as back-down | same as ok-up |

EXIF 6 and EXIF 8 stay zone 2, position 526 on every row. Size stays 0.

Unnamed cells after the settle on `pbs-exit-ok-up`, and still at `pbs-presave` (decode: landscape zone 1, position 175, dimensions `[1,1,3,3,3,3,3,3,3,3]`, kind 0, current 175; EXIF banks fixture B):

`[42767,8451,61442,1802,10297,17476,17474,18724,8738,0,24066,36609,12]`

That decode is the mirror landscape at the store. The 26-byte record is `[15,167,3,33,2,240,10,7,57,40,68,68,66,68,36,73,34,34,0,0,2,94,1,143,12,0]`, the run-7 `got` array. It is not `encode(fixture B)`.

Hook store and load rows (`work/out/hooked/persist.json`), with the step they fell in:

| Op | Behaviour step | Why |
|---|---|---|
| `pbs-load` | `afon-load` | `load-op` |
| `pbs-zcand-zone-z0-up` | `afon-store` | `editor-exit` |
| `pbs-zcand-zone-z1-up` | `afon-store` | `editor-exit` |
| `pbs-zcand-zone-z2-up` | `afon-store` | `editor-exit` |
| `pbs-zcand-zone-z3-up` | `afon-store` | `editor-exit` |
| `pbs-zcand-zone-z4-up` | `afon-store` | `editor-exit` |
| `pbs-zcand-zone-z5-up` | `afon-store` | `editor-exit` |
| `pbs-exit-ok-up` | `afon-store` | `editor-exit` |

At `pbs-custom-flag-clear` the counters are already stores 6, loads 1. The exit window adds one store, on `pbs-exit-ok-up`, and no load. `pbs-presave` adds neither. The ok-up row's `before` cells are the pre-exit record; `after` is the record above. Named cells are unchanged (`afon_hooks_v13.mjs` 381).

## 2. The writer

`OBSERVED-EMU`. On `pbs-exit-open-down` the mirror watch recorded five JavaScript writes and zero CPU writes. Each stack is `writeByte` at `afon_hooks_v13.mjs:192`, called from the setter hook at `afon_hooks_v13.mjs:563`.

| Address | Bytes | Layout (`afon_hooks_v13.mjs` 78–88) | Landscape field |
|---|---|---|---|
| `0xa031eeb0` | `01` | `0x99a1[0]` | zone 6 → 1 |
| `0xa031eec6` | `01` | `0x1dd1[0]` | dim[0] 3 → 1 |
| `0xa031eec7` | `01` | `0x1dd1[1]` | dim[1] 3 → 1 |
| `0xa031eed0` | `00` | `0x84d1[0]` | kind 7 → 0 |
| `0xa031eed4` | `01` | `0x90d1[0]` | `aux90d1` (not a landscape-bank field) |

`STATIC`. The setter hook (`afon_hooks_v13.mjs` 560–568) runs when MODE is 1: it writes `r.a1` into the mirror slot and finishes the call. The live cells are left as they were. That is why the 10-byte target stays `[58,0,7,0,3,0,3,0,0,0]` while the mirror changes.

`OBSERVED-EMU`. `pbs-exit-back-down` adds two JavaScript writes and zero CPU writes. Stack: `writeU16` at `afon_hooks_v13.mjs:194`, called from the setter hook at `afon_hooks_v13.mjs:562`.

| Address | Bytes | Layout | Field |
|---|---|---|---|
| `0xa031eeba` | `af 00` | `0x5962[0]` | landscape position 58 → 175 |
| `0xa031eed2` | `af 00` | `0x88b2[0]` | current 58 → 175 |

No other reported step writes the mirror. The store on `pbs-exit-ok-up` encodes this mirror (`storeProfile`, `afon_hooks_v13.mjs` 369–372) after `leave` has set `storeOwed` (`395–411`, settle `691–695`).

## 3. Stock control

`OBSERVED-EMU`. Start 01 is plan session `zk1e` (`hooks` false, image `candidate`) plus the same Up, Down, OK pairs. There is no `enter` op: `real_v21.mjs:320` throws `enter` without the combined hook. Up is what opens the direct editor. The editor flag byte stays 255, because the combined hook is not installed. The combined hook's mirror is not the stock record; the stock rows are the live zone cells and the 10-byte target.

Custom zone at `custom-s1-down` and `custom-s1-up` (screen shooting): target and half-press `[58,0,7,0,3,0,3,0,0,0]`, `k99a1` `[6,0,2,0,2,0,5,5]`, `k84d1` `[7]`, `k1dd1` all 3, `k88b2` `[58]`, `k5962[0]` 58. Zone 6, kind 7, dimensions 3, position 58.

| Step | Screen | What changed |
|---|---|---|
| `stock-exit-open-down` | direct | `k88b2` and `k5962[0]` 58 → 19. Zone, kind, dimensions, and the 10-byte target stay custom. |
| `stock-exit-open-up` | direct | unchanged from open-down |
| `stock-exit-back-down` | direct | `k88b2` and `k5962[0]` 19 → 58. Zone 6, kind 7, dimensions all 3. |
| `stock-exit-back-up` | direct | same restored custom zone |
| `stock-exit-ok-down` | direct | same restored custom zone |
| `stock-exit-ok-up` | shooting | same custom target `[58,0,7,0,3,0,3,0,0,0]`, zone 6, kind 7, dimensions 3, position 58 |

After Up then Down, the custom zone is still a custom zone. It does not become a single target. Up moves the landscape position 58 → 19. Down puts 58 back. OK returns to shooting with that custom target.

## 4. A path that keeps profile B

`OBSERVED-EMU` trial, same process as start 03, after the faithful replay (`work/out/hooked/trial.json`). The flag-clear mirror was written back (`fullEqualsFixture` true, landscape fixture B). The alternate sequence was `enter`, then OK, with Up and Down omitted, because `pbs-exit-open-down` was the first departure. Result:

- `trial-enter`, `trial-ok-down`, `trial-ok-up`: landscape stays fixture B (`landLeft` false).
- `trial-ok-up` screen is `scp`, flag stays 1.
- Stores stay 7. No `afon-store` row. `recordEqualsEncodeB` is false. The stored record is still the faithful exit's single-target record.

`STATIC`. `leave` stores only when MODE is 1 and the screen leaves DIRECT (`afon_hooks_v13.mjs` 598–599, then 410 and the settle at 695). OK without opening DIRECT does not take that path. Opening DIRECT is the Up down-edge, and that edge is the write in section 2.

`INFERRED`. No key sequence in this plan both stores and keeps the mirror at fixture B. The minimal change that makes the stored record `encode(fixture B)` is in the hook, not in the plan: `storeProfile` should encode the mirror from entry (fixture B on this path, still intact at `pbs-exit-enter`), rather than the mirror after the MODE==1 setter writes. That stored profile is the custom zone the stock editor commits after Up, Down, and OK (zone 6, kind 7, dimensions 3, position 58).

For the AF-ON profile design, the record should be that committed custom zone. The setter policy ("Editor writes while MODE is 1 still update the mirror", `afon_hooks_v13.mjs:32` and 560–568) copies the direct editor's setter traffic into the mirror, and the exit store persists it. On this custom zone that traffic is a single-target landscape (zone 1, kind 0, first two dimensions 1, then position 175). The live target never adopts it. Stock's Up and Down only nudge the position and put it back.
