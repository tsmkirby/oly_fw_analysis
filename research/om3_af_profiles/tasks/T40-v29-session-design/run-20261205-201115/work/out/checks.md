# Checks

`STATIC` unless marked `INFERRED`. `SESSIONS.md` §1 says `exec_v23` calls `judgeV29(judge, opId, check, before, after, q, ctx)`. `exec_v23.mjs` has no such call. The only v29 judgement in the executor is `sdcafCheck` (`exec_v23.mjs:281-288`). `q` is built for a `spec.v29` session (`real_v25.mjs:523-534`) and stored on `qmrec.jsonl`. A `v29Check` is not read.

At that line the executor has the op's full `before` and `after` (`r.before`, `r.after`) and `q`. Earlier ops of a persistence session are in `persistRec` (`exec_v23.mjs:257-262`). Every op's full state is also kept on the identity row (`exec_v23.mjs:225-226`). `compact` (`exec_v23.mjs:106-112`) drops `slots`, `mirror71`, `texts`, `persist`, and `cells5b82` from the log row. A judge that receives `r.before` and `r.after` still sees them.

`qm` on `q` is `qm.log` since `qmMark` at the start of this op (`exec_v23.mjs:204`, `real_v25.mjs:524-526`). Store rows are pushed to `persist.log` (`afon_hooks_v15.mjs:399-400`) and are not in `qm.log`. `persistState()` returns the store count and `lastRecord` (`afon_hooks_v15.mjs:959`) and does not return `version` or `link`.

## Where a move is logged

`STATIC` `key` settles inside the delivery, before the gate returns (`play.mjs:1578`, `1787`, `1796`; `session_v6.mjs:539`). The claim is pushed during that settle (`afon_hooks_v15.mjs:851`). The wrapper then runs `applyQuickMoves` before `key` returns (`afon_hooks_v15.mjs:708-718`).

`INFERRED` The op whose `qm` slice contains the `move` or `move-linked` event is the arrow **down**. The arrow up starts a new `qmMark`, so its slice does not contain that event. §1 says the applying op is a key's up, or a `settle` op. A check hung on the up, or on a later `settle`, sees an empty move list and fails. It does not pass. The hold in §3 has to put the check on the down.

`STATIC` A step that leaves the position unchanged returns before any `move` or `edge` event (`afon_hooks_v15.mjs:904`). A preset step that lands back on the ring takes that path: the raw step is inside the 39×27 grid, the clamp restores the same cell, and the log gains nothing.

## Arithmetic against `applyQuickMoves`

`STATIC` `afon_hooks_v15.mjs:874-923`.

- Grid: 39 columns by 27 rows. `pos = row * 39 + col` (`816-817`, `898-902`).
- One pending press adds `dir * step` once. It does not walk unit steps.
- Unlinked, zone 6–9 with both step bytes not `0xFF`: step is the mirror pair at `0x37 + 2*(zone-6)` and `0x38 + 2*(zone-6)`. Otherwise the step is live `0x5871` index 0 (vertical) and index 1 (horizontal) (`885-892`).
- Linked: the step is always the live pair. The zone is `0x99a1[bank]`, not the mirror zone (`884`, `887`).
- Leaving `0..38` or `0..26` logs `{ event: 'edge', pos, dir }` and does not change `pos` (`900`). `pos` is the cell already occupied. The event has no `to`.
- A step that stays on the grid is then clamped. Preset (`zone` outside 6–9): columns 1..37, rows 1..25. Custom: columns 0..38, rows 0..26 (`893-901`). That matches the T34 stops (preset ring; C1 at 0, 38, 0, 26).
- The log field is `step: [sx, sy]` with horizontal first (`910`, `920`). `zone`, `preset`, `bank`, `from`, and `to` are on the same object.
- One call logs one `move` or one `move-linked` for the whole batch, after the loop (`910`, `920`). A single press is one entry in `qm.pending` (`851`).
- Linked writes `0x88b2[0]` and `0x5962[bank]` and returns before `writeMirror71` (`905-913`). Unlinked writes the mirror position of `bank()` and mirror offset `0x22` (`915-918`).
- The drop field is `why`, with values `hold-ended`, `record-reloaded`, and `earlier-hold` (`713-717`). §1 calls that field `reason`.

