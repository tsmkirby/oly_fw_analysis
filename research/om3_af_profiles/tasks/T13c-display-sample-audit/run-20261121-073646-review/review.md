# T13c review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS

   Conclusion (a) is supported: direct device composition can sample the currently latched state without executing the emulator. The residual-mutation inventory and call chains need corrections before this audit is treated as complete.

2. **Baseline checked:** Read `TASK.md`, `review-brief.md`, `brief.md`, `templates/review.md`, `work/result.md`, `work/out/call-chains.md`, and `work/evidence-manifest.json` completely.

   Read both contextual T13 reviews, `run-20261120-231437-review/review.md` and `run-20261120-232617-review/review.md`, completely. Independently inspected the cited emulator and harness implementations, including compositor helpers, observer dispatch, interrupt handling, image checking, getter instrumentation, and identity reads. Also inspected `dev/vscregs.mjs` and `lab/camapp.mjs` for omitted dependencies.

3. **Hash verification:** Using zero-based manifest indices:

   - `inputs[0]` and `inputs[1]`: each **MATCH**.
   - `sources[0]` through `sources[31]`: each **MATCH**.
   - `outputs[0]`: **MATCH**, including its declared **14291 bytes**.
   - `outputs[1]`: **MATCH**, including its declared **14450 bytes**.
   - `brief_sha256`: **MATCH**.

   All **36 manifest file entries** match their SHA-256 hashes. No mismatch was found.

4. **Claim-by-claim:**

   - **Item 1 — CONFIRMED:** task identifier, brief version, and governing rules agree.
   - **Item 2 — CONFIRMED / SUPPORTED-NOT-INDEPENDENT:** the clone log names the stated commit; current source hashes match. Historical process restrictions and claims about which files were opened were not independently observed.
   - **Item 3 — SUPPORTED-NOT-INDEPENDENT:** the reported static workflow is consistent with the artifacts; the manifest is not an independent execution log.
   - **Item 4 — CONFIRMED:** listed files exist and support the principal analysis.
   - **Item 5 — CONFIRMED / SUPPORTED-NOT-INDEPENDENT:** the three listed artifacts exist. Their historical creation was not independently observed.

   **Item 6 findings:**

   - **6.1 — CONFIRMED:** `play.mjs:1748–1760` implements the stated policy split.
   - **6.2 — CONFIRMED, incomplete chain:** boundary advancement enters HLE and advances the clock. The chain omits additional execution and event paths described below.
   - **6.3 — CONFIRMED:** both composition flags reach `cpu_store`; only the true branch explicitly runs to a frame and delivers handlers (`display.mjs:1347–1358`).
   - **6.4 — CONFIRMED:** register save/setup/restore and opcode decoding agree (`sim.mjs:277–285`; `cpu.mjs:192,224,525`).
   - **6.5 — CONFIRMED with qualification:** single-step bypasses breakpoint stops and pending-interrupt acceptance. Execution can be skipped by pending-debug or instruction-limit conditions (`machine.mjs:365–368`). Execution probes can still fire (`interp.mjs:83`).
   - **6.6 — CONFIRMED:** the doorbell performs synchronization, composition, and publication without advancing time for `CMD_COMPOSE` (`vsc.mjs:483–519`).
   - **6.7 — CONFIRMED for non-execution; OVERSTATED as a complete mutation inventory:** compositor helpers additionally mutate lifetime note-deduplication state through `zeroReg → note` (`vsccompose.mjs:141–143`; `vsc.mjs:176–180`).
   - **6.8 — CONFIRMED:** changed scene inputs can invoke native memory-management and bus-window calls. The `through_off` branch is another load path (`play.mjs:2495–2503`).
   - **6.9 — CONFIRMED:** automatic A15 handling reads the latched state and writes the debug assumption byte.
   - **6.10 — CONFIRMED:** `MenuWalk.read()` reaches the boundary-frame callback; text extraction itself reads host records.
   - **6.11 — CONFIRMED with a minor qualification:** `ctx.screen()` advances through `walk.read()`. `walk.list()` also updates host cursor-learning state (`menuwalk.mjs:120`). `lab.state()` reads the GUI pointer before reading its two state bytes (`menu.mjs:1003–1005`).
   - **6.12 — CONFIRMED:** the named device object and compositor dispatch match the source.
   - **6.13 — OVERSTATED:** no CPU step, clock advance, interrupt publication, or firmware-register write occurs, but the residual inventory omits `CH.COMPOSE`, `v.noted`, and host caches.
   - **6.14 — CONFIRMED for pixel/header independence under unchanged inputs; OVERSTATED for diagnostics:** effects extend beyond uncleared rings. Lifetime note suppression survives `CMD_CLEAR`, and accumulated diagnostics can cause later wrapper calls to throw.
   - **6.15 — OVERSTATED:** output determinism is supported with all consumed inputs fixed. The operation is not fully idempotent: counters and rings change, and the first applicable `note()` changes `v.noted`. Fixed lab time alone is insufficient.
   - **6.16 — CONFIRMED:** direct `l.call` getter entries receive the seven-byte trampoline return address `0xa2100007`.
   - **6.17 — CONFIRMED for the listed active adapter calls; OVERSTATED if exhaustive:** `session_v2.mjs:355–379` additionally exposes `readKey()`/`cells()` getter calls. Their reachability should be distinguished from active `real_v2` capture paths.
   - **6.18 — CONFIRMED:** the recorder observes getter entries rather than initiating them, and the adapter selects recorder-only versus combined-hook instrumentation as stated.
   - **6.19 — CONFIRMED:** substituted and passthrough branches differ as described. The report should explicitly map each harness getter to its applicable branch.
   - **6.20 — CONFIRMED for passthrough return records:** HLE checks the completion PC before dispatching a hook there (`hle.mjs:245–270`). An unresolved sentinel return hook can therefore remain installed.
   - **6.21 — CONFIRMED as a scoped inference:** entry `MDR` distinguishes direct trampoline calls from firmware call sites in these paths. It does not identify all firmware execution initiated indirectly by the harness, including writer-internal getters.
   - **6.22 — CONFIRMED mechanism; OVERSTATED condition:** nested native execution can disturb the observer’s stopped context. However, `check_img_unchanged()` executes firmware only on its bus-backed image branch, not whenever `img` is non-null (`display.mjs:1045–1049`).
   - **6.23 — CONFIRMED as static inference:** direct composition leaves the stopped PC intact, so ordinary observer passthrough can step the intended instruction.
   - **6.24 — CONFIRMED except for the same image-check overstatement:** both wrapper paths execute through doorbell stores; additional native image checking requires `img.bus`.

   **Remaining result items:**

   - **Item 7 — OVERSTATED:** most citations support their claims, but the promised complete leaf-level chains are incomplete. The reversed `display.mjs:428–398` citation is invalid.
   - **Item 8 — CONFIRMED as a static boundary:** no execution result is claimed or independently produced.
   - **Item 9 — CONFIRMED with qualification:** the prior reviews establish the unsafe advancing-frame problem. “Harmless” residual behavior needs the diagnostic qualifications above.
   - **Item 10 — CONFIRMED but incomplete:** it omits persistent note-deduplication effects and conditional diagnostic failures.
   - **Item 11 — SUPPORTED as a direction; incomplete operational rule:** direct composition is suitable for non-executing sampling. Merely filtering recorded getter counts does not prevent synthetic return hooks.
   - **Item 12 — OVERSTATED:** incomplete chains and missing mutation assessment are additional departures from the requested audit.
   - **Conclusion (a) — CONFIRMED with corrections:** the passive path exists. “Harmless” must be limited to firmware state and subsequent drawing inputs; diagnostic behavior can change.

