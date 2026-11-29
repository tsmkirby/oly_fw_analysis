# T15 code decision (Opus): v25

**ACCEPT-CODE-WITH-CHANGES** (`run-20261129-064941-review`, gpt-6.2-sol, model verified, round 17).

**What Sol confirmed.**
- **The hook.** `afon_hooks_v14` passes `0x5a11` through at the getter's two routes (including the AF-ON writer
  route) and the MODE-1 setter route. `LAYOUT`, `FACTORY`, `initMirror`, `mirrorOf`, `profileOf` and the other
  keys' routing are unchanged. The untrialled setter part is sound by inspection. In the accepted `zcand`, all 76
  MODE-1 snapshots have identical live and mirror `0x5a11` bytes. The run-4 comparison stays the guard.
- **The plan.** It changes `p-b-save` only, by exactly the six ops, in the stated positions, with availability from
  the accepted `zk1e` rows. The K2 comparison and the B reopen checks are unchanged.
- **The rest.** The fake adapter, the cascade, the tests (124/124; the routing test on both real hook modules), the
  fake launches, the refused real launch, every hash, and the run-8 brief (exactly seven `launch_v25` commands,
  `t15r8-*`, this freeze).
- **The expectation stays `encode(fixture B)`.**

**Sol's required correction 1, and how it is resolved.**
- **The discrepancy.** T15n's decision (items 2–3) said v25 would capture `0x5871` (`state_v2`) and take the step from
  `zk1e:custom-s1-down` (`valueFrom`). v25 uses literals instead (`STEP_STOCK_CUSTOM` = 1, `STEP_BEFORE` = 3), and no
  decision approved that substitution.
- **Sol's options.** Implement the capture, or record an explicit coordinator amendment approving the traced literals.
- **Resolved by amendment.** The literals are approved, and T15n's decision items 2–3 are amended to read: "the step is
  set to the values T15n observed (1,1 for the custom selection, 3,3 before it)". The reasons:
  1. **The values are observed.** They are what T15n recorded the stock selection writing (`[1]` = 1 then `[0]` = 1 on
     `seek-3-dial`, firmware passthrough at `0x604193c7`) and holding before it (3,3 from the first post-idle sample,
     in both sessions). Sol confirms that they agree with the traces.
  2. **A capture would change every recorded row.** `compareRun4` compares the before and after states of nine
     accepted sessions, including `zk1e` and `zcand`, field for field against the T13d run-4 identity. So a new
     captured field, or a side channel threaded through the gate and the log, is a larger change to an accepted
     regression path than the change it would anchor.
  3. **The outcome stays independently anchored.** `storedFixture` B (`encode(fixture B)`, from the run-4 identity),
     the availability `slot` readbacks, the K2 store comparison and the B reopen all judge the result. A wrong step
     value shows up as a stored record that is not fixture B.
- **No code changes, so the freeze `de178aa2c87df92d47644d3dbc0c3310b2ea71dff2dace7b63d3b94d24fb95b3` and the validation records stand.**

**Sol's notes for run 8.** These are alternative explanations, not corrections.
- **When the step is written.** v25 writes the step before `pbs-exit-enter`, where T15n trials G and G0 wrote it after
  `seedWork`. T15n's watch saw no `0x5871` setter through the entry, and T15m saw the step read on Up, so
  `INFERRED` (Opus): the write survives the entry and is read when it matters.
- **What the run-4 comparison covers.** It compares recorded observations, not every intervening firmware call.
- **Still unknown.** The writer of the initial 3,3.

**Optional improvements (not adopted).**
- **A writer-context hook test with different live and mirror availability.** Not adopted. The writer route is the
  same one-line `mirrorSlot` change, and the source-equality test covers it.
- **Step readbacks at setup and after the restore.** Not adopted: they need the capture the amendment avoids. If run 8
  fails at `pbs-presave`, the step is the first thing to trace.

**Run 8 is approved.** It is the seven `launch_v25` processes in `brief.md` (run-only stage, run 8), with tags
`t15r8-*` and freeze `de178aa2c87df92d47644d3dbc0c3310b2ea71dff2dace7b63d3b94d24fb95b3`.
