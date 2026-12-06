# Run-4 safety

`STATIC` unless marked `INFERRED`. The nine sessions are `k1e`, `k2`, `candidate`, `zk1e`, `zcand`, `disp-seed-a`, `disp-seed-b`, `disp-k2`, and `disp-k1` (`references_v2.json:45-54`; the same ids are the run-4 inputs in `make_freeze_v28.mjs:58-59`). `compareRun4` compares, for those ids only, the identity `before`/`after`/`ident`, the log row (`pass`, `problems`, `commit`, `settle`, `before`, `after`, `ident`, `relations`), the `settle-late-return` lines, and the four `disp-*` refresh files (`exec_v23.mjs:63-99`).

`qmrec.jsonl` is not one of those records.

## The three gates the brief names

### `exec_v23`

`STATIC` `qmrec` is appended only inside `if (observe.qmRec)` (`exec_v23.mjs:281-288`). `observe.qmRec` is set only when `spec.v29` (`real_v25.mjs:523`). None of the nine sessions has `v29` (`plan_v16.mjs` session objects: the identity list at `510` is the T15 ids). The `qmMark` call is the same guard (`exec_v23.mjs:204`).

`STATIC` `sdcafCheck` is inside that same `if`, and it also requires `op.sdcafCheck` (`exec_v23.mjs:283`). No T15 op has that field. The six `sdcaf` relation lines are not added to a T15 log row.

`STATIC` The subject relation for a session without `subjectFrom` is `literal:0 (0x1e71[0])` with expected value 0 (`exec_v23.mjs:236-237`). That is the same source string the v23 edit replaced (`mk_r12.cjs:53-56`). The nine have no `subjectFrom`. Their subject relation source is unchanged.

### `real_v25`

`STATIC` `rowOptions` returns `{}` when `spec.v29` is absent (`real_v25.mjs:154-155`). `bindAfon` runs only when `hooks && spec.v29` (`real_v25.mjs:312`). The extra getter reads (`0x5871`, `0x8b54[1338]`, `0x2c`, `0x3b69`, and the subject-detect set) are inside the `spec.v29` branch (`real_v25.mjs:523-533`).

`STATIC` A key with no `budget` takes the previous call, `rawCtx.key(k, d)` (`real_v25.mjs:348-349`). The nine have no `budget`. `plantRecord` and `settleNow` are not actions those sessions use (`plan_v16.mjs` `ACTIONS` gained them; the T15 op lists were not rewritten by `mk_plan_gate.cjs`, which edits the validator and the two new actions only).

`STATIC` `session_v6` installs the Position Link row, the private strings, and the title hook only when `linkRow` / `linkText` are set (`session_v6.mjs:356-363`, `415-425`, `430`). Those options are absent for the nine. The page-27 count written for a candidate image stays 3 (`session_v6.mjs:390`).

### `relations_t29_v1`

`STATIC` Store, load, reload, `decodesTo`, `profileA`, `storedFixture`, `unset`, and `flipped` now say codec v4 (`relations_t29_v1.mjs:60`, `68`, `101`, `172`, `184`, `189`, `193-198`, `212-218`). The sealed module says codec v3 at the same judgements (`relations_t15_v10.mjs:52`, `60`, `93`, `164`, `176`, `181`, `206`). The log row stores `source` (`exec_v23.mjs:291`).

`STATIC` Those judgements run only for `s.persist` (`exec_v23.mjs:257-261`) or for a session `after` entry. The nine are `t8d`, `zone`, and `display` (`plan_v16.mjs:140`, `191`, `259`, `294`). They are not in `PERSIST_ORDER` (`plan_v16.mjs:494`). Their log rows do not contain these source strings.

## What does change a T15 session

`STATIC` The encoder writes version 4 (`codec_v4.mjs:22`, `140`) and a link bit at bit 180 (`codec_v4.mjs:166`). A version-3 record is a different byte string: the version field differs, and the CRC covers that field (`codec_v4.mjs:169-170`). `storeProfile` encodes with this function (`afon_hooks_v15.mjs:386-387`).

