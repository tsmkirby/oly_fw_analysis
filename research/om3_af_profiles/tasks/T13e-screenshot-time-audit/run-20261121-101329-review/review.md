# T13e review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS

   Conclusion **(c)** stands: this audit derives neither an applicable aggregate return-time bound nor arbitrarily late successful returns. The revision substantially improves the analysis, but timing-chain omissions and two incorrect conditional descriptions remain. **T13d required correction 1 remains open.**

2. **Baseline checked:** Read `TASK.md`, `review-brief.md`, `brief.md` including §4, both templates, `audit/previous-review.md`, both result versions, both time-chain versions, the manifest, and the hashing script completely.

   Read both specified T13d reviews and `decision-run1.md`; consulted T13c’s decision, final review, and call-chains v2 §§1 and 4–8.

   Independently inspected the cited frame, clock, scheduler, routing, camera-application, model, composition, bus, interrupt, TAKE, shoe, lens, MDET, subject, media and audio paths. Followed additional timing branches into `storage.mjs` and `rec.mjs`.

3. **Hash verification:** Using zero-based manifest indices:

   - `inputs[0]` through `inputs[9]`: each **MATCH**.
   - `sources[0]` through `sources[28]`: each **MATCH**.
   - `outputs[0]` through `outputs[4]`: each **MATCH**, including declared lengths **16360**, **18833**, **1498**, **21232**, and **38343** bytes.
   - `brief_sha256`: **MATCH**.

   All **44 manifest file entries** match. The preserved v1 outputs match the hashes recorded in the previous review.

4. **Claim-by-claim:**

   Classifications below apply to `result-v2.md`. Preserved v1 retains the qualifications in `audit/previous-review.md` §4.

   **Items 1–5:**

   - **1 — CONFIRMED:** task, brief version, correction round and evidence classes agree.
   - **2 — CONFIRMED / SUPPORTED-NOT-INDEPENDENT:** E147’s model-family and branch-exclusion citations match. Historical reading and process assertions were not independently observed.
   - **3 — SUPPORTED-NOT-INDEPENDENT:** artifacts support the reported static workflow.
   - **4 — CONFIRMED inventory; OVERSTATED completeness:** further storage and recording timing branches remain unexamined.
   - **5 — CONFIRMED:** outputs exist, hashes match, and v1 fingerprints remain unchanged.

   **Item 6 findings:**

   - **6.1 — CONFIRMED:** the ordinary `run_to_event(limit)` primitive stops at the earliest event at or before its limit, or at the limit (`timer.mjs:14–30`; `vsc.mjs:502–509`). It does not round upward.
   - **6.2 — CONFIRMED:** the stopping idle observation precedes the actual HLE return. Semaphore signaling and the SVC epilogue remain part of the execution chain (`kernel.mjs:345–363`; `hle.mjs:245–249`).
   - **6.3 — CONFIRMED:** IRQ presentation is now correctly conditional on enable/mask and interrupt-controller state (`vsc.mjs:199–205`; `intc.mjs:83–89,110–132`).
   - **6.4 — CONFIRMED conditionally:** primary waits can advance to the then-current boundary; aliases do not receive that special case (`display.mjs:605–617`). E147 has no configured aliases. This does not prove that a particular successful firmware path performs additional waits.
   - **6.5 — CONFIRMED:** the two sleep predicates are distinct; `settling` disables only `lab_task_call()`. One ordinary stand-in sleep requests at most `(2^32−1) × 1,000,000` ns (`menu.mjs:304,310,383`; `sim.mjs:28–30,225–228`; `display.mjs:619–623`).
   - **6.6 — CONFIRMED:** local hook budgets and delivery-wave limits do not themselves establish an aggregate nesting bound (`hle.mjs:218–275`; `rtos.mjs:50–62`). Successful returns must be distinguished from paths that throw.
   - **6.7 — CONFIRMED for the named exclusions:** E147 excludes TAKE-probe/shoe, MDET, subject, audio and E143 output-device branches as described. Lens `run` belongs to bring-up. These exclusions do not exclude other calls to `MenuLab.elapse`.
   - **6.8 — CONFIRMED entry paths; OVERSTATED sleep exclusion during settle:** setting `settling` does not turn off `in_display_run()`. The chain’s unconditional “sleep stand-in is off” statement repeats the previous gating error.
   - **6.9 — CONFIRMED as an unresolved inference:** hook arming establishes possible timing effects, not actual callee reachability, an aggregate maximum, or mathematical unboundedness. The inventory supporting this inference remains incomplete.
   - **6.10 — CONFIRMED:** the quoted synchronous gap contains no intervening guest execution. A skipped `idle_slice` also skips its post-slice work.
   - **6.11 — CONFIRMED under the stated session and callback assumptions:** no-live-view scene processing returns early; the ordinary compose doorbell and named host-only operations add no lab time.
   - **6.12 — CONFIRMED:** the prior decisions reject actual-only frame-grid observations as an upper-bound invariant. Executing a doorbell is distinct from advancing lab time.

   **Items 7–12 and Questions:**

   - **7 — OVERSTATED completeness:** principal citations match, but storage/recording clock paths remain omitted.
   - **8 — CONFIRMED:** the outcome is a static boundary, with no aggregate bound established.
   - **9 — CONFIRMED direction; OVERSTATED completion:** conclusion and labels improve substantially; corrections 2 and 3 remain incomplete.
   - **10 — CONFIRMED uncertainties:** guest reachability, queues, options and delivery nesting remain unresolved.
   - **11 — CONFIRMED:** leaving T13d correction 1 open follows from the evidence. The audit establishes its own unresolved status, not impossibility of further static analysis.
   - **12 — OVERSTATED:** the remaining chain omissions and incorrect conditional statements are additional departures.
   - **Questions 1–2 — OVERSTATED completeness:** see the omitted explicit elapse paths below.
   - **Question 3 — WRONG in part:** “`tick` still runs” when `idle_slice` is skipped is false. `tick` is inside `idle_slice` (`play.mjs:1731`), called only by the future-boundary branch (`:1745`).
   - **Questions 4–5 — CONFIRMED as conclusion (c):** no usable aggregate `f` is supplied; absence of every finite bound is not proved.

   **Previous required corrections:**

   - **Correction 1 — DONE:** conclusion (c), finite register values, separate budgets, unknown maxima and unproved unboundedness are now distinguished.
   - **Correction 2 — NOT DONE:** the named omitted branches are substantially addressed, but additional explicit elapse paths remain, and the skipped-slice description is incorrect.
   - **Correction 3 — NOT DONE:** IRQ, aliases, inference labels, remedies and hashes are repaired; the unconditional sleep exclusion during post-call settle remains incorrect.

