# T13e review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS

   The audit supports the outstanding timing concern, but does not establish conclusion (b). It identifies possible advancement beyond the captured boundary without proving arbitrarily late successful returns or excluding every conservative bound. **T13d required correction 1 remains open.**

2. **Baseline checked:** Read `TASK.md`, `review-brief.md`, `brief.md`, both templates, `work/result.md`, `work/out/time-chain.md`, and `work/evidence-manifest.json` completely.

   Read both specified T13d reviews and `decision-run1.md`; consulted T13c’s decision, call-chains v2 §§1 and 4–8, and final review §4 and required corrections.

   Independently inspected the cited clock, scheduling, routing, frame, composition, scene, camera-application, audio, DML, bus, debugger and model implementations. Followed additional branches into `take.mjs` and `lens.mjs`. Inspected the hashing script without executing it.

3. **Hash verification:** Using zero-based manifest indices:

   - `inputs[0]` through `inputs[8]`: each **MATCH**.
   - `sources[0]` through `sources[24]`: each **MATCH**.
   - `outputs[0]` through `outputs[2]`: each **MATCH**, including declared lengths **16360**, **18833**, and **1498** bytes.
   - `brief_sha256`: **MATCH**.

   All **37 manifest file entries** match.

4. **Claim-by-claim:**

   **Items 1–5:**

   - **1 — CONFIRMED:** task identifier, brief version and requested evidence classes agree.
   - **2 — CONFIRMED / SUPPORTED-NOT-INDEPENDENT:** model-family citations match. Historical reading and process assertions were not independently observed.
   - **3 — SUPPORTED-NOT-INDEPENDENT:** artifacts support the described static workflow; complete command history is not independently established.
   - **4 — OVERSTATED completeness:** the source inventory exists, but the claimed complete timing chain omits branches discussed below.
   - **5 — CONFIRMED:** the declared outputs exist and match their hashes.

   **Item 6 findings:**

   - **6.1 — CONFIRMED for the ordinary clock primitive:** `timer.mjs:14–30` and `vsc.mjs:502–509` implement an earliest-event-or-limit advance. The command does not round upward to a later event.

   - **6.2 — CONFIRMED stop rule; OVERSTATED return description:** `kernel.mjs:345–352` accepts and logs a time already beyond the target. Signaling the semaphore then resumes native execution through `nk.svc` before the function returns (`:349,359–364`). The idle observation is therefore not itself the complete return-time analysis.

   - **6.3 — OVERSTATED:** a boundary sets `INTST1` bit 0, but IRQ assertion depends on `INTEN1` and the IRQ mask (`vsc.mjs:199–205,240`). `_idle` prioritizes an interrupt **when presented** (`kernel.mjs:265–277`). The unconditional assertion that reaching the captured boundary presents the channel IRQ needs those conditions and continued channel operation.

   - **6.4 — CONFIRMED conditionally:** a primary vsync wait with the requested host flag clear calls `run_to_frame` without clipping its target to the outer elapse target (`display.mjs:605–617`). This establishes a possible extra jump. It does not establish that the relevant firmware completes arbitrarily many such waits before a successful return. Alias routing also needs qualification: `_wait` tests `VSYNC_FLAG_IDS`, whereas the outer router includes aliases (`menu.mjs:312,330`; `display.mjs:606–608`).

   - **6.5 — OVERSTATED:** `settling` disables `lab_task_call()`, but does not disable `in_display_run()` (`menu.mjs:304,310,383`). The claimed absence of the sleep stand-in requires both predicates to remain false throughout nested execution; setting `settling` alone does not prove that.

   - **6.6 — CONFIRMED entry paths; OVERSTATED maxima and completeness:** the guest-call and stand-in-arming citations match. The identified host-only operations and ordinary compose doorbell add no clock advance themselves. However, arming a hook does not prove that a particular callee reaches it, and does not establish an unbounded maximum.

     The tick inventory omits, among others:

     - `pump → take.deliver → pending.run`, including the strobe wait’s nested elapse (`camapp.mjs:1439–1442`; `take.mjs:326–330,516,522–526`).
     - Remaining pump branches, output-device calls and media processing (`camapp.mjs:1470–1500,1520–1541`).
     - `mdet.tick → offer → lab.call/settle` (`mdet.mjs:469–470,485–504`).
     - Subject aspect, transform and post calls (`subject.mjs:118–144,160–184`).

   - **6.7 — CONFIRMED for the quoted synchronous gap:** the harness read and `to_boundary` read have no intervening guest execution in the supplied loop. The kind-1 formula and skipped-slice condition match. This does not freeze channel state during the subsequent slice.

   - **6.8 — UNSUPPORTED:** “no function” and “arbitrary late successful return” are stronger than the evidence.

     An unmasked CPU register remains finite: register decoding uses `Uint32Array` (`sim.mjs:28–30,225–228`). One ordinary `_sleep` therefore requests at most `(2^32 − 1) × 1,000,000` ns (`display.mjs:619–623`).

     Successful calls also remain subject to hook limits: `_loop1` increments its counter for hooks and throws at the limit (`hle.mjs:230–275`). Saying that the limit aborts excessive execution does not establish that it cannot constrain successful returns. Nested calls and their separate budgets require analysis before drawing either conclusion.

     These observations do **not** supply a complete usable bound. They show why absence of every bound has not been proved.

   - **6.9 — CONFIRMED with qualification:** the prior decisions retain advancing paths and reject frame-grid alignment as an invariant. T13c’s broader “executes” classification does not mean that the compose doorbell itself advances lab time.

   **Items 7–12 and Questions:**

   - **7 — OVERSTATED:** most citations match the described operations, but they do not support the universal no-bound conclusion or complete chain.
   - **8 — CONFIRMED as a static boundary:** no execution result is established.
   - **9 — OVERSTATED:** the timing gap is investigated, not closed.
   - **10 — CONFIRMED uncertainties:** the acknowledged unknown guest control flow directly limits conclusion (b).
   - **11 — UNSUPPORTED conclusion:** referring the unresolved strict-deadline issue to the owner is reasonable; asserting that every larger ε is excluded is premature.
   - **12 — OVERSTATED:** incomplete chains and unsupported maxima are additional departures.
   - **Questions 1–3 — PARTLY CONFIRMED**, subject to the conditions and omissions above.
   - **Questions 4–5 — UNSUPPORTED as conclusion (b):** the supported classification is **(c), unresolved by this static audit**, pending the missing reachability and aggregate-bound analysis.

