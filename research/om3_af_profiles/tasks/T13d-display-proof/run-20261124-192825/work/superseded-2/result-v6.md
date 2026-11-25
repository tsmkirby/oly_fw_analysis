# T13d result (Opus): display stage of the harness, implementation for code review

1. **Task and basis:**
   - **Task:** T13d-display-proof. It follows T13 (CLOSED-PARTIAL; the display session trapped at the HLE.call sentinel), T13b (core proof ACCEPTED) and T13c (passive-sample audit ACCEPTED WITH CORRECTIONS, `tasks/T13c-display-sample-audit/decision.md`).
   - **Basis:** the T13 v4 harness. Sol rejected v4 for two reasons, its `frame('now')` sample and its getter suppression; both are replaced here. Everything else in T13 v4 is kept: the display preparation order (Sol: DONE), the T9d waits, the explicit install operation, and the refused synthetic return hooks.
   - **Scope:** EMULATOR-ONLY.

2. **Changes (new files only):** `exitcheck_v6.mjs`, `launch_v6.mjs`, `make_freeze_v6.mjs`, `real_v4.mjs`, `run_v6.mjs`, `test_v6.mjs`. All other files are byte-identical to the T13 workspace (checked by this result's generator).
   1. **Passive display sample** (`real_v4.mjs`, `passiveSample`), as the T13c audit specifies:
      - **Compose on the device.** On `ctx.l.sim.m.devices.vsc`, call `tables()`, then `compose(v, c)` (board kind 1) or `compose2(v, c)` (kinds 2 and 3), with `c` the shown device's channel from `display.mjs` `DEVICE`.
      - **Read back** with the debugger reads `ctx.l.vsc.header()`, `errors()` and `output()`.
      - **Never execute.** It calls no `PlaySession.frame`, `DisplayLab.compose`, doorbell, `kernel.deliver`, `idle_slice`, `l.call` or `ctx.screen()`.
      - **Restore totals.** The error and note totals are restored after the sample (T13c finding 19), so a later `frame('boundary')` reports only its own errors. `v.noted` suppression persists, as the audit records.
      - **Validity (T13c carried condition).** A sample is valid only if compose returned 0 and recorded no new error other than `PAL_UNWRITTEN`. An invalid gate frame throws. An invalid in-window sample is recorded and fails the recorder check.
      - **Where it is used.** For in-window refresh samples, and for the gate frames of the plant, hold, seed, install and edge operations. The edge settle loop keeps T9d-style `frame('boundary')` shots outside any observer.
   2. **Getter separation at instrumentation entry** (T13c finding 27):
      - **Hook.** Before the accepted hook is installed, `ctx.l.hook` is wrapped. When the GETTER handler is entered with `MDR = 0xa2100007` (the HLE.call sentinel, a direct harness `l.call`), it runs with the hook options' `onGetter` switched off. The harness read still gets its answer through the hook's own `h.finish`/`passthrough`, but nothing is recorded and no return hook is installed. `afon_hooks_v7` reads `opts.onGetter` at each call, including inside its wrapped `finish`.
      - **Recorder.** The recorder's getter observer (stock K1) skips sentinel entries.
      - **Firmware entries.** All other entries, including those during advancing screen reads, are recorded. `assertRead` only sets the outside-window category, with no global suppression. Both kinds of entry are counted (`harnessGetters`).
      - **Scope of the sentinel.** It identifies direct getter calls only, not all harness-caused execution (T13c finding 28). For example, getters nested in the hook's writer `l.call` carry the writer's return address and stay recorded.
   3. **T8d and zone sessions:** constructed exactly as before (no wrappers, no deferred install). They passed on the emulator in T13 and in T13b.
   4. **Plans:** `plan_v2` unchanged: an identity of all nine sessions (the core sessions again as a regression, plus the four display sessions), `proof` for the core, and four display plans. Six processes, as originally designed.

3. **Results (`OBSERVED`, pure Node):**
   - **Tests:** `node26 work/harness/test_v6.mjs d-final`: 50/50 PASS, and the tested-source fingerprints equal the submitted files. The new T13d tests drive `real_v4.driveSession` with a session whose executing APIs throw: `s.frame`, `s.idle_slice`, `l.call`, `lab.compose`, `sim.cpu_store`, `ctx.screen`. They cover:
     - device-only composition on the right channel, with totals restored;
     - an in-window sample stamped at the window time;
     - an invalid status or error stopping a gate frame and failing the recorder, while `PAL_UNWRITTEN` alone stays valid;
     - sentinel getter entries answered but neither recorded nor return-hooked, and firmware entries recorded, including during an assertion read;
     - a stray sentinel return hook refused;
     - a source check that the sampler body contains no executing call.
   - **Freeze:** `make_freeze_v6` gave `fa0365f2a15bca7e3ded6bb7402a4a2d7be30fb01e6179a6a1465eb52a973102` (472 files).
   - **Fake runs through `launch_v6`:** all six plans pass with `ok:true` and `valid:false`:
     - identity 436 operations / 1862 relations, with four refresh records;
     - proof 324 reproduced;
     - displays 30 / 30 / 29 / 23.
   - **Refusal:** the real proof given the fake identity is refused.

4. **Limits (`INFERRED`):**
   - **No emulator run yet.** The display behaviour is unproven until the emulator runs it.
   - **Sampler semantics.** They rest on the T13c static audit. The tests use stand-ins for the device and the hook, so they show the harness's own logic, not OM-Emu's compose output.
   - **Note suppression.** `v.noted` suppression could hide a later note from a wrapper composite (notes do not fail the wrapper).
   - **Carried over:** the stricter deadline sampling, and the press reference (T14 conclusion (c)).

5. **Next:** Sol code review. If it is accepted, a Grok run-only brief with six processes (identity, proof, display-a, display-b, display-k2, display-k1) using `launch_v6.mjs` and `--freeze-sha fa0365f2a15bca7e3ded6bb7402a4a2d7be30fb01e6179a6a1465eb52a973102`, stopping at the first failure.