5. **Contradictions with established findings**:

   No substantive contradiction with either contextual T13 review’s §§4–6. This audit correctly confirms that `frame('now')` advances execution and that broad suppression around advancing identity reads can hide firmware getters.

   The earlier trap’s complete historical causal chain remains unproved, consistent with both reviews’ §6.

6. **Alternative explanations** not excluded by the evidence.

   Direct composition samples existing latched state and current plane memory. It does not establish equality with a boundary-frame call that first advances time, updates a scene, or changes assumptions; the result appropriately acknowledges this distinction.

   A later sampling failure could arise from accumulated diagnostic overflow or model refusal rather than CPU execution. Early compositor refusal also leaves previous output pixels intact because output filling occurs after validation (`vsccompose.mjs:342–444`; `vsccompose2.mjs:118–144`). A failed composite must not be treated as a valid new frame.

7. **Scope and safety:** This review made no writes and used PowerShell reads, searches, parsing, and hashing only. It ran no OM-Emu, Node, Ghidra, Java, or test suite.

   The submitted artifacts contain no image construction, hardware recommendation, or proposed source modification. Their historical no-write/no-execution assertions are supported by the report, not independently established by the manifest.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections:

   1. **Complete the residual-mutation assessment.** Include `CH.COMPOSE`, lifetime `v.noted`, and host table/blend caches. Trace `zeroReg → note → noted.add → noteRecord`. `CMD_CLEAR` clears totals only (`vsc.mjs:501`), so note suppression can persist afterward. Explain that accumulated errors/notes can change later wrapper success or failure (`display.mjs:768–773,1359`). Narrow “harmless” accordingly.
   2. **Complete the call chains and repair citations.** Include compositor helper leaves and table loading; `elapse_until`’s semaphore creation and `in_interrupt → isr_call`; the session’s `kernel.deliver` wrapper (`menu.mjs:417–418`); and `idle_slice → camapp.tick`, which can call firmware and settle (`play.mjs:1731`; `camapp.mjs:1990–2012`). Cover clock-fired histogram/source callbacks and other applicable event sources. Correct `428–398`, the output-read ordering, and extend citations beyond the compositor entry bodies to their helpers.
   3. **Correct image-check conditions.** Replace “whenever `img` is set” with “when `img` is bus-backed.” The non-bus branch uses debugger reads and hashing.
   4. **Make getter separation explicit at instrumentation entry.** Classify direct getter entries by `MDR === 0xa2100007` before recording them or installing return hooks; preserve non-sentinel firmware entries during advancing reads. Map `refresh`, subject capture, link read-back, and mode-entry calls separately, including completed `h.finish` versus passthrough records. State that filtering only `onGetter` output leaves return-hook installation active. Account for session `readKey`/`cells` paths or explicitly establish that they are unused in the reviewed adapter flow.
   5. **Correct labels and regenerate evidence.** Label derived safety/equality conclusions `INFERRED`, state the required unchanged-input and successful-composite conditions, and refresh output hashes after correcting the report and chains.

   Optional improvements: separate firmware-state preservation, pixel determinism, and diagnostic idempotence explicitly; retain the warning that sentinel classification identifies direct getter calls rather than all harness-caused execution.