# Expressibility

`STATIC` unless marked `INFERRED`. The sessions in `SESSIONS.md` §3 are prose. `plan_v16.mjs` still contains only the T15 sessions (`PLAN.plans.identity` at `plan_v16.mjs:510`). This note says whether each described op can be validated and delivered.

## Vocabulary the ops have to pass

`STATIC` `validatePlans` rejects an unknown op key (`plan_v16.mjs:572-580`). `OP_KEYS` (`plan_v16.mjs:541-548`) has no `v29Check`. Every session in §3 that puts a `move`, `edge`, `skip`, `free`, `noMove`, `epoch`, `reloadDrop`, `linkPub`, `linkAll`, `cells`, or `stored` object on an op is rejected before delivery.

`STATIC` `ACTIONS` (`plan_v16.mjs:556`) is the T15 set plus `plantRecord` and `settle`. `gate_v17.mjs:105-128` delivers both. `real_v25.mjs:373-379` writes the 13 unnamed `0x5b82` cells through `setKey` and calls `ctx.s.settle('v29-settle')` with no key.

`STATIC` `persistCheck` may not carry `link` or `version` (`plan_v16.mjs:552`). `relations_t29_v1.mjs:197-198` reads both. `decodesTo` with link true (`v-p-open`) or version 4 (`v-p-v3-open`) is rejected as an unknown nested key. The same is true of any `storedFixture` that tries to pass `check.link`.

`STATIC` Session keys `v29`, `linkRow`, `linkText`, `linkMap`, and `subjectFrom` are accepted (`plan_v16.mjs:539`). `sdcafCheck` and `budget: 'caf-confirm'` are accepted on the terms at `plan_v16.mjs:605-606`.

## Keys for the standard zone and point

`STATIC` A `set` op is `setterKey`, `index`, and `value` (`plan_v16.mjs:607`). Delivery is the native setter `0x60063431` (`afon_hooks_v15.mjs:161-162`). While the editor flag is not 1, that setter is passed through (`afon_hooks_v15.mjs:575-576`).

`STATIC` The live cells the design names are in the capture map (`state_v1.mjs:6-17`):

| Design name | Key | Index | What the hook uses it as |
|---|---|---|---|
| zone per bank | `0x99a1` | `b` | linked move's zone (`afon_hooks_v15.mjs:887`) |
| kind | `0x84d1` | `0` | All when the value is 2 (`afon_hooks_v15.mjs:818-825`; display plant writes 2 at `plan_v16.mjs:277`) |
| standard point | `0x88b2` | `0` | linked cache and the shared point (`afon_hooks_v15.mjs:822`, `907`) |
| per-bank point | `0x5962` | `b` | the same shared point (`afon_hooks_v15.mjs:908`) |

`INFERRED` "Standard zone Single" is a `0x99a1` value together with a kind other than 2. "Standard zone All" is `0x84d1[0] = 2`. The plan file does not list the Single / Small / Cross / Mid / Large zone numbers. A literal can still be written on `set`. Those four keys are the ones `set` must use, and each is in `before`/`after` `slots`.

`STATIC` The AF-ON zone and the C1–C4 step pairs live in the 71-byte mirror (`afon_hooks_v15.mjs:84-94`: zone at offset `0x00`, position at `0x0a`, steps at `0x37`). The `mirror` action writes that array (`gate_v17.mjs:112`, `real_v25.mjs:363`). There is no plan function `mirror71(fields)`. `seedMirror` (`plan_v16.mjs:83-88`) fills 55 bytes. `mirrorOf` (`afon_hooks_v15.mjs:123-145`) builds 71 bytes from a profile object. The op is expressible as a 71-byte literal produced from `mirrorOf`.

`STATIC` The live step is `set` of `0x5871` index 0 and index 1. The T15 custom-zone ops already do that (`plan_v16.mjs:210-217`). `0x5871` is not one of the 63 captured slots (`state_v1.mjs:6-17`). The read-back is `qmRec.cells.live5871`, and only on a session with `spec.v29` (`real_v25.mjs:523-528`).

## `0x2c` and `0x3b69`

`STATIC` `set` will call the setter with those key numbers. Nothing in the validator restricts `setterKey` to the 63 live keys. The cells are not in `state_v1.mjs` `LIVE`. `qmRec` reads them back as `c2c` and `c3b69` (`real_v25.mjs:530-531`) on a v29 session only. `v-q-bypass` can contain the two `set` ops. The `cells` judgement that is supposed to verify them cannot be attached (no `v29Check`). A non-v29 session, including a stock session that is not marked `v29`, does not record the read-back.

`INFERRED` T34 records these as UI getter ids that read 0 or 1. This note does not establish that the setter `0x60063431` stores a value the getter then returns. The delivery is the setter call. The only harness read of the result is the v29 `qmRec` pair.

