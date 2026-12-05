# 3. Wiring v29 into the sealed runner

`STATIC` unless marked `INFERRED`. The plan's construction sentence is `PLAN.md` lines 36-40: `real_v25` imports the modules by name, passes `link` and `testHooks` to `installCombined`, passes `linkRow`, `linkLabel`, `linkHelp` and `linkMap` to `runZone`, and calls `ctx.bindAfon` after install. The launcher, freeze, exit check and tests become the v29 versions. The freeze covers the v15, v6 and v4 modules and the owner's text.

"No module redirection" matches the check driver, which rewrites an import of `afon_hooks_v14.mjs` onto an absolute path (`qm_v1_v15.mjs:16-23`). The sealed runner does not do that. It imports files by relative path.

## Import sites

`STATIC` `real_v24.mjs:71-80`. The real adapter imports:

- `installCombined`, `readGetter`, `setKey`, `writeMirrorBytes`, `writeMode`, `GETTER` from `./afon_hooks_v14.mjs`
- `createGate`, `guardDelivery` from `./gate_v16.mjs`
- `installRefresh` from `./refresh_v5.mjs`
- `runZone` from `./session_v5.mjs`
- `seekTitle` from `./navtitle_v1.mjs`
- `captureState` from `./state_v1.mjs`

`STATIC` `run_v28.mjs:123`. Real mode imports `./real_v24.mjs` and no other adapter.

`STATIC` `relations_t15_v10.mjs:21-22`. The store and profile relations import `decode`/`encode` from `./codec_v3.mjs` and `mirrorOf`, `profileOf`, `recordOfCells` from `./afon_hooks_v14.mjs`.

`STATIC` `exitcheck_v28.mjs:36-39`. Those filenames are the required loads. `afon_hooks_v14.mjs` is required. `codec_v3.mjs` is required. `session_v5.mjs` is required in real mode. A v29 runner that imports `afon_hooks_v15.mjs`, `session_v6.mjs` and `codec_v4.mjs` instead must change `REQUIRED_LOADS` and `MODE_LOADS` together, and add the v28 names to `MODE_FORBIDDEN.real`. Leaving both the requirement and the new import in place fails the exit check either for a missing load or for a forbidden load.

`STATIC` `afon_hooks_v15.mjs:40-44`. The v15 module does not import like v14. v14 imports the factory map, `state_v1.mjs` and `predicates_v3.mjs` by relative path and imports `./codec_v3.mjs` (`afon_hooks_v14.mjs:38-41`). v15 imports the same three modules by `file:///C:/Dev/OM3-research/...` absolute URLs, and imports `./codec_v4.mjs`. `INFERRED` Those absolute URLs are the machine-specific imports `T35` decision A3 said to remove. The sealed child grants freeze paths and rewrites only URLs under the workspace `ref` mount (`run_v28.mjs:83-94`). An absolute `file:///` URL is a different path string. It will not follow the mount rewrite. Copied into `work/harness`, the relative `./codec_v4.mjs` import is the one that matches the seal. The three absolute imports have to become the v14 relative imports before a freeze can name them.

`session_v6.mjs` has the same Node imports as `session_v5.mjs` (`session_v6.mjs:24-28`, `session_v5.mjs:20-24`). It does not import the hook. The hook arrives through `ctx.bindAfon`.

## Option path to `installCombined`

`STATIC` `real_v24.mjs:240`, `283`. The only object passed today is `hookOpts`, filled with `onGetter` and `refreshId` when a display recorder is installed (lines 280-282). `link` and `testHooks` are not set.

`STATIC` `afon_hooks_v15.mjs:188`, `817`, `929-930`. `opts.link` is the initial link, before any load. `opts.testHooks` adds `forgetLinkForTest` to the returned API. `opts.onGetter` and `opts.refreshId` are still read (lines 446-453, 782, 791, 806). `INFERRED` A v25 `installCombined(ctx, modelMod, menuMod, hookOpts)` can keep the display fields and add `link` and `testHooks` on the same object. `link` has to be chosen per session. The sealed `spec` has no such field (`plan_v15.mjs:529-533`), so either `plan_v16` adds a session field or the runner keeps a table from session id to options. A table outside the plan object is invisible to `validatePlans`. `INFERRED` The option belongs on the session, or a typo in the table never fails the plan check.

`INFERRED` Acceptance should pass `testHooks: false`. `forgetLinkForTest` is the same-session reload `T35` decision A3 keeps in test code only. R9 is a new session (`PLAN.md` R9). Turning the option on in the acceptance runner exposes an API the acceptance sessions must not call.