`INFERRED` A `grid(from, dir, step, preset)` that returns the clamped cell matches the code for a step that stays inside 39×27. A step off that grid does not move and is an `edge` event, so a formula that returns the nearest on-grid cell disagrees with the log. The design's sentence "to = grid(...)" covers both, and the code splits them.

`INFERRED` §2 and R7 say a linked hold uses the standard zone's step and bound. The code uses the standard zone as the bound (preset ring versus full grid) and uses the live step even when `0x99a1[bank]` is 6–9. `v-p-link` step 6 sets the standard zone back to Single, which is a preset, so that session's step is the live pair on both readings. A linked custom zone would not be.

`INFERRED` `v-q-edges` holds toward the edge twice and checks `edge`. For C1, the first hold can log `move` onto column 0 or 38 or row 0 or 26, and the second hold logs `edge` with `pos` equal to that stop. For a preset already on column 1, a left step of 1 stays inside the grid, clamps back to 1, and logs nothing. The same is true of column 37, row 1, and row 25. An `edge` check on that second hold fails. A check on the first hold can match "a move whose `to` equals the stop" if the stop literal is the ring cell.

## Kind by kind

### `move`

`STATIC` Needs one `move` event with the given `bank` and `from`, and `to` equal to the judge's own grid result; the event's `step` and `zone` equal the literals; `after.target` differs from `before.target`; live `0x88b2[0]` and `0x5962[*]` are unchanged.

Inputs: the event is on `q.qm` of the arrow-down op. `target` and the live slots are on `before`/`after` (`state_v1.mjs:48-65`). The literals are on the check. The grid result is the judge's, from those literals.

`INFERRED` The check fails when the event is absent, so a hold that never moved does not pass. `target` must change, so a logged move that does not publish does not pass. The expected `to`, `step`, and `zone` are literals or the judge's arithmetic. They are not read back from the hook as the expected value. The event is only the witness.

Placing the check on the up, as §1's sentence about "the key's up op" requires, makes every interior move fail. That is a false failure, and it is not a vacuous pass.

### `moveLinked`

`STATIC` Same shape, event name `move-linked`, then `after` live `0x88b2[0]` and `0x5962[bank]` equal `to`, and the mirror position banks are unchanged.

Inputs: the event is on the down op's `q.qm`. The live cells and `mirror71` are on `before`/`after`. The unlinked path is the one that writes mirror positions (`afon_hooks_v15.mjs:915-918`). The linked path returns before that write.

`INFERRED` The same non-vacuous rule as `move`. A missing event fails the check. The mirror comparison can be done from `mirror71` bytes `0x0a` through `0x15` (six banks, width 2; `afon_hooks_v15.mjs:87`).

### `noMove`

`STATIC` No `move` or `move-linked` in the op's `q.qm`. `mirror71`, the live slots, and `target` unchanged. With `drop` set, exactly one `drop` whose `why` equals that string.

`INFERRED` Without `drop`, the check passes whenever this op's slice has no move event and the three states are unchanged. An arrow the hook never saw passes. That is vacuous for "the hold was handled". With `drop: 'hold-ended'`, the missing `drop` fails the check.

Case (a) in §3 is AF-ON down, Right down, AF-ON up, Right up. Right down runs while the owner is still 2, so that settle applies the move (`afon_hooks_v15.mjs:718`, `874`). AF-ON up then finds `qm.pending` empty, because the same settle that queued the press also splices it out (`afon_hooks_v15.mjs:875`). There is no `hold-ended` drop. A `noMove` plus `drop: 'hold-ended'` on any of these ops fails. It does not pass because the feature was absent: the move event is present on the down.

`hold-ended` is logged only when a settle ends with pending still queued and (owner not 2 or mode 1) (`afon_hooks_v15.mjs:713`). The claim refuses to queue unless owner is 2 and mode is not 1 (`afon_hooks_v15.mjs:840`). Separate key ops do not change the owner inside the arrow's settle. The drop and the queue are not in the same settle for this sequence.