5. **Contradictions with established findings**:

   None with the substantive accepted findings in **T13c decision, accepted finding 4**, or **T13d reviews §4–§5**.

   The completeness claim is inconsistent with leaving substantially the same branches unresolved as **T13c final review §8, required correction 1** and **T13c decision, “Execution chains not completed.”**

6. **Alternative explanations** not excluded by the evidence.

   The relevant firmware may execute only a bounded number of additional waits, avoid the armed sleep hooks, or throw before completing the proposed late path. Finite register ranges and execution budgets may permit a conservative bound even though `next_boundary()` alone is not that bound.

   Additional whole-frame advancement remains compatible with the retained frame-grid observations.

7. **Scope and safety:** This review made no writes and used PowerShell reads, searches, parsing and hashing only. It ran no OM-Emu, Node, Ghidra, Java or tests.

   The submitted hashing script only reads files and prints hashes. No image construction or hardware recommendation was identified. Historical no-write/no-execution assertions remain supported rather than independently established.

   Result §11 proposes changes to shot behavior and `elapse_until`; these exceed the brief’s requested bound/check analysis. No implementation was supplied.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections:

   1. **Correct the conclusion and maxima.** Use conclusion (c) unless an aggregate bound or arbitrarily late successful execution is proved. Separate possible advancement, an unknown maximum, and mathematical unboundedness. Account for finite register values, hook budgets and nested budgets.
   2. **Complete the timing chain or establish branch inapplicability.** Include the omitted tick/pump, TAKE, MDET and subject paths. Place nested shoe waits under their actual caller; justify lens-run reachability. State model and session conditions explicitly.
   3. **Repair conditional claims and evidence labels.** Qualify IRQ presentation, primary versus alias vsync behavior, and sleep-hook gating. Label callee reachability and timing consequences as inferences where only hook arming was inspected. Remove unsupported universal ε claims and out-of-scope remedies; refresh affected output hashes.

   Optional improvements: explicitly list assumptions about installed observers and research callbacks. If a conditional bound is derived, provide each pre-shot readable check and its source citation.

   **T13d required correction 1 is not closed:** neither an applicable return-time bound nor an invariant preventing late samples has been established.