5. **Contradictions with established findings**:

   None with **T13c decision, accepted finding 4**, or **T13d reviews §§4–5**.

   The corrected conclusion agrees with **audit/previous-review.md §8, correction 1**. The unconditional settle/sleep statement still conflicts with that review’s §4 finding 6.5 and §8 correction 3.

6. **Alternative explanations** not excluded by the evidence.

   Relevant firmware may avoid armed hooks, execute finitely many additional waits, or throw before returning. Conservative bounds may exist despite this audit not deriving them.

   Storage or recording work may advance time through explicit host elapse loops, independently of a callee reaching an armed sleep or vsync hook. Additional whole-frame advancement also remains compatible with the retained grid observations.

7. **Scope and safety:** This review made no writes and used only PowerShell reads, searches, JSON parsing and hashing. It ran no OM-Emu, Node, Ghidra, Java, Python or tests.

   The hashing script reads files and prints hashes. No new image construction, hardware recommendation or proposed emulator modification appears in v2. Historical execution and write assertions remain supported rather than independently established.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections:

   1. **Complete or exclude the explicit storage/recording elapse paths.** `pump → play_finish → play_erase → storage.api_request` reaches `lab.elapse` (`camapp.mjs:1488,1617,1673`; `storage.mjs:384–396`). Media insertion reaches storage requests (`media.mjs:287`; `storage.mjs:404–416,337–348`). Due picture-completion posts can reach native recording (`camapp.mjs:1917`; `storage.mjs:509–515`; `rec.mjs:581–585,664–668`). These elapses ultimately call `elapse_until` through `menu.mjs:438–441`. Establish their session inapplicability or account for their conditions, timeout checks and separate budgets. Do not describe all remaining tick advancement as dependent solely on armed sleep/vsync callees.

   2. **Repair the conditional descriptions.** Remove “`tick` still runs” from result Question 3 when the slice is skipped. Qualify the chain’s §3 sleep exclusion with `in_display_run() === false`. Nested display work has a concrete host route through `_s_dispq → _dispq_run → task_message` (`play.mjs:674–691`; `display.mjs:723–733`), which can raise that predicate despite `settling`.

   3. **Refresh affected evidence** after those corrections, adding any newly inspected sources and preserving v1.

   Optional improvements: explicitly include the zero-time `CMD_CLEAR` doorbell (`display.mjs:1358`; `vsc.mjs:501`), and clarify that `pump`’s recursive call at `camapp.mjs:1499` is not a global one-recursion limit.

   **Conclusion (c) stands. No stated bound closes T13d required correction 1.**