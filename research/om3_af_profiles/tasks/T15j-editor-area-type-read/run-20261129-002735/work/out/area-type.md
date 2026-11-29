# T15j area-type read

Emulator only. `OM_EMU_MODEL=E147`, `OM_EMU_NVRAM=off`. Three counted sessions. The strict no-hooks session was not started.

Controls, named by what was installed:

- **Candidate-image control without the combined hook** (start 01). Candidate image, T8 overlay, pose hooks, the session `0x120b` override, and a passthrough log on getter `0x60063380` and setter `0x60063431` during `edit-open-down` only. `hooks` is false, so `installCombined` is not called. `work/out/cand/summary.json`. `work/out/cand/session.jsonl` lines 2, 3, and 10.
- **Hooked replay** (start 02). Same image and overlay, combined AF-ON hook, pose hooks, `0x120b`, and a log wrapped around that hook. Passthrough apart from the hook's own answers. Through `pbs-exit-open-down`. `work/out/hooked/summary.json`.
- **Labelled trial** (start 03). The hooked replay, plus one mirror write of `0x90d1[0]` before `pbs-exit-enter`. Through `pbs-presave`. `work/out/trial/summary.json` and `work/out/trial/trial-write.json`.

`STATIC` `real_v21.mjs` 278 installs the combined hook only when `spec.hooks` is true. `STATIC` `real_v21.mjs` 141–143 and 281 install `attachPose` for every non-display role. `STATIC` `session_v4.mjs` 271–278 installs `0x120b` on every `runZone`.

## 1. Hooked traffic on Up

`OBSERVED-EMU`. Start 02 replayed `p-b-save` from a clean session through `pbs-exit-enter` and Up's down edge (`pbs-exit-open-down`). The log is every getter and setter entry in that window: `work/out/hooked/traffic.jsonl`, 3177 calls, entry order. Firmware calls are answered by the hook (`via` `mirror` or `hook-constant`) or `passthrough`. `back` is `r.mdr`.

At the end of Up's down edge the mirror is zone 1, position 58, kind 0, aux `0x90d1` 1. The live cells stay zone 6, kind 7, position 58, live `0x90d1[0]` 2. `work/out/cmd/02-shell.txt` line 130. `work/out/hooked/samples.jsonl` line 130.

The setter that writes zone 1 is call 1504: setter `0x99a1[0]` value 1, `via` mirror, `back` `0x604193c7`, MODE 1. The kind and dimension setters from the same return are:

| n | call | value | via | back |
|---|---|---|---|---|
| 1502 | getter `0x99a1[0]` | 6 | mirror | `0x6041a202` |
| 1503 | setter `0x8b54[163]` | 1 | passthrough | `0x6041987e` |
| 1504 | setter `0x99a1[0]` | 1 | mirror | `0x604193c7` |
| 1526 | getter `0x84d1[0]` | 7 | mirror | `0x6041a202` |
| 1527 | setter `0x84d1[0]` | 0 | mirror | `0x604193c7` |
| 1532 | getter `0x1dd1[1]` | 3 | mirror | `0x6041a202` |
| 1533 | setter `0x1dd1[1]` | 1 | mirror | `0x604193c7` |
| 1537 | getter `0x1dd1[0]` | 3 | mirror | `0x6041a202` |
| 1538 | setter `0x1dd1[0]` | 1 | mirror | `0x604193c7` |

`OBSERVED-EMU`. The reads that precede those setters, among LAYOUT keys, still return the pre-edit mirror: zone 6, kind 7, dimensions 3 and 3, position 58. The last LAYOUT getter before the zone setter is `0x99a1[0]` = 6 at call 1502. No getter of `0x90d1` occurs anywhere in the window before that setter. The only `0x90d1` call in the window is later, call 1825: setter `0x90d1[0]` value 1, `via` mirror, `back` `0x604193c7`, immediately after setter `0x8b54[240]` value 1, `via` passthrough, `back` `0x6041987e` (call 1824).

`STATIC` `afon_hooks_v13.mjs` 28 and 217 name `0x604193c7` as the pose-copier return. Lines 560–568: while MODE is 1 and the key is in `LAYOUT`, the setter hook writes the mirror and does not pass the call through. `0x90d1` is `LAYOUT` offset `0x24` (lines 85 and 78–88).

`INFERRED`. Each pose-copier setter writes the value just stored in the working copy (`0x8b54[163]` then zone 1; `0x8b54[240]` then `0x90d1[0]` = 1), and the hook records that value in the mirror. The getters of the layout keys themselves are not the source of 1 and 0: they still return 6, 7, and 3. This run does not show a firmware getter of `0x8b54[163]` or of `0x90d1` before call 1503. The harness getters of `0x8b54[163]` are the capture calls (`back` `0xa2100007`) and are not that source.

## 2. Candidate-image control, same Up edge

`OBSERVED-EMU`. Start 01 reached `custom-s1-down` with live zone 6, kind 7, dimensions 3, position 58, `0x90d1[0]` 6. `work/out/cmd/01-shell.txt` line 80. `work/out/cand/samples.jsonl` line 80.

`OBSERVED-EMU`. Live `0x90d1[0..7]` at that step is `[6, 2, 2, 2, 2, 2, 5, 5]`. Fixture B's mirror (`fixtures/profile_b.json`, bytes at offset `0x24`) is `[1, 2, 2, 2, 2, 2, 5, 5]`. Bank 0 of the other `LAYOUT` keys, index 0, matches the fixture byte for byte: `0x99a1[0]` 6, `0x9a41[0]` 0, `0x5962[0]` 58, `0x1dd1[0]` 3, `0x84d1[0]` 7, `0x88b2[0]` 58, `0x5a11[0]` 1, `0x1de1[0]` 1, `0x1df1[0]` 0. The only differing slot is `0x90d1[0]`: live 6, fixture 1. `work/out/cand/bank0-diff.json`.