### `edge`

`STATIC` An `edge` event, or a `move` whose `to` equals the stop literal. The stop equals a recorded stop from an earlier session and op.

Inputs: events are on `q.qm`. The `edge` event's stop has to be taken from `pos`, because there is no `to`. The recorded stop is that earlier op's `slots` (`0x5962` / `0x88b2`) or its `move.to` if that session is v29. §3 does not name the session's op. `v-k-edges` is earlier in §4 only as a session name.

`INFERRED` The check fails when the second preset hold logs nothing, so it does not pass vacuously. The expected stop is a literal or a recorded state. Using the hook's `pos` as the candidate's stop is the witness, which matches §1's rule if the expected stop is the recorded stock value and not `pos` itself copied into the expected side.

### `skip`

`STATIC` A `mode-skip` event for the expected key, and a press claim at site `0x61081e41` with its queue flag.

Inputs: both are on `q.qm` of the arrow down (`afon_hooks_v15.mjs:851-853`, `866-869`). The claim object has `site`, `kind: 'press'`, and `queued`. The mode-skip object has `key` equal to the last UI_IN full-key code (`afon_hooks_v15.mjs:861-865`). Right down is `0x02000008` in that comment. The plan's key name is the string `'right'`.

`INFERRED` Requiring both events means a silent op fails. Not vacuous. The expected key has to be the numeric code. A literal `'right'` does not equal the logged `key`. The expected site `0x61081e41` is a literal and matches `QM_CALLS` (`afon_hooks_v15.mjs:831`).

### `free`

`STATIC` No claim and no `mode-skip`. `after.screen` is the direct screen (`'direct'`, `play.mjs:2260`). The standard point changes by a stock step given as a literal.

Inputs: `q.qm`, `after.screen`, and `slots` for `0x88b2[0]` and `0x5962[bank]`. The kind's field list in §1 does not include the step number. The literal has to be added to the object, and `v29Check` is already an illegal key.

`INFERRED` The screen and the point delta are positive requirements, so a no-op does not pass. The "no claim" half passes when the hook did not run. Together with the point change, the check does not pass on an unchanged point. The step literal is not on the schema as written.

### `epoch`

`STATIC` One `drop` with `why` `earlier-hold`, and exactly one applied `move` from the new hold.

`INFERRED` `qm.epoch` increments when a settle's reconcile return sees the owner leave 2 (`afon_hooks_v15.mjs:703`). That settle is the AF-ON up, and the same wrapper then drops any pending as `hold-ended` because the owner is no longer 2 (`afon_hooks_v15.mjs:713`), before the `earlier-hold` filter (`717`). A later AF-ON down and arrow are new settles. Each arrow down applies its own move inside that down's settle. The `earlier-hold` filter sees a pending list only when a queued press has survived until a later settle while the owner is still 2. Key delivery does not leave a press queued across settles. See `settle.md`.

The check on the design's trailing `settle` finds no `earlier-hold` drop and no move. It fails. It does not pass vacuously. §5.2 already records this case as a boundary. The §3 session still names the check `epoch` on that `settle`.

### `reloadDrop`

`STATIC` A `drop` with `why` `record-reloaded`. Mirror, live cells, and `target` equal `before`. Stored cells equal the planted change.

Inputs: the drop would be on `q.qm`. The three states are on `before`/`after`. Stored cells are `after.cells5b82` on a persistence session (`real_v25.mjs:447`). The planted words are the `plantRecord` op's `cells` literal.

`INFERRED` In `v-p-reload` the Right down applies and clears `pending` before `plantRecord`. `plantRecord` writes the 13 cells and does not settle. The following `settle` runs `reloadIfChanged` (`afon_hooks_v15.mjs:712`, `403-408`), which can reload the mirror, and the `record-reloaded` drop runs only if `pending` is still non-empty (`715`). It is empty. The check fails on the missing drop. The "no side effect" half can be judged from `before`/`after`. A reload that does change the mirror fails that half. Neither half passes merely because the move was never queued: the drop requirement fails closed, and a real reload that changes the mirror also fails the equality.