`onGetter` must stay. Display sessions with `spec.hooks` set `hookGetter: !spec.hooks`, which is false (`real_v24.mjs:270`). The recorder then hears getters only through `opts.onGetter`. v15 still calls `opts.onGetter` from the getter hook and from the display substitutions. That is the same contract as v14 (`afon_hooks_v14.mjs:441-444`). Stock display (`hooks` false) does not install the combined hook, and the recorder observes the getter itself (`refresh_v5.mjs:60-83`). `INFERRED` No double observation if `real_v25` keeps `hookGetter: !spec.hooks`.

## Option path to `runZone`

`STATIC` `real_v24.mjs:115-132`. `runZone` is called with `checkout`, `outDir`, `outPath`, `tag`, `candidate`, `help`, `rowLabel`, `fatalShots`, `overlayCsv`, `explanation`, `change`, `nvramSeed`, `clock`, `saveWitness`, and `drive`. There is no `linkRow`, `linkLabel`, `linkHelp`, `linkMap`, `linkText` or `linkEditor`.

`STATIC` `session_v6.mjs:1-4`, `352-465`. The row is built only when `opts.linkRow` is true. `linkEditor` defaults to `0x20a`. `linkMap` defaults to stock (the mapped getter is replaced only when `linkMap != null`, lines 384-387). `linkLabel` is the placeholder string id `0x122b`, used only when `linkText` is absent (line 435). `linkHelp` is a 24-byte buffer, used only when `linkText` is absent (lines 454-455). `linkText.label` and `linkText.help` are what install the owner strings and what arm the title override (lines 356-363, 415-425, 445-453).

`INFERRED` The construction list in `PLAN.md` lines 37-38 omits `linkText` and `linkEditor`. Without `linkText`, R8's label, help and title are the placeholders, and the title hook does not run. The owner's sentences are in `ref/tasks/OWNER-2026-12-03/decision-owner.md` lines 6-7: label "AF-ON Position Link", help "Use the AF target position for AF-ON. AF-ON keeps its own target mode." They have to be passed as `opts.linkText`, not as `linkLabel`.