`STATIC` `plan_v13.mjs` 62–71. `PAIRS` writes `0x99a1`, `0x84d1`, `0x1dd1` twice, `0x88b2`, `0x5962`, `0x9a41`, and `0x1df1`. It does not write `0x90d1`. Fixture B's `aux90d1` is 1 (`profile_b.json`).

`OBSERVED-EMU`. On `edit-open-down` the same control's getter and setter calls are passthrough (no combined hook). 2027 calls, `work/out/cand/traffic.jsonl`. There is no `0x90d1` call. The pose-copier return `0x604193c7` writes setter `0x5962[0]` = 19 (call 1843) and setter `0x88b2[0]` = 19 (call 1853). It does not write zone or kind. At the end of that down edge the live cells are zone 6, kind 7, position 19, `0x90d1[0]` 6, and the mirror is still unset (`255/65535/255`). `work/out/cmd/01-shell.txt` line 82. This run stops at Up's down edge, so it does not re-measure the later return of position to 58.

## 3. Trial

`OBSERVED-EMU`. The question 2 difference is one slot, so the trial wrote that slot: `0x90d1[0]` = 6, into both mirror aliases, before `pbs-exit-enter`, MODE still 0. Readback was 6 and 6. `work/out/trial/trial-write.json` lines 3 and 300–310. This is the full differing-slot write. Question 1 did not show a `0x90d1` read as the source of the zone write, so the trial was not reduced to a different slot.

`OBSERVED-EMU`. Mirror and stored record after each edge (`work/out/trial/samples.jsonl` lines 129–136). Live cells stay zone 6, kind 7, dimensions 3 and 3, position 58, live `0x90d1[0]` 2 on every one of these rows.

| op | line | mirror zone / position / kind / dim[0..1] / aux | stored record |
|---|---|---|---|
| `pbs-exit-enter` | 129 | 6 / 58 / 7 / 3×3 / 6 | zone 1, position 58, kind 0, priority 1 |
| `pbs-exit-open-down` | 130 | 1 / 58 / 0 / 1×1 / 1 | unchanged |
| `pbs-exit-open-up` | 131 | 1 / 58 / 0 / 1×1 / 1 | unchanged |
| `pbs-exit-back-down` | 132 | 1 / 175 / 0 / 1×1 / 1 | unchanged |
| `pbs-exit-back-up` | 133 | 1 / 175 / 0 / 1×1 / 1 | unchanged |
| `pbs-exit-ok-down` | 134 | 1 / 175 / 0 / 1×1 / 1 | unchanged |
| `pbs-exit-ok-up` | 135 | 1 / 175 / 0 / 1×1 / 1 | zone 1, position 175, kind 0, priority 0 |
| `pbs-presave` | 136 | 1 / 175 / 0 / 1×1 / 1 | same as the OK up |

The settled bytes are `[15,167,3,33,2,240,10,7,57,40,68,68,66,68,36,73,34,34,0,0,2,94,1,143,12,0]`. `encode(fixture B)` from the dry import is `[15,167,3,38,2,160,3,7,57,72,68,68,68,68,36,73,34,34,14,0,2,116,0,52,113,0]`. `recordEqualsEncodeB` is false. The settled bytes are the run-7 record.

Up does not keep zone 6 and kind 7. The position does not go 58 → 19 → 58. Up's down edge leaves the mirror at zone 1, kind 0, 1×1, position 58, and writes aux back to 1 (traffic call 1825, the same setter as in the hooked replay). Down sets mirror position and current to 175.

`OBSERVED-EMU`. With aux already 6, the zone setter is still call 1504, preceded by setter `0x8b54[163]` = 1 and getter `0x99a1[0]` = 6. There is still no `0x90d1` getter. `work/out/trial/traffic.jsonl` calls 1502–1504 and 1825.

## 4. Strict no-hooks control

`STATIC`. A session opened through these files cannot boot and reach the direct editor without `attachPose` and without the `0x120b` override. No such session was started.

- `real_v21.mjs` 141–143: `constructionOf` sets `pose` for every spec whose kind is not `display`. The zone and `p-b-save` specs are not display sessions.
- `real_v21.mjs` 281: `driveSession` calls `deps.attachPose(ctx.l)` whenever that flag is set.
- `real_v21.mjs` 316: a pose delivery throws `pose delivery in a role without the pose path` when `poseApi` is null. `plan_v13.mjs` `bootOps` (lines 91–96), used by `bootFor` (263–266) and by both `zk1e` and `p-b-save`, includes that pose action. Replacing `attachPose` with a function that returns null makes `poseApi` null and the boot pose step throws.
- `pose.mjs` 4–8 and 83–100: the six hooks stand in for an I2C bus and pin 129, which this emulator does not have. Lines 107–108 then call the stock accelerometer init and `PER_ROTATE` init through those hooks. Without the hooks, that init has no stand-in.
- `0x120b` is not installed by `real_v21.mjs` or `pose.mjs`. `session_v4.mjs` 271–278 runs `UIIN_ENTRIES.set` for `0x120b` on every `runZone`, before `open_session`, with no argument that skips it. `real_v21.mjs` `createRealAdapter` reaches the lab only through `runZone` (lines 112–128). The harness was not modified, so this task cannot open a lab that omits the override.

The outstanding strict no-hooks control stays outstanding.