### `linkPub`

`STATIC` `after.target` equals the recorded `target` of a stock session whose standard point and zone are the AF-ON zone at the same point.

Inputs: `after.target` is 10 bytes (`state_v1.mjs:54`). The stock op's `target` is on that op's identity row. §3 names the session `v-k-linkpub` and the action "S1 down", and does not name the op id. `v-k-linkpub` is in the stock prefix of §4, before the candidates.

`INFERRED` If the candidate's own AF-ON point already publishes the same 10 bytes as that stock S1, the check passes with the link off. The session sets the standard point to P1 and does not say that the mirror's AF-ON point differs from P1. The check is then true for a linked press and for an unlinked press. That is a vacuous pass relative to "the link is what published P1". The fix is a seeded own-point whose stock publication differs, and a comparison that uses the stock recording as the expected value. The expected bytes then come from the earlier session, which §1 allows, and not from this op's hook.

### `linkAll`

`STATIC` `after.target` equals the recorded publication of the unlinked control at the same mirror.

Inputs: `after.target`. The other side is an earlier op's `target`. §3 does not name the session or the op. No session in §4 is described as that unlinked control. `v-q-steps` publishes AF-ON from its own mirror, under a different setup.

`INFERRED` With the reference unnamed, the check cannot be written as §1 requires ("a recorded state from an earlier op or session"). There is no hook value to substitute, so the hole is a missing ref, not a value taken from the code under test.

### `cells`

`STATIC` `q.cells` equals the literals `live5871`, `work1338`, `c2c`, `c3b69`.

Inputs: those four are exactly `qmRec.cells` on every v29 op (`real_v25.mjs:527-531`). They are sampled once, at `qmRec()` time, which is after the op (`exec_v23.mjs:282`). There is no before-image of them on `q`.

`INFERRED` Literals are the expected values. A setup that leaves the getters at 0 fails a check whose literals are `[3, 5]` or `1`. Not vacuous. The sample is after the op, so a `set` of `0x2c` can be checked on that same op.

### `stored`

`STATIC` The persist store count increased. A store event on `qmrec` has version 4. The cells decode with `link` and `position[pose]` equal to literals.

Inputs: `before.persist.stores` and `after.persist.stores` are on the capture for a persistence session with the hook (`real_v25.mjs:450`, `afon_hooks_v15.mjs:959`). `after.persist.lastRecord` and `after.cells5b82` are the stored bytes. Codec v4 `decode` yields `version`, `link`, and `position` (`codec_v4.mjs:183-198`). The store row that already contains `version: 4` and `link` is on `persist.log` (`afon_hooks_v15.mjs:399`) and is not on `q`.

`INFERRED` A judge that decodes `lastRecord` and compares to literals does not take the expected version or link from the hook. A judge that requires a store event inside `q.qm` fails every real store, because that event is not written there. Requiring the count to increase fails a session that never stored. The existing `judgeStoreIfAny` already requires an increased count and a v4 decode (`relations_t29_v1.mjs:212-218`) and does not check a literal `link` or a literal position. `stored` is stricter, and its event location does not match the log the hook writes.

The design's rule that a persistence check is preceded by `settle` matches the hook: `storeOwed` is consumed at the start of the next settle (`afon_hooks_v15.mjs:711`). A `stored` check on the move's down op sees the count still unchanged, and fails. On the following `settle` op, the count can have increased. That part is not vacuous.

## `sdcafCheck`, which is implemented

`STATIC` Six literals, judged only on the op that sets `sdcafCheck`, and only when `qmRec` exists (`exec_v23.mjs:283-286`). The reads exist only when `spec.subjectFrom` is set (`real_v25.mjs:532`).

`INFERRED` This is the T39 setup assertion. It does not compare the candidate arm with the stock arm op by op, and it does not read `0x90a1`. A blank boot fails the six literals (T39: those values are false on a blank boot). Not vacuous for the setup. It is a narrower check than §3's "per op, equal stock".