`INFERRED` `linkRow` and `linkMap` differ per session (R13 stock versus candidate, R14's two mapped keys). They have to be read from the session inside `runSession`, not once for the process. `createRealAdapter` already calls `runZone` once per session (`real_v24.mjs:109-133`), so the call site can branch on `spec`.

## Where `ctx.bindAfon` is called

`STATIC` `session_v6.mjs:352`, `372`, `650-653`. `runZone` puts `bindAfon` on the context before `drive(ctx)` (line 664). The row getter throws `link row without the combined hook API` if `bindAfon` has not been called (line 372).

`STATIC` `session_v5.mjs:563-568`. The sealed context has no `bindAfon`. Calling it on a v5 context throws.

`STATIC` `real_v24.mjs:283-285`, `476`. `installCombined` runs at the start of `driveSession`, which is the `drive` callback, so it runs after `runZone` has built the context. Non-display sessions install before `body` (`real_v24.mjs:285`). Display sessions install on the `install` operation, which is inside `body` (lines 327-331). The executor's first operations are inside `body` (`exec_v22.mjs:190-206`).

`INFERRED` The call belongs immediately after `hooks = installCombined(...)` returns, and before `await body(...)`. For a display session the same call belongs inside `install`, because that is when the hook object exists. The row getter does not run during bring-up if the row session's first operations are the sealed `setup` names. It does run on the first menu operation that paints page 27. That operation is inside `body`, so "after install, before body" covers the non-display row sessions. A display session does not need the row. Passing `linkRow: true` on a display session would paint the row before `install`, and `bindAfon` would still be null. `INFERRED` `linkRow` stays false on display sessions.

The value to pass is the object `installCombined` returns (`afon_hooks_v15.mjs:925-955`): it has `getLink` and `setLink`. `bindAfon` stores that object (`session_v6.mjs:653`).

## Which freeze inputs change

`STATIC` `make_freeze_v28.mjs:39`. Every new file under `work/harness` is frozen by directory enumeration. That is the right place for `afon_hooks_v15.mjs`, `session_v6.mjs`, `codec_v4.mjs`, `plan_v16.mjs`, `real_v25.mjs`, the v29 launcher, exit check and tests. Importing them from `ref/tasks/T30-v29-harness/v29/` would freeze the development copies as capture reads, and a later edit there would change the seal without a harness change.

`STATIC` `make_freeze_v28.mjs:40-61`. `REAL_ONLY` does not list the owner text or a v3 fixture. If `linkText` is a string literal in the frozen runner, the runner's hash covers it and no new `REAL_ONLY` line is required. If the runner reads `decision-owner.md`, that file must be added, with a reason, or the read fails the exit check (`exitcheck_v28.mjs:84-87`). R10's v3 document, if it is a file, is the same kind of addition.

`STATIC` `make_freeze_v28.mjs:29`, `116-123`. The capture still runs seven plans through the launcher. A new plan name has to be added next to `persist`, or its reads are not in the union. The task field is `'T15'`. `INFERRED` A v29 freeze should name its own task and its own launcher, and should keep the run-4 `REAL_ONLY` files. Those files are what `compareRun4` reads (`exec_v22.mjs:60-90`). Dropping them makes a real identity run fail `run4Rows > 0` (`exitcheck_v28.mjs:160`).

`INFERRED` The owner's two sentences should be literals in the frozen module that passes `linkText`, so a wording change changes the freeze hash. The plan says the freeze covers that text. A comment that names `decision-owner.md` is not a read.

## Conflicts with sealed assumptions

`STATIC` Codec and the store relation. `relations_t15_v10.mjs:202-206` requires codec v3 bytes. `codec_v4.mjs:2-4` and `afon_hooks_v15.mjs:399` write version 4. `profileOf` has no `link` (`afon_hooks_v15.mjs:106-119`) even though `encode` requires a boolean (`codec_v4.mjs:179`). The sealed persistence sessions store. They cannot pass unchanged on this hook with these relations. `INFERRED` The identity plan writes the seal only if those relations pass (`exec_v22.mjs:271`, `366`). A new seal does not help while the relation still calls v3 `encode`.

`STATIC` The reread. `reloadIfChanged` (`afon_hooks_v15.mjs:403-408`) is the sealed reread: when armed and the record bytes differ, it loads again. The throw "stored record changed in a settle that owes the writer" is still there (`afon_hooks_v15.mjs:720-721`). v15 adds two drops in front of the move: a reload clears the queue (lines 714-715), and a hold epoch clears the previous hold (lines 703, 716-717). `INFERRED` Those drops do not change the reread's result when the queue is empty. They do change a settle that both owes the writer and has a queued move: the move is skipped when `reloaded && owed` (line 718), and the throw still fires if `reloaded` is true (line 721). An unlinked move sets `storeOwed` (`afon_hooks_v15.mjs:919`) after the settle has already performed its store (lines 711). The store of the move waits for the next settle. That matches the sealed "store on the settle after the exit" order only if a later operation settles.

`STATIC` `hookGetter`. v15 does not take `hookGetter`. The flag is on `installRefresh` (`refresh_v5.mjs:60`). The conflict appears only if both the refresh observer and the combined getter hook are installed. The sealed split avoids that (`real_v24.mjs:269-283`). Keeping the split avoids the conflict.

`STATIC` `persistState` (`afon_hooks_v15.mjs:959`) is the same five fields as v14 (`afon_hooks_v14.mjs:802`). The link, the epoch and the quick-move log are not part of it. Relations that only read `persist` cannot see them.

`STATIC` Absolute imports and `globalThis`. v15 still has the absolute URLs (`afon_hooks_v15.mjs:40-42`). `session_v6.mjs` does not use `globalThis`; the API is `ctx.bindAfon` (line 653). That part of `T35` A3 is done in v6 and not done in v15's imports.

`STATIC` `exec_v22.mjs:224`. The subject literal `0` is not in the hook. It is in the executor, and it runs for every operation. R12 contradicts it. An exemption has to be per session and per operation, or the accepted sessions lose the literal. `INFERRED` A session flag that the executor reads is a new session key, so `plan_v16` must allow it and the old sessions must leave it unset so their relations stay the string `literal:0 (0x1e71[0])`. Changing that source string changes `compareRun4`'s relation list (`exec_v22.mjs:73-74`).

`STATIC` `plan_v15.mjs:548`. There is no action the plan can add without editing `ACTIONS`, the gate `dispatch` (`gate_v16.mjs:99-120`) and the real `deliver` object together. The validator and the gate are a pair (`decision-code-v23.md`: one `seekTitle` rule for both). A new action that only the plan allows, or only the gate delivers, is the defect that review closed for `seekTitle`.

`INFERRED` Quick-move hooks are installed in every candidate session, not only in `qm-*`. The claim predicate is owner 2, mode not 1, and an arrow code (`afon_hooks_v15.mjs:834-840`). Editor `up` steps in the accepted table run with the editor flag on (`table_v2.mjs:38-39`), and the AF-ON edges found there are not paired with an arrow (`table_v2.mjs:47-48`). If any accepted operation does meet the predicate, its identity row changes and `compareRun4` fails (`exec_v22.mjs:70-74`). The plan should say that the nine run-4 sessions (`k1e`, `k2`, `candidate`, `zk1e`, `zcand`, and the four `disp-*` sessions named by the refresh list in `make_freeze_v28.mjs:58-59`) stay byte-identical, and that this is checked before the new sessions are trusted.