`INFERRED` Every hooked T15 persistence session that stores (`p-a-save`, `p-a-open`, `p-a-reopen`, `p-b-save`, `p-b-open`, `p-corrupt`, `p-corrupt-open`, `p-art`, and any other persist session with `hooks: true`) writes v4 cells. `cells5b82` is on the persistence capture (`real_v25.mjs:447`). Those identity rows change. Their log relations change because the source strings changed. They are T15 sessions. They are not among the nine, so `compareRun4` does not look at them.

`STATIC` `p-k1e-x8`, `p-k2-save`, and `p-art-k1` are `hooks: false` (`plan_v16.mjs:421`, `426`, `484`). They do not run `storeProfile`. A `decodesTo` / `load` / `reload` source string on a later hooked session still changes that session's log row. `p-k2-save`'s own ops do not call `judgeStoreIfAny` unless `persist.stores` increased, and with `hooks: false` the hook is not installed (`real_v25.mjs:310`).

`STATIC` `plan_v16.mjs:413` still describes the persist sessions as "afon_hooks_v13, codec v3". The code that runs is v15 and v4.

## The nine and the v15 hook

`STATIC` `real_v25` installs `afon_hooks_v15` for every session with `hooks: true` (`real_v25.mjs:310`), not only for `spec.v29`. Among the nine, that is `candidate`, `zcand`, `disp-seed-a`, `disp-seed-b`, and `disp-k2` (`plan_v16.mjs:135`, `259`, `294`). `k1e`, `k2`, `zk1e`, and `disp-k1` have `hooks: false`.

`STATIC` v14's settle wrapper stores, reloads, then runs the owed writer (`afon_hooks_v14.mjs:702-712`). v15 inserts the quick-move drops and `applyQuickMoves` between the reload and the writer (`afon_hooks_v15.mjs:708-723`), and it observes the UI_IN full-key forwarder (`afon_hooks_v15.mjs:864-865`) and hooks the two claim sites and the mode call (`833-873`).

`STATIC` The claim runs when the code is an arrow, the owner is 2, and the mode is not 1 (`afon_hooks_v15.mjs:836-840`). Otherwise the hook passes the call through.

`STATIC` Display edges are `s1` and `afon` only (`lib_valid_t9d.mjs:11-15`). They are not arrow codes. The candidate table's arrow steps that this plan keeps are the editor steps (`table_v2.mjs:38-39`, `51`), which set `flagOn: true`. `candidateTableOps` skips the `n-*` steps (`plan_v16.mjs:322`), and those are the arrows without `editor: true` (`table_v2.mjs:69-70`). `zcand` presses AF-ON down and up (`plan_v16.mjs:249-257`) and does not press an arrow between them.

`INFERRED` On those ops the claim predicate is false, `qm.pending` stays empty, and steps 4–7 of the v15 wrapper do not write. The owed writer still runs where v14 ran it. The identity `before`/`after` bytes of the nine are not given a new store by this path, and their relation sources are unchanged by the three gates above.

`INFERRED` The new observe on `0x600460ff` is installed for the five hooked sessions and runs whenever that site is reached during a settle. An observe that only stores `qmLastKey` does not by itself change a captured slot. It does count as hook work inside the settle. `compareRun4` also compares `settle-late-return` rows and the four refresh files (`exec_v23.mjs:82-99`). Whether those bytes stay equal is not settled by reading the hook. This note does not call the nine proven identical. It calls the named gates (qmrec, the sdcaf relations, the extra reads, `bindAfon`, and the v4 relation strings) off for the nine, and the quick-move write path idle for the keys those nine press.

`STATIC` Adding the v29 sessions after the T15 list, as §4 asks, does not insert ops into the nine. `compareRun4` walks `run4.sessions` and each session's own op ids (`exec_v23.mjs:69-70`). Sessions that run later do not rewrite rows already recorded.
