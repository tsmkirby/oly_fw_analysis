# 2. R1–R14 mapped onto the sealed harness

Sources: `ref/tasks/T30-v29-harness/v29/PLAN.md` (the R table), the sealed harness in vocabulary.md, and `ref/tasks/T30-v29-harness/v29/afon_hooks_v15.mjs`, `session_v6.mjs`, `codec_v4.mjs`. `STATIC` is a file and line. `INFERRED` is a conclusion from those lines.

The sealed action set can already express an arrow hold, a main-dial step, and a pose while a key is still down. It cannot express a page number, a second dial, or a per-session construction option. Those distinctions are used below.

`STATIC` `qm_v1_v15.mjs:518-536`. The development driver runs the hold-boundary sequences through the sealed gate as ordinary `key` edges (`down` and `up`, with `idleMs`). `STATIC` `afon_hooks_v15.mjs:708-718`. Quick moves are applied inside the wrapped `ctx.s.settle`, which those edges already reach, because the driver samples the new point after `gate.perform` returns. `INFERRED` A new "arrow hold" action is not required for R1 or R5.

`STATIC` `real_v24.mjs:320` and `plan_v15.mjs:171`. `dial` is legal outside a persistence session and is already how the zone sessions move the direct-screen dial. `INFERRED` "Dial on the direct screen" does not need a new action. The delivery is always the main dial by one step. There is no second dial except `subdial`, and `subdial` is persistence-only (`plan_v15.mjs:550`).

`STATIC` `real_v24.mjs:322`. `pose` does not press a key, so it does not release a key that an earlier `key` `down` left down. `INFERRED` "Pose under a held key" is a sequence of existing operations (`afon` down, then `pose`, then the arrow). That is not proved safe against `setPose` while a key is down; it is expressible.

`STATIC` `plan_v15.mjs:550-551`. A menu walk is `seek`, `walk`, `home` or `seekTitle`, and only inside a persistence session. `seekTitle` presses only Left, at most 40 times (`plan_v15.mjs:635-644`). There is no page-number field. `INFERRED` The EVF Auto Switch regression is expressible only as a persistence session that seeks a row by its text. It is not expressible as "go to page 26".

## Shared measurability rule

`STATIC` `exec_v22.mjs:101-107`. After the run, `log.jsonl` keeps screen, pose, flag, owner, subject, the two 10-byte targets, read bank, edge and frame. The mirror, the 63 slots, the `0x5b82` cells and `persist.lastRecord` are judged in memory and are kept in full only on the identity plan (`exec_v22.mjs:214-216`).

`STATIC` `exec_v22.mjs:224`. Every operation fails unless `subject` (`0x1e71[0]`) is 0.

`STATIC` `relations_t15_v10.mjs:202-206`. Every new store is compared with codec v3 `encode(profileOf(mirror71))`. `codec_v4.mjs:2-4` and `175-180` always write version 4 and require `link` to be boolean. `afon_hooks_v15.mjs:386-399` stores that v4 record. `INFERRED` Any persistence session that stores under v15 fails the sealed store relation. That covers R9, R10, R11 and any of R1–R7 that arm persistence.

## R1 `qm-unlinked`

Quick move, each direction, live point unchanged, screen stays on shooting, AF-ON up restores the standard publication.

**Reuse.** `key` edges for `afon` and for `up`/`down`/`left`/`right` (`plan_v15.mjs:548`, `584`). `check` with the existing capture of `screen`, `halfTarget`/`target` and `mirror71`. `releaseOwn` compares the released target with the earlier half-press target (`relations_t15_v10.mjs:63-68`). The development hold is the same shape as `qm_v1_v15.mjs:518-524`.

**Missing.** No new action. A new `persistCheck` kind is required if the pass is to be judged: "mirror position of this bank moved by the zone step; `0x88b2[0]` unchanged; `screen === 'shooting'`". None of the existing kinds say that. The step pair `0x5871` is not in the capture (`state_v1.mjs:6-17`). The move emit does carry `from`, `to` and `stepXY` (`afon_hooks_v15.mjs:920-921`), and that line is in the session JSONL, which the run-4 check does not byte-compare (`exec_v22.mjs:77-87`).

