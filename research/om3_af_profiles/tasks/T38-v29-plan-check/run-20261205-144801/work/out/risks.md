# 4. Risks

`INFERRED` throughout, from the sealed review decisions and from the conflicts in wiring.md and mapping.md. These are the items most likely to take more than one review round. No choice is made here.

The T15 code reviews that cost an extra round were not disagreements about the feature. They were checks that could pass for the wrong reason, a captured field that would have moved the run-4 rows, a module the exit check still named, or a rule the plan and the gate did not share. The same four shapes are present in this plan.

## 1. Codec v3 relations against a v4 store

`decision-code-v25.md` kept the expectation `encode(fixture B)` and refused a silent substitution of a different source. `relations_t15_v10.mjs:202-206` is that expectation for every store: cells equal codec v3 `encode(profileOf(mirror71))`.

v15 always stores version 4 (`afon_hooks_v15.mjs:386-399`, `codec_v4.mjs:175-180`). The sealed persistence sessions are on the identity plan (`plan_v15.mjs:504`). They store. The identity plan does not write a seal if a relation fails (`exec_v22.mjs:271`).

`INFERRED` The first code review will reject a runner that imports v15 and still judges stores with v3, and it will also reject a comment that says the old plans "still pass" without a relation that names v4. `profileOf` still omits `link` (`afon_hooks_v15.mjs:106-119`), so pointing `encode` at codec v4 without adding the boolean throws (`codec_v4.mjs:179`). `T31` decision correction 3 already required the boolean on `profileOf`.

**Pre-empt.** State in the plan, before the build:

- old sessions store v4 with `link: false`
- the relation decodes both the stored cells and a v4 encoding of the mirror with that link
- v3 field equality is a field compare, not a byte compare with `codec_v3.mjs`
- `profileOf` either grows `link` or the relation adds `link: false` itself, and the plan says which
- the identity seal is new, and the run-4 nine stay on codec-free captures so their rows do not move

## 2. A new captured field, or a wider watch, moves run 4

`decision-code-v25.md` correction 1: capturing `0x5871` was rejected as the way to anchor a value, because `compareRun4` compares before and after of the nine accepted sessions field for field. The step stayed a literal (`plan_v15.mjs:197-206`).

R4's bypass cells, R7's `0x8b54[1338]`, and R12's detection bytes are not in the capture (`state_v1.mjs:6-17`, `real_v24.mjs:166-167`). The obvious fix is to add them. That fix changes every identity row, including sessions that never quick-move.

`exec_v22.mjs:73-74` also compares the relation list on those rows. Extending `armWatches` (`afon_hooks_v15.mjs:731-739`) changes pose-watch relations on operations that already set `watch`.

**Pre-empt.** Keep `captureState` and the existing watch ranges. Put new observations in session JSONL lines that `compareRun4` does not read. It reads `settle-late-return` only (`exec_v22.mjs:77-87`). Say in the plan that R7's write order is a side log on v29 operations, and that R4's bypass may stay open, which the plan's own sentence already allows (`PLAN.md` R4).

## 3. A check that passes when the event did not happen

`decision-code-v21.md` correction 1: `resetKept` used a witness from too early, so a later step that restored the value could satisfy it. The fix was a witness immediately before `Yes`, plus a requirement that the snapshot is complete.

R5's "applies no queued move" and "moves only in the new hold" are position comparisons. A position that never changed also satisfies them. The `drop` events that would show the queue was non-empty are not emitted (`afon_hooks_v15.mjs:713-717`). R9's "session 2 matches" passes vacuously if the move's store is still `storeOwed` when the document is taken (`afon_hooks_v15.mjs:711` versus `919`). `load` returning `{ decoded: true }` (`real_v24.mjs:334`) does not say the link bit matched.

`decision-code-v28.md` records the art-boundary form Sol did accept: the boundary always passes and the record shows `namedChanged` and the values, while equality stays enforced. That is the shape for a drop: the relation records `why` and the queue length, and a missing event fails.

**Pre-empt.** Emit `drop`, `set-link` and the working-copy writes. Make the R5 and R9 relations fail when those events are absent. Name the operation that settles after the move so the store is in the document `onNvram` reads (`real_v24.mjs:134`).

## 4. The plan and the gate disagree

