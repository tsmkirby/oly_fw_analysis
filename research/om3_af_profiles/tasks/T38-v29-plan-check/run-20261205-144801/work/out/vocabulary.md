# 1. What the sealed harness can express

Sealed tree: `ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/`. Labels: `STATIC` is a file and line; `INFERRED` is a conclusion from those lines. No emulator was run.

The brief names `gate_v15.mjs` as an entry point. The sealed real path loads `gate_v16.mjs` and forbids `gate_v15.mjs`. The dispatch below is the live gate.

## Plan vocabulary

`STATIC` `plan_v15.mjs:548`. The only actions are:

`setup`, `key`, `dial`, `pose`, `set`, `mode`, `mirror`, `enter`, `check`, `prepare`, `install`, `load`, `walk`, `home`, `seek`, `switch`, `subdial`, `flip`, `seekTitle`.

`STATIC` `plan_v15.mjs:534-540`. An operation is a plain object. Allowed keys are `id`, `action`, `key`, `dir`, `setup`, `poseName`, `setterKey`, `index`, `value`, `valueFrom`, `bytes`, `idleMs`, `settle`, `table`, `afContext`, `watch`, `refreshBefore`, `refreshAfter`, `shotAfter`, `linkCheck`, `display`, `zoneRef`, `requireFrame`, `relation`, `pattern`, `max`, `title`, `downIdle`, `upIdle`, `optional`, `input`, `which`, `screenText`, `persistCheck`. Nested objects are `valueFrom`, `table`, `persistCheck`, `display`, `zoneRef`. Unknown keys, functions, accessors and symbols are rejected (`plan_v15.mjs:557-566`, `569-617`).

`STATIC` `plan_v15.mjs:550-551`, `591-592`. These actions and any `persistCheck` are legal only on a session with `persist: true`: `load`, `walk`, `home`, `seek`, `switch`, `subdial`, `flip`, `seekTitle`.

`STATIC` `plan_v15.mjs:584`. A `key` operation must name a key and `dir` of `down` or `up`. One operation is one edge. There is no hold duration apart from `idleMs` after that edge (`plan_v15.mjs:588`).

`STATIC` `plan_v15.mjs:631`. Commit keys are `ok`, `menu`, `afon`, `s1`, classified by the key alone.

`STATIC` `plan_v15.mjs:635-644`. `seekTitle` may press only `left`, with a non-empty title, an integer `max` from 0 to 40, and finite non-negative waits.

`STATIC` `plan_v15.mjs:45-55`. `setup` names are `init-6071181e`, `init-608fe1b0`, `init-609df7e4`, `take-focus-act`, `take-focus-settle`, `lever`, `focus-arg`, `focus-289`, `focus-1712`.

`STATIC` `plan_v15.mjs:490-511`. Session kinds in the sealed object are `t8d` (k1e, k2, candidate), `zone` (zk1e, zcand), `display` (disp-seed-a, disp-seed-b, disp-k2, disp-k1) and `persist` (the twelve `PERSIST_ORDER` sessions, `plan_v15.mjs:488`). Plans are `identity`, `proof`, `display-a`, `display-b`, `display-k2`, `display-k1`, `persist`.

`STATIC` `plan_v15.mjs:401-409`, `412`. A persistence session carries `clock` (`T15_CLOCK` = 1764000000, line 297), optional `nvramFrom` (another session id) and optional `after` (`storeCompare` or `artCompare`, lines 549).

`STATIC` `plan_v15.mjs:544`. `persistCheck.kind` is only a string here. The kinds the relations implement are listed under records below.

## Delivery

`STATIC` `gate_v16.mjs:99-120`. The gate dispatches each action to one delivery function. `check` delivers nothing. Anything else throws `action <name>`.

`STATIC` `real_v24.mjs:318-385`. The real deliveries are:

| Action | What it does |
|---|---|
| `key` | `ctx.key(key, dir)` (line 319) |
| `dial` | `dial_input('main', 1)` then `camapp.pump` (line 320). Not restricted to a persistence session. |
| `pose` | `poseApi.setPose` then `deliver` (line 322). Throws if the role has no pose path. |
| `set` | `setKey` through the firmware setter (line 322) |
| `mode` | `writeMode` (line 323) |
| `mirror` | `writeMirrorBytes` (line 324) |
| `enter` | `hooks.enter` (line 325). Throws without the combined hook. |
| `setup` | the nine bring-up names (lines 298-316) |
| `install` | display instrumentation only, once (lines 327-331) |
| `load` | `hooks.load()`; the result kept by the gate is `{ decoded: boolean }` (line 334) |
| `walk` | first screen text matching the pattern, then `ctx.walk.to` (lines 335-341). Optional skip. |
| `home` | `menu` until `ctx.s.screen()` is `shooting`, at most `max` (lines 343-348) |
| `seek` | press `key` until a screen text matches, at most `max` (lines 350-359) |
| `seekTitle` | `navtitle_v1` seek, Left only, pair timing (lines 362-365) |
| `switch` | `switch_input(name, value)` (line 367) |
| `subdial` | `dial_input(which, 1)` (line 368) |
| `flip` | XOR `0x0001` into `0x5b82[0]` and read it back (lines 369-376) |
| `prepare` | display idle, then the edge phase (lines 377-385) |