## Pose, then a hold, with no op between

`STATIC` `pose` then `key` is a legal pair of actions. `pose` delivery is `setPose` plus `deliver` (`real_v25.mjs:360`). `deliver` is two `lab.call`s and does not call `settle` (`pose.mjs:120-124`).

`STATIC` The next key goes through `ctx.key`, which calls `s.key` (`session_v6.mjs:539`). The hook wraps `ctx.s.key` with `poseGate.endPose()` (`afon_hooks_v15.mjs:193-194`). `endPose` clears the pose-copy refusal flag (`predicates_v3.mjs:28`). It does not write the pose word and it does not call `refresh`.

`STATIC` `bank()` reads the pose word on each call (`afon_hooks_v15.mjs:432-439`). The orientation-link flags are the cached pair, updated only by `refresh()` (`afon_hooks_v15.mjs:428-430`). `applyQuickMoves` calls `refresh()` before `bank()` (`afon_hooks_v15.mjs:876-877`). A pose op with `refreshAfter` omitted, followed immediately by the hold's keys, does not insert a plan op between the pose write and that refresh. `bootFor` adds `refreshAfter` on its last op when `hooks` is true (`plan_v16.mjs:313`). The pose op in `v-q-pose` has to omit `refreshAfter`. The existing `poseOp` helper sets `refreshAfter` (`plan_v16.mjs:335-336`), so the session cannot be built by calling that helper unchanged.

`INFERRED` The sequence the design asks for can be written. The first applied move still refreshes the link cache inside `applyQuickMoves` before it chooses the bank. The pose word it then reads is the word `deliver` left.

## `screenText` on the chooser

`STATIC` `screenText: true` is a legal op field. On a persistence session, the after-capture copies `ctx.screen()` into `state.texts` and `state.highlight` (`real_v25.mjs:452`). `ctx.screen` is `MenuWalk.read` (`session_v6.mjs:542-556`), which is the drawn texts (`menuwalk.mjs:111-113`). A non-persistence session does not take that copy (`real_v25.mjs:445` is inside `if (persist)`).

`STATIC` The chooser title override runs only when `linkRow` and `linkText` are set, and it rewrites the chooser's title word (`session_v6.mjs:412-425`). `titleLog` and `stringLog` are on the session object (`session_v6.mjs:653`) and are not copied into `qmRec` or the capture. `v-p-row` and `v-p-row-map` are persistence sessions, so drawn title, help, and label strings are in `state.texts` when the GUI has drawn them before the after-capture.

`STATIC` No `v29Check` kind compares those strings. The existing judges that do are `saveTitle`, `saveRow`, and `saveScreen` (`relations_t29_v1.mjs:111-128`), and they require a `persistCheck` on a persistence session. `saveRow` checks that the joined texts contain a literal. `saveTitle` compares `pageTitle(texts)` to one literal. A chooser op can carry those checks. The design's "screenText checks" are not themselves a judgement.

## Reading `0x0cac`

`STATIC` In this tree `0x0cac` is the donor string id of the title "EVF Auto Switch" (`session_v6.mjs:441`). It is not in `LIVE` (`state_v1.mjs:6-17`) and not in `qmRec.cells` (`real_v25.mjs:527-532`). `observe.readGetter` is called for `0x1db1` and `0x1dc1` only (`exec_v23.mjs:265-267`).

`STATIC` The lab's EVF auto-switch property is id 1947 (`play.mjs:179`, read at `play.mjs:2167`). No harness op reads 1947 into the capture.

`INFERRED` `v-p-row` can check the drawn title "EVF Auto Switch" and the drawn Off/On words through `screenText` plus `saveTitle` / `saveRow`. It cannot check a getter word for key `0x0cac`, because that word is not recorded. Toggling the row can be written as key ops. The value those keys leave in a settings cell is not in `before`/`after` or `qmrec`.

## Session by session

`v29` on a session is what turns on `qmRec` (`real_v25.mjs:155`, `523`). A stock control whose later check reads `qm` or `cells` has to be `v29` as well. The design states that for the candidate sessions and for `v-k-sd` (the `sdcafCheck` rule requires `v29` and `subjectFrom`). It does not state it for `v-k-free`, `v-k-edges`, `v-k-bypass`, `v-k-link`, or `v-k-linkpub`.

### `v-q-steps` (R1, R3)

`STATIC` `bootFor`, `set` of `0x5871`, `mirror` for the C-pairs and the AF-ON point, and `key` for AF-ON and the four arrows are all in the vocabulary. The `move` check on each hold is not (no `v29Check`). The closing comparison "target equals the publication recorded before the hold" needs an earlier op id. `target` is on every captured state (`state_v1.mjs:54-65`). The op id is not in the prose.