**Measurable.** `INFERRED` Yes, from the in-memory capture (mirror position, `half.k88b2`, `target`, `screen`) plus the `qm-move` emit, once a new relation reads them. Not measurable by any relation that exists today. The compact log alone does not contain the mirror or `0x88b2`.

**Depends on.** Nothing else in R1–R14. It is the base move.

## R2 `qm-edges`

Single, Small, Cross, Mid and Large stop on columns 1 and 37 and rows 1 and 25. C1 reaches the grid edge.

**Reuse.** R1's held arrow. Zone changes reuse `zk1e`'s `up` and `dial` (`plan_v15.mjs:57-63`, `163-178`). C1's own step is already written with `set` of `0x5871[0]` and `[1]` (`plan_v15.mjs:204-212`), using literals because the step is not captured (lines 197-203).

**Missing.** No new action. A new relation that converts a position to column and row (`pos % 39`, `floor(pos / 39)`, the constants at `afon_hooks_v15.mjs:816`) and compares the stop. The five preset names are not plan values. The session has to select each zone with the keys the zone sessions already use.

**Measurable.** `INFERRED` The stop position is in `mirror71` for an unlinked move (`afon_hooks_v15.mjs:915-918`). The relation does not exist. Per-preset rewrites beyond the four stops are still open in `T34` decision ("Still open"), so a pass written as "every preset rewrite" would be wider than the evidence. The plan's sentence (columns 1/37, rows 1/25, C1 at the grid edge) matches the stops that were checked.

**Depends on.** R1.

## R3 `qm-steps`

AF-ON on C1 with step V,H moves V rows and H columns. A preset AF-ON zone uses the live step.

**Reuse.** `set` of `0x5871` (`plan_v15.mjs:210-211`) and the C1–C4 bytes in the mirror (`afon_hooks_v15.mjs:889-892` reads `0x37+2n` and `0x38+2n` for zones 6–9). `qm-move` records `stepXY`.

**Missing.** No new action. A new relation on `from`/`to`/`step`. The live step is not stored on the capture, so "uses the live step" is visible only as the `step` field of the emit, or by the position delta matching the literals the plan set. `INFERRED` The linked unequal-zone case is not this session. `afon_hooks_v15.mjs:884` uses the live step for every linked move, and `T34` decision still leaves "the step policy when linked and the zones differ" open. R3 as written is the unlinked rule.

**Measurable.** `INFERRED` Yes for the unlinked C1 and preset cases, from the emit plus the mirror delta. Not from an existing kind.

**Depends on.** R1. Independent of R2, but the same position arithmetic.

## R4 `qm-portrait`

Under EXIF 6 and EXIF 8 the moved bank is 4 or 2 and the publication shows it. Bypass-on (`0x2c`/`0x3b69` = 1) and the change bank are recorded or left open.

**Reuse.** `pose` with `poseName` `exif6` or `exif8` (`plan_v15.mjs:329-330`). `poseWord` is captured (`state_v1.mjs:68`). `bank()` returns 4 for pose word 2 and 2 for pose word 4 when `0x1db1` and `0x1dc1` are both 1 (`afon_hooks_v15.mjs:432-439`). Boot already sets those two keys (`plan_v15.mjs:98-99`). The `qm-move` emit includes `bank`. The writer emit includes `bytes` and `bank` (`afon_hooks_v15.mjs:682`).

**Missing.** Nothing for the bank and the publication. `0x2c` and `0x3b69` are not in the capture and are not read by `bank()`. The plan's own sentence allows them to be left open.

**Measurable.** `INFERRED` Bank and publication: yes, from the emit's `bank` and from `target` / `poseWord`. Bypass-on and the change bank: no, unless a side emit is added. Putting them on `captureState` would change every identity row. `decision-code-v25.md` records that Sol required an explicit amendment rather than a new captured field, because `compareRun4` compares the nine accepted sessions field for field (`exec_v22.mjs:70-74`).