`STATIC` `real_v24.mjs:146-149`. Construction is fixed by session kind: the hook only when `spec.hooks` is true, the recorder only when `spec.recorder` is true, the pose path for every kind except `display`, and deferred instrumentation only for `display`.

`STATIC` `gate_v16.mjs:23-25`, `55-61`. A commit (`key` whose key is `ok`, `menu`, `afon` or `s1`) is refused before delivery when the sealed identity row is missing. A plan flag cannot change the class (`gate_v16.mjs:16`). `seekTitle` is refused before delivery when `seekTitleProblems` is non-empty (`gate_v16.mjs:65-67`).

`STATIC` `real_v24.mjs:83-84`, `289-290`. `ctx.s` methods `key`, `dial_input`, `inject`, `g4_set`, `set`, `switch_input` and `ctx` methods `key`, `press` throw outside a delivery.

## Gate result and per-session records

`STATIC` `gate_v16.mjs:95`. Each performed operation returns `{ before, after, ident, commit, settle, result }`.

`STATIC` `state_v1.mjs:57-76` and `real_v24.mjs:387-406`. `before` and `after` are the capture:

- 63 slots and `half` for keys `0x99a1`, `0x9a41`, `0x5962` (6 cells), `0x1dd1`, `0x84d1`, `0x88b2` (1 cell), `0x90d1`, `0x5a11`, `0x1de1`, `0x1df1` (`state_v1.mjs:6-17`)
- `mirror` (55) and `mirror71` at `0xa031eeb0`
- `sizeRecord` (72 bytes at `0x62954108`)
- `flag` (mode byte `0xa031eef7`), `owner`, `subject` (`0x1e71[0]`), `poseWord`, `screen`, `target` (10), `halfTarget` (10), `frame`
- `edge` (`readOwn` bytes 5 and 6) and `readBank` (`real_v24.mjs:389-396`)
- on a persistence session only: `cells5b82` (16 getter words), `work` which is only `{ 163: <full 32-bit 0x8b54[163]> }` (`real_v24.mjs:166-167`, `401`), `persist` from the hook, `saves`, and `texts`/`highlight` only when `op.screenText` is true (`real_v24.mjs:405`)

`STATIC` `afon_hooks_v14.mjs:802`. `persist` is `{ armed, stores, loads, storeOwed, lastRecord }`. `lastRecord` is the 26 raw record bytes. It has no link bit and no version field.

Not in the capture (`STATIC`, from the field lists above): `0x5871`, `0x8b54[1338]`, `0x8b54[1646]`, `0x8b54[1648]`, `0x2c`, `0x3b69`, the quick-move log, the link boolean, and the page-27 row bytes.

`STATIC` `exec_v22.mjs:101-107`, `270`. The retained `log.jsonl` row keeps a compact view only: `screen`, `poseWord`, `flag`, `owner`, `subject`, `target`, `halfTarget`, `readBank`, `edge`, `frame`. Slots, mirror, cells, `work`, `persist`, `saves` and texts are not in that row. They are judged in memory. On the plan named `identity` they are also stored in full on the identity row (`exec_v22.mjs:214-216`).

`STATIC` `exec_v22.mjs:224`. Every operation, in every session, is judged `subject === 0`.

`STATIC` `relations_t15_v10.mjs:43-197`. Persistence kinds the executor can judge are: `load`, `reload`, `releaseOwn`, `targetLiteral`, `targetEquals`, `equalsFresh`, `profileA`, `liveEquals`, `saveTitle`, `saveRow`, `saveScreen`, `saved`, `slot`, `unchangedSince`, `resetCells`, `resetKept`, `unset`, `mirrorFixture`, `storedFixture`, `flipped`, `decodesTo`, `record`, `recordScreen`, `art`. Any other kind fails (`relations_t15_v10.mjs:196`). `record`, `recordScreen` and `art` judge nothing by themselves (lines 191-193).

`STATIC` `relations_t15_v10.mjs:202-208`. On every persistence operation where `persist.stores` increased: the 13 unnamed cells must equal codec v3 `encode(profileOf(mirror71))`, `lastRecord` must equal those cells, and named cells 5, 12 and 13 must be unchanged.

`STATIC` `session_v5.mjs:127` (emit) and `real_v24.mjs:135-136`. The session JSONL is the `emit` lines. The executor keeps them in memory (`onSessionLines`). The run-4 check compares only the `settle-late-return` rows of that log, not every line (`exec_v22.mjs:77-87`).