`decision-code-v23.md`: `seekTitle` had to be refused by the validator and by the gate with one function, because a plan-only check could still deliver a commit key. `plan_v15.mjs:548` and `gate_v16.mjs:99-120` are that pair. `exitcheck_v28.mjs:36-39` is the third copy: the filenames the child must load.

`PLAN.md` says the old plans pass, and also says one runner imports v15, v6 and v4. Those statements disagree with `relations_t15_v10.mjs` and with `REQUIRED_LOADS`. The construction list names `linkLabel` and `linkHelp` and not `linkText`, while the title hook runs only for `linkText` (`session_v6.mjs:415`). A review that diffs the plan against the call sites will return this as a required correction, the way v21's run brief had to be reissued (`decision-code-v21.md` correction 2).

**Pre-empt.** One table in the plan: session id, `link`, `linkRow`, `linkText`, `linkMap`, `testHooks`. The runner reads that table and nothing else. `ACTIONS` and `dispatch` stay in lockstep if any action is added. `REQUIRED_LOADS` names v15, v6 and v4, and `MODE_FORBIDDEN.real` names v14, v5 and v3. `testHooks` is false in that table.

## 5. Absolute imports and the freeze path

`T35` decision A3 required the machine-specific imports and `globalThis` to go. `session_v6.mjs:653` uses `ctx.bindAfon`. `afon_hooks_v15.mjs:40-42` still imports `C:/Dev/OM3-research/...` by absolute `file:///` URL. v14's copies of those imports are relative (`afon_hooks_v14.mjs:38-40`).

The sealed freeze fails a read whose path is outside the freeze (`exitcheck_v28.mjs:84-87`). A first review of a runner that imports v15 unchanged will stop on the inventory, before any quick-move assertion is reached.

**Pre-empt.** Rewrite the three imports to the v14 relative paths as part of copying the module into `work/harness`. Do not import the development tree. Add the owner sentences as literals in that copy so the freeze hash covers them (`PLAN.md` line 41).

## 6. R12 and R14 are not pass conditions yet

R12 requires Subject Detect on. The executor rejects `subject !== 0` on every operation (`exec_v22.mjs:224`). There is no setup for that mode or for C-AF (`real_v24.mjs:298-316`). `INFERRED` A session written to the plan's sentence fails in the executor. An exemption that changes the relation text on the nine accepted sessions fails run 4 (`exec_v22.mjs:73-74`).

R14 says the mapped-key policy is chosen on the result (`PLAN.md` R14). `T31` decision correction 3 left mapped zero as a hypothesis. `INFERRED` A review will reject a pass that treats either result as success, because the plan has not said which observation selects which policy. `decision-code-v28.md` accepted a boundary that records the values and does not fail them. R14 can be that kind of record. It cannot be a pass until a later decision names the policy.

**Pre-empt.** Mark R12 blocked on an executor exemption that the nine sessions do not take, and on bytes that are side-logged rather than added to `captureState`. Mark R14 as two recorded sessions, not as a pass. Say so in the plan so the code review does not invent the policy.

## 7. What is less likely to need a second round

`INFERRED` Arrow hold, main-dial, and pose-while-down do not need new actions (mapping.md). The menu walk does not need a page-number action if R8 is a persistence session and the EVF row is reached by text. `bindAfon` has one honest call site, immediately after `installCombined` returns (`real_v24.mjs:283-285`). The NVRAM handoff can be reused as it is (`exec_v22.mjs:319-330`). The pure tests named in `PLAN.md` lines 42-43 (codec v4, step, ring, grid, epoch, reload drop, claim predicate) can be extracted without touching the emulator. They are not exported today: the arithmetic and the epoch filter sit inside `installCombined` (`afon_hooks_v15.mjs:874-923`, `712-718`). `INFERRED` A test that copies the formulas instead of importing them will be rejected as an unanchored duplicate, on the same ground as `decision-code-v25.md` (the expectation must be the function the session runs). Export the functions the tests call.

## Review order this implies

`INFERRED` Sol's first code review will be able to finish the wiring, the freeze names, the v4 relation and the vacuous checks if the plan states them. It will not be able to finish R7's working-copy write, R10's v3 seed, R12's modes, or R14's policy, because those are not specified as behaviour plus a record. Leaving them as pass conditions is what produces the second round.