**Depends on.** R1 and the pose path. Not on the row.

## R5 `qm-boundary`

(a) and (b), then a free Right opens the direct screen. A release and re-press inside one settle moves only in the new hold. A settle whose record changed applies no queued move.

**Reuse.** The development sequences are already gate `key` edges (`qm_v1_v15.mjs:520-536`):

- (a) AF-ON down, Right down, AF-ON up, Right up
- (b) free Right, AF-ON down, Right up, AF-ON up
- then a held Right and a free Right

`screen` is in the compact log (`exec_v22.mjs:104`). `T33` decision says that free Right opens the direct screen.

**Missing.** No new action for (a), (b) or the free Right. The epoch and the reload drop are not operations. They are branches in the settle wrapper (`afon_hooks_v15.mjs:703`, `712-717`). Those branches push `drop` onto `qm.log` and do not `emit`. `qmLog()` is returned (`afon_hooks_v15.mjs:926`) and the sealed executor never reads it (`real_v24.mjs:448-475`). `INFERRED` "Within one settle" is not an operation the plan can name. If each `key` edge settles, a release and a re-press are two settles and the epoch check is vacuous. Vacuous checks are a standing Sol rejection (`decision-code-v21.md` correction 1: a witness taken too early could be satisfied by a step that restored it).

**Measurable.** `INFERRED` (a), (b) and "screen is direct" are measurable from successive captures of mirror, `0x88b2` and `screen`. "Only the new hold" is measurable only if one capture spans both holds, which the one-edge gate does not do, or if the `drop` event is emitted. "No queued move after a changed record" is measurable as "position unchanged", which is vacuous unless the `drop` event with `why: 'record-reloaded'` is in the retained log.

**Depends on.** R1. The free-Right half depends on the T33 skip (`afon_hooks_v15.mjs:866-872`). The epoch half depends on the owner leaving 2 (`afon_hooks_v15.mjs:703`).

## R6 `link-cycle`

Linked publication equals the standard index with AF-ON's zone. When standard is All, AF-ON uses its own point. Back on a point zone, linked again, nothing lost.

**Reuse.** `opts.link` (`afon_hooks_v15.mjs:817`) starts the session linked. No row is required for that. Standard All is `0x84d1[0] === 2` (`afon_hooks_v15.mjs:825`), and `0x84d1` is a captured slot (`state_v1.mjs:11`). The standard index is `half.k88b2[0]`. AF-ON's zone is `mirror71[bank]`. `targetEquals` can compare a target with an earlier target, not with "standard index plus own zone" (`relations_t15_v10.mjs:76-80`).

**Missing.** A relation that decodes `target` against `0x88b2[0]` and the mirror zone, and that checks the own point when `k84d1[0] === 2`. Zone changes reuse `dial` / `set`. "Nothing lost" is `mirror71` position bytes unchanged across the All detour. No new action.

**Measurable.** `INFERRED` Yes, from fields the capture already has, once the relation exists. The link boolean itself is not in `persistState` (`afon_hooks_v15.mjs:959`). It is in the `afon-load` emit (`afon_hooks_v15.mjs:379`).