`STATIC` `exec_v22.mjs:291-306`. A session with `recorder: true` also keeps `refresh-<id>.jsonl` (windows, outside calls, orphans, samples).

`STATIC` `exec_v22.mjs:325-330`. A persistence session keeps `nvram-<id>.json`, the final NVRAM document, plus its sha256 and the seed sha256.

Screenshots exist when an operation sets `shotAfter` (`exec_v22.mjs:272-279`). Art traces keep named cells and the frame sha256.

## Exit-check rules

`STATIC` `exitcheck_v28.mjs:36-41`. Real mode must have loaded `run_v28.mjs`, `inventory_v3.mjs`, `exec_v22.mjs`, `plan_v15.mjs`, `gate_v16.mjs`, `navtitle_v1.mjs`, `relations_v4.mjs`, `relations_t15_v10.mjs`, `codec_v3.mjs`, `expect_v3.mjs`, `afon_hooks_v14.mjs`, `real_v24.mjs`, `refresh_v5.mjs`, `session_v5.mjs`. Real mode must not have loaded `gate_v15.mjs`, `session_v4.mjs`, `afon_hooks_v13.mjs`, or the older modules named in `MODE_FORBIDDEN.real`.

`STATIC` `exitcheck_v28.mjs:73-102`. Every `load`, `read`, `open` and `preread` must be in the freeze or the per-run extension, with the same sha256. Extension inputs (nonce, freeze, identity files) must appear as consumed. Unknown inventory kinds fail.

`STATIC` `exitcheck_v28.mjs:136-160`. The completion record must be `ok`, name the plan, the plan sha256 and the mode, list exactly the plan's operations, have `relations.failed === 0` and `relations.evaluated > 0`, and list one refresh record per recorder session and one NVRAM document per persistence session, each hash matching the output list. The identity plan must carry an identity seal. A real identity run must have `run4Rows > 0`.

`STATIC` `exitcheck_v28.mjs:107-133`. A refresh record must be complete: every window closed, stamped, sample inside the window, no null return, no orphan, and every outside call in `{setup, seed, boot, link, watch, assert, frame}`.

## Freeze and seal inputs

`STATIC` `make_freeze_v28.mjs:29`, `39-61`. The freeze is the union of seven capture-mode runs (`identity`, `proof`, `display-a`, `display-b`, `display-k2`, `display-k1`, `persist`) plus every file under `work/harness`, `om-emu/emu`, `om-emu/unpacked`, `om-emu/artifacts`, the OM-Emu top-level files, and the `REAL_ONLY` list. That list is the decoded main, decoded resource 0106, the T8 and T6 and T3a overlays, the T9d frame references, `accept_lib_v4.mjs`, `pose.mjs`, the pinned Node runtime, and the run-4 identity files (evidence manifest, `identity.json`, `identity.seal.json`, `log.jsonl`, four refresh logs, nine `session-*.jsonl`).

`STATIC` `make_freeze_v28.mjs:116-127`. The freeze object records version, task `T15`, method, capture tags, OM-Emu revision `4e4ec4ef084542a7e30eecce56970c7e09c123c9`, diff digest, runtime version, mounts, dirs and the file list. The launcher refuses a run whose freeze sha256 was not supplied (`launch_v28.mjs:154-161`).

`STATIC` `exec_v22.mjs:134`, `366`. Only the plan named `identity` writes the seal. Every other plan reproduces against that seal (`exec_v22.mjs:217-221`) and refuses a commit whose sealed row is missing (`exec_v22.mjs:181-186`).

## How a persistence session carries NVRAM

`STATIC` `plan_v15.mjs:610-614`. `nvramFrom` must be an earlier session of the same plan. The validator rejects a forward reference.

`STATIC` `exec_v22.mjs:319-330`. After each persistence session the executor writes that session's final document and remembers it. The next session's `nvramSeedFor` returns `nvramDocs[spec.nvramFrom].doc`, or throws if that session has not recorded one.

`STATIC` `real_v24.mjs:127-134`. `runZone` receives that document as `nvramSeed`, `spec.clock` as `clock`, and `saveWitness: true`. After `drive` returns, `onNvram` is called with `result.nvramDoc()` and the seed sha256. Teardown has already run, so shutdown saves are in the document (`session_v5.mjs:11-13`).

`STATIC` `session_v5.mjs:85-100`. The host deep-copies the seed. `load()` decodes that copy. `save`, `saveScpu` and `saveScpuMemory` fold onto the running document in order. `now` is the fixed clock when `clock` is set. No NVRAM file is read (`session_v5.mjs:20-21`). The process environment is `OM_EMU_NVRAM=off` (`launch_v28.mjs:227`, `real_v24.mjs:110`).

`INFERRED` A new session can see an earlier session's settings only by being `kind: 'persist'`, naming that session in `nvramFrom`, and running later in the same plan. There is no operation that plants a document from a file.