`INFERRED` A hold is four key ops (AF-ON down, arrow down, arrow up, AF-ON up). The move is logged during the arrow-down settle. See `checks.md`. The check has to sit on that down op.

### `v-k-free`

`STATIC` Free arrows are `key` ops with `dir` down and up. The same live setup is the `set` and `mirror` ops above. Stock is `hooks: false` and `image: 'stock'`, which the session object already allows. Without `v29`, this session does not record `qm` or `0x5871`. The `free` check's "stock step" then has to be taken from `slots` (`0x88b2` / `0x5962`), which are captured for every session.

### `v-q-edges` and `v-k-edges`

`STATIC` Seeding a start point is `mirror` (AF-ON point) or `set` (standard point). Two holds toward an edge are key ops. The `edge` check cannot be attached. C1's literal stops, columns 0 and 38 and rows 0 and 26, match the grid the hook uses (`afon_hooks_v15.mjs:816`, `895`). Preset stops at column 1, column 37, row 1, and row 25 are the clamp in the same function, and they match the T34 record. The arithmetic mismatch is in `checks.md`: the second hold of a preset often logs neither `edge` nor `move`.

### `v-q-pose`

`STATIC` Distinct bank positions are mirror bytes at `0x0a`, `0x0a+4`, and `0x0a+8` (banks 0, 2, and 4; `afon_hooks_v15.mjs:101-102`). Pose EXIF 6 is `poseName: 'exif6'`. Pose EXIF 8 is `poseName: 'exif8'`. `exec_v23.mjs:256` judges `poseWord` for those names. The following hold can be the next ops, with `refreshAfter` left off, as above. The `move` check with `bank: 4` or `bank: 2` cannot be attached.

### `v-q-bypass` and `v-k-bypass`

`STATIC` The two `set` ops and the following pose and hold can be written. The `cells` verification cannot. "The bank moved must equal stock's" needs a named op on `v-k-bypass` whose captured state has the bank. `readBank` is set from hook read rows (`real_v25.mjs:438-443`). A stock session has `hooks: false`, so `readBank` stays null. The bank has to be taken from which `0x5962` index changed. Those slots are captured. The prose does not name the op.

`INFERRED` The saved-versus-change arm is the same shape, and the design already says an undriveable stock case stays open. Nothing in the vocabulary drives `0x3ba0`. That id is not in `qmRec`.

### `v-q-holds` and `v-p-reload`

`STATIC` The key sequences (a), (b), the orphan release, and the free arrows are `key` ops. `after.screen` is captured (`state_v1.mjs:69`). The direct screen's name is `'direct'` (`play.mjs:2260`). `idleMs: 0` skips the gate's extra idle (`gate_v17.mjs:96`) and does not stop the settle inside `key`. See `settle.md`. The one-settle burst cannot be delivered as one settle. The `epoch` check cannot be attached, and a `settle` op after those keys does not see the queued pair the check describes.

`STATIC` `v-p-reload` can be a persistence session: `load`, the two key downs, `plantRecord` (13 words and a fixture name), then `settle`. `plantRecord` does not settle (`real_v25.mjs:373-377`). The arrow down before it does. The `reloadDrop` check cannot be attached. The queue the check wants is already empty when `settle` runs. See `checks.md`.

### `v-p-link`, `v-k-link`, `v-k-linkpub`

`STATIC` `v-p-link` can boot, `load`, and walk the row (menu actions are persistence-only, `plan_v16.mjs:558`). Zone and point changes are the `set` keys above. Holds are `key` ops. `linkPub`, `linkAll`, `move`, and `moveLinked` cannot be attached.

`STATIC` `0x8b54[1338]` is `qmRec.cells.work1338` on a v29 session (`real_v25.mjs:529`). The shared capture's `work` is index 163 only (`real_v25.mjs:193-195`). `v-k-link` records that word only if it is `v29`. The watch list armed by `op.watch` does not include `0x8b54` (`afon_hooks_v15.mjs:731-740`). An ordered-write trace of the working copy is not a field any current op records.

`STATIC` `v-k-linkpub`'s S1 downs record `target` on the ordinary capture. The later `linkPub` comparison can read that state from the identity row. The prose does not give the op ids.

### `v-p-row` and `v-p-row-map`

`STATIC` Both can be persistence sessions with `linkRow: true`. `v-p-row` can carry `linkText: { label, help }`. `v-p-row-map` can carry `linkMap` as an integer `0..65535` (`real_v25.mjs:163-166`). `rowOptions` refuses `linkText` unless `linkRow` is true (`real_v25.mjs:167`).

`STATIC` The menu walk is `seekTitle` (Left, title, max ≤ 40) and `seek` / `walk` on visible text (`plan_v16.mjs:653-664`, `gate_v17.mjs:119-122`). Four row ids and a label can be `saveRow` contains-checks when `screenText` is set. The chooser title, help, and label can be the same, for strings the GUI draws. Reopen highlight is `state.highlight` on a `screenText` op (`real_v25.mjs:452`). `saveRow` can also compare highlight to an earlier op (`relations_t29_v1.mjs:120`).

`STATIC` On and Off commits are `key` ops. `stored` cannot be attached. `seek` to "Eye Sensor Settings" and "EVF Auto Switch" is a pattern seek. The title literal is a `saveTitle`. The getter read of `0x0cac` is the gap above.

`STATIC` `linkMap` is returned from the mapped-getter hook only when the row's own id is `0x3D70` and `linkMap != null` (`session_v6.mjs:384-387`). The session can set the number. No captured field is that returned word. `sdcaf` does not read it. A pass that needs the mapped value has nowhere to read it.

### `v-p-save`, `v-p-open`, `v-p-v3`, `v-p-v3-open`, `v-p-new`, `v-p-new-open`

`STATIC` `row-on`, `set` of All (`0x84d1[0] = 2`), a hold, `settle`, and `saveOps` plus `persistCheck.kind: 'saved'` are expressible. `saved` is a current kind (`relations_t29_v1.mjs:130-137`). `stored` is not.

`STATIC` `nvramFrom` is a session field and the plan validator requires the named session to be earlier in the same plan (`plan_v16.mjs:631-633`). `v-p-open` and `v-p-v3-open` say that. `v-p-new-open` says "Reload" and does not say `nvramFrom`. `load` and `decodesTo` exist. `decodesTo` cannot carry `link` or `version` through the validator, which is the field those two opens need.

`STATIC` `plantRecord` plus `load` is the R10 setup. A v3 byte string is a legal 13-word literal (`plan_v16.mjs:560-564`). Codec v4 accepts a version-3 record (`codec_v4.mjs:23-24`, `191-198`). The plan header still says `test_v30` checks the literal against a v3 encoding (`plan_v16.mjs:3`). `test_v30` is not a file under `ref/tasks/T30-v29-harness`.

`STATIC` `mirrorFixture` compares `mirror71` to `fixtures[profile].mirror71` (`relations_t29_v1.mjs:175-178`). Using it for the factory fill requires a fixture entry whose bytes are that fill. The kind does not take a literal mirror.

### `v-p-sd` and `v-k-sd`

`STATIC` Menu seeks, an OK with `budget: 'caf-confirm'`, and a final op with `sdcafCheck: true` are expressible on a `v29` session whose `subjectFrom` names one of its ops. Both arms need `subjectFrom`, because the budget and the check are refused without it (`plan_v16.mjs:605-606`). The candidate's hold and the stock's AF-ON and S1 pairs are `key` ops.

`STATIC` `sdcafCheck` judges six literals from `qmRec` (`exec_v23.mjs:283-286`): `0xc021[0]`, `0xc021[2]`, publics 25, 536, and 1712, and `0x1e71[0]`. It does that on the one op that carries the flag. It does not compare each later op with the stock arm. `0x90a1` is not in that read and not in `LIVE` (`0x90d1` is). `target` and `halfTarget` are on the ordinary capture.

`INFERRED` The T39 menu text (`@A02C@AF Mode`, `Subject Detection`, the face row) can be a `seek` / `walk` pattern. The design does not write the op ids, the `subjectFrom` op, or the two OK ops that carry the budget.

### `v-k-reg` and `v-q-reg`

`STATIC` Free arrows, S1, and a menu walk are expressible. The menu walk requires `persist: true`. With that flag, `screenText` records texts. `target` and `screen` are on every capture. No relation ignores one row of a text list by id. `saveScreen` compares the whole text list, the highlight, and `screen` (`relations_t29_v1.mjs:123-127`).

## What is missing, in one list

`STATIC`

1. `v29Check` on the op, and a judge that reads it. Without that, none of the §1 kinds can be written.
2. `link` and `version` on `persistCheck`, which `decodesTo` already knows how to judge.
3. A recorded getter word for the EVF Auto Switch value. `0x0cac` is a string id and is not read.
4. The mapped-getter result of `linkMap`.
5. `0x90a1`, and a per-op stock comparison, for the R12 list.
6. A write trace of `0x8b54`. The capture has one word, `work1338`, on v29 sessions.
7. A text comparison that drops page 27 row `0x3D70` by id.
8. A way to post several key edges inside one settle. `idleMs: 0` does not do that.
9. A plan export named `mirror71(fields)`. The bytes themselves fit on `mirror`.