**Depends on.** The publication path (R1's AF-ON press and release). Not on R8. `INFERRED` It does depend on the link cache being refreshed before the display read (`afon_hooks_v15.mjs:820-826`). `T35` decision A2 still lists "the timing of the first display read against the link-cache refresh" as open, so the pass can fail for a reason the plan's sentence does not mention.

## R7 `link-qm`

A held arrow moves `0x88b2[0]` and `0x5962[bank]`. The working copy `0x8b54[1338]` and the write order are recorded against stock's free move.

**Reuse.** R1's held arrow with `opts.link` true. `0x88b2` and `0x5962` are captured slots (`state_v1.mjs:8-12`). The linked branch writes those two keys and returns (`afon_hooks_v15.mjs:905-913`). `move-linked` is emitted without a working-copy field.

**Missing.** The module does not write `0x8b54[1338]` on a linked move. `captureWork` reads only index 163 (`real_v24.mjs:166-167`). Watch ranges do not include `0x8b54` (`afon_hooks_v15.mjs:731-739`). `INFERRED` Both the behaviour and the record are absent. This is `T35` decision A2, still open. A new watch on the existing `watch` flag would change pose-watch relations of the accepted sessions and fail `compareRun4` (`exec_v22.mjs:73-74` includes `relations`). The record has to be a new side log, not a new `captureState` field and not a wider `armWatches` range.

**Measurable.** `INFERRED` The shared-point half is measurable from `half.k88b2` and `half.k5962`. The working-copy half is not measurable from any record the harness keeps.

**Depends on.** R6 (the link is on and the standard zone is not All). A stock control session in the same plan, the way `p-k2-save` sits beside `p-a-save` (`plan_v15.mjs:419-424`), if the write order is to be compared.

## R8 `row`

Four rows. The cursor reaches the row. The chooser opens with Off/On and the owner's label, title and help. On and Off both commit. `0x3D6F`, the stock rows, and the EVF Auto Switch chooser (title "EVF Auto Switch", id `0x0cac`) are unchanged.

**Reuse.** `seek` / `walk` / `home` and `check` with `screenText: true`, which stores `texts` and `highlight` (`real_v24.mjs:405`, `relations_t15_v10.mjs:103-120`). `highlight` is the cursor row. Commit is the `ok` key, already a commit class.

**Missing.** The session must be `kind: 'persist'` or the walks are rejected (`plan_v15.mjs:591`). There is no page-number action for the EVF regression; it is a text seek, and only if that row is within the seek bound. Construction options are not plan fields (`plan_v15.mjs:529-533`). The owner's strings are installed only when `opts.linkText` is set (`session_v6.mjs:356-363`, `415-425`, `445-453`). `PLAN.md` construction lists `linkLabel`, `linkHelp` and `linkMap`, and does not list `linkText`. `INFERRED` Passing only `linkLabel`/`linkHelp` leaves the placeholder id `0x122b` and does not install the title override, so the chooser title stays the donor "EVF Auto Switch" (`session_v6.mjs:435`, `441-442`). `linkEditor` (default `0x20a`) is also unnamed in the construction list.

Stock-row bytes and the `0x3D6F` descriptor are not in the capture. Screen text can show the old labels. Byte identity cannot be judged.

**Measurable.** `INFERRED` Row count, cursor text, Off/On, and the three owner strings are measurable from `texts` and `highlight` if `linkText` is passed and `screenText` is set on those operations. "`0x3D6F` and the stock rows are unchanged" is not measurable as bytes. The EVF title is measurable only if the walk reaches that chooser and a `screenText` check reads it.

**Depends on.** The session layer (`session_v6`), not on R1. R13's "extra row" exception depends on this row being installed. R14 is this session twice.

## R9 `persist-v4`

Session 1 sets the link On and quick-moves. Session 2 opens on the saved NVRAM. The decoded v4 record and the publication match.

**Reuse.** `nvramFrom` (`plan_v15.mjs:401-405`, `exec_v22.mjs:319-322`). `load` and `reload`. The publication fields of R1 and R6.

**Missing.** `load` returns only `{ decoded: boolean }` (`real_v24.mjs:334`). `reload` compares `mirror71` and then checks codec v3 `mirrorOf(decode(cells))` (`relations_t15_v10.mjs:55-60`). A v4 record fails that check. The decoded `link` and `version` are on the `afon-load` emit (`afon_hooks_v15.mjs:379`) and are not `persist` fields (`afon_hooks_v15.mjs:959`). `INFERRED` The store is deferred to the next settle (`afon_hooks_v15.mjs:708-711` stores only `storeOwed` at the start of settle; the move sets `storeOwed` later, line 919). A trailing `check` does not settle (`gate_v16.mjs:109`). The plan has to name the later operation that flushes the store, or session 2 will open on the pre-move document. `testHooks` / `forgetLinkForTest` (`afon_hooks_v15.mjs:929-930`) is the same-session reload the `T35` decision says is not new-session evidence. R9 should use `nvramFrom`, not `testHooks`.

**Measurable.** `INFERRED` Not with the current relations. Measurable once a v4 `reload` compares `decode(lastRecord).link`, the v4 fields, and the publication. The raw cells are already in the capture.

**Depends on.** R7 or R1 (the move), the link set (R8 or `setLink`), codec v4, and `nvramFrom`. Also on the store-flush operation above.

## R10 `persist-v3up`

A stored v3 profile loads with link Off. The first store writes v4 with every v3 field unchanged.

**Reuse.** `load`'s `decoded` flag. `nvramFrom` for the second half (the written document). Codec v4 accepts v3 and forces `link` false (`codec_v4.mjs:3-4`, `194-198`).

**Missing.** No sealed session writes a v3 record, because v15's encoder always writes v4 (`codec_v4.mjs:175-180`). `flip` corrupts one bit (`real_v24.mjs:369-375`); it does not plant a v3 image. There is no file-seed operation (vocabulary.md). A frozen v3 document, or a test-only plant, has to be added to the freeze `REAL_ONLY` list (`make_freeze_v28.mjs:40-61`) if the child is to read it. The v3-field comparison is not a relation. `profileOf` does not carry `link` (`afon_hooks_v15.mjs:106-119`), so `encode(profileOf(mirror))` under codec v4 throws `RangeError('link')` (`codec_v4.mjs:179`). `T31` decision correction 3 said `profileOf` must carry the boolean. It does not.

**Measurable.** `INFERRED` No. The bytes would be in `cells5b82` and `lastRecord` after a v3 seed exists. Nothing decodes them as "v3 fields unchanged, version now 4, link false".

**Depends on.** Codec v4's decoder, a v3 seed that the acceptance encoder cannot produce, and the store relation being moved off codec v3.

## R11 `row-noprofile`

Link On with no profile creates the profile with the editor's factory fill, stores v4 with link true, and survives a new session.

**Reuse.** `setLink` when the mirror does not encode (`afon_hooks_v15.mjs:937-952`) fills `FACTORY` slots and sets `storeOwed`. Factory bytes are also what `mirrorOf` writes (`afon_hooks_v15.mjs:123-132`). `nvramFrom` carries the document. `mirror71` is captured, so the fill can be compared.

**Missing.** The `created` flag is only pushed to `qm.log` (`afon_hooks_v15.mjs:953`), not emitted. The chooser path needs R8's row and a persistence session (`setLink` stores only when `persist.armed`, line 951, and `load` is what arms it, line 958). The same v3 store relation rejects the v4 record.

**Measurable.** `INFERRED` The created mirror and a later `stores >= 1` are measurable from the capture around the commit operation. "Created" versus "already valid" is the mirror diff on that operation. Survival is R9's `nvramFrom` shape. Not measurable until the store relation accepts v4.

**Depends on.** R8 (the On commit), codec v4, `nvramFrom`, and the v4 store relation.

## R12 `qm-sdaf`

Subject Detect on and C-AF. A held quick move, then AF-ON up and S1, behaves as stock in detection and AF mode. Bytes recorded.

**Reuse.** R1's held arrow, then `afon` up and `s1`. A stock session beside it, as `p-art-k1` sits beside `p-art` (`plan_v15.mjs:477-486`).

**Missing.** No operation sets Subject Detect or C-AF. Bring-up calls the S-AF focus API (`real_v24.mjs:309-314`). `exec_v22.mjs:224` fails the operation if `0x1e71[0]` is not 0, so a session that turns Subject Detect on fails before any R12 comparison. The T33 skip's other state writes are not in the capture (`T33` decision, "Carried into acceptance"). The plan says those bytes are recorded. They are not.

**Measurable.** `INFERRED` No. The sealed executor rejects the condition the session exists to create.

**Depends on.** R1 and the T33 skip (`afon_hooks_v15.mjs:859-872`). Blocked on an exemption from the subject literal and on a way to set the two modes without adding fields to the nine accepted sessions' captures.

## R13 `stock-free`

Free arrows, the direct screen, S1 publication and the menu match the stock image, apart from the extra row on page 27.

**Reuse.** `key`, `seek`/`walk`/`home`, `screenText`, and a stock session with `hooks: false` in the same plan (`plan_v15.mjs:477-480` is the pattern). Frame hashes exist when `shotAfter` is set (`exec_v22.mjs:272-279`). `saveScreen` can compare texts, highlight and screen with a control (`relations_t15_v10.mjs:115-118`).

**Missing.** A comparison that ignores exactly one extra row. A full text compare fails on that row. `artCompare` compares named cells and frame hashes (`relations_t15_v10.mjs:243`, used at `exec_v22.mjs:345`), not menu texts. The row is installed only when `opts.linkRow` is true (`session_v6.mjs:369`, `430`). The stock control must not install it, and the candidate must. That is a per-session option the schema cannot carry (`plan_v15.mjs:529-533`).

**Measurable.** `INFERRED` Shooting-screen publication is measurable with `targetEquals` / `liveEquals` against the stock session. The menu exception is not an existing rule. "Identical to the stock image" is measurable for frames that set `shotAfter`, and those frames will differ on page 27 if the row is visible.

**Depends on.** R8's row being installed on the candidate only. Should be the regression that runs before the move sessions change any accepted behaviour. `INFERRED` It also depends on the quick-move hooks staying inert when AF-ON is not held: the claim returns through to stock unless owner is 2 and mode is not 1 (`afon_hooks_v15.mjs:840`). The accepted table's `up` steps are editor steps (`table_v2.mjs:38-39`) and its AF-ON edges are not interleaved with arrows (`table_v2.mjs:47-48`). That is not a proof that no accepted operation meets the claim predicate. The run-4 row compare is that proof, and it has not been run here.

## R14 `row`, two runs

Stock mapped key 0 and a non-zero key, compared through open, commit and reopen. The policy is chosen on the result.

**Reuse.** R8's walk and commit. `opts.linkMap` is the mapped-getter answer (`session_v6.mjs:384-387`). Default `null` leaves the stock path. A second session can pass a non-zero value if the runner reads it from that session.

**Missing.** `linkMap` is not a session field, so `validatePlans` would reject it (`plan_v15.mjs:562-564`). One `runZone` call is one session (`real_v24.mjs:115`), so two sessions in one plan are enough. Two launcher runs are the other reading of "two runs". Either way the option has to be per session. The policy result (whether key 0 leaves the row unset) is whatever the chooser then shows. There is no relation that names it. `T31` decision correction 3 records that a mapped zero is a hypothesis, not a chosen policy.

**Measurable.** `INFERRED` Only as screen text and as whether the setter ran (`linkRowLog`, which the executor does not read; `session_v6.mjs:373-381`, `653`). The plan says the policy is chosen on the result. `INFERRED` That choice is an owner decision. This task does not make it. The harness can record the two behaviours. It should not treat either as the pass until the plan states which observation selects which policy.

**Depends on.** R8. Reopen depends on R9's `nvramFrom` if "reopen" means a new session rather than a second walk.

## Dependency order

`INFERRED` from the lines above.

1. R13's stock half, and the proof that the nine accepted sessions still match run 4, before any new pass is trusted.
2. R1, then R2 and R3 and R4 and R5, which only need the move.
3. R6, then R7. R7's working-copy half cannot pass on the module as it is.
4. R8, then R14's two recordings, then R11.
5. R10's v3 seed, then R9, then R11's reopen.
6. R12 last, because it contradicts the subject literal.

R6 does not depend on R8. R9 depends on a move session and on a link that is On. R13's menu exception depends on R8's row existing.
