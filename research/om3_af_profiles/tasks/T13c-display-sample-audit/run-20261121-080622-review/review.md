# T13c review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS

   Conclusion (a) and the getter discriminator stand as static inferences. Direct device composition does not execute the emulator. The revised audit still needs corrections to its call-chain completeness, equality conditions, and several source descriptions.

2. **Baseline checked:** Read `TASK.md`, `review-brief.md`, `brief.md` including §4, `templates/review.md`, both result versions, both call-chain versions, `work/evidence-manifest.json`, and `audit/previous-review.md`.

   Read both contextual T13 reviews completely: `run-20261120-231437-review/review.md` and `run-20261120-232617-review/review.md`, particularly §§4–8.

   Independently inspected the cited emulator and harness implementations: composition and helper functions, diagnostic storage, table loading, bus access, frame advancement, clock sources, scheduler calls, observer dispatch, single-stepping, getter instrumentation, state capture, link read-back, and screen reads. Inspected the hashing script without executing it.

3. **Hash verification:** Using zero-based manifest indices:

   - `inputs[0]` through `inputs[1]`: each **MATCH**.
   - `sources[0]` through `sources[45]`: each **MATCH**.
   - `outputs[0]`: **MATCH**, including **14291 bytes**.
   - `outputs[1]`: **MATCH**, including **14450 bytes**.
   - `outputs[2]`: **MATCH**, including **24371 bytes**.
   - `outputs[3]`: **MATCH**, including **30949 bytes**.
   - `outputs[4]`: **MATCH**, including **2338 bytes**.
   - `brief_sha256`: **MATCH**.

   All **53 manifest file entries** match. The v1 output hashes also match those recorded in the previous review.

4. **Claim-by-claim:**

   The following classifications apply to `result-v2.md`; the unchanged v1 findings retain the qualifications in `audit/previous-review.md` §4.

   - **Item 1 — CONFIRMED:** task, brief version, correction-round reference, and evidence classes agree.
   - **Item 2 — CONFIRMED / SUPPORTED-NOT-INDEPENDENT:** clone identity and current source fingerprints agree. Historical process and file-access assertions were not independently observed.
   - **Item 3 — SUPPORTED-NOT-INDEPENDENT:** the artifacts support the reported static workflow; they do not independently establish its complete command history.
   - **Item 4 — CONFIRMED:** the named files exist and support the principal analysis.
   - **Item 5 — CONFIRMED / SUPPORTED-NOT-INDEPENDENT:** outputs exist and match their hashes; historical creation order was not independently observed.

   **Item 6 findings:**

   - **6.1 — CONFIRMED:** frame-policy split and ordering match `play.mjs:1748–1760`.
   - **6.2 — CONFIRMED, incomplete chain:** semaphore creation, wait, interrupt-context signaling, and `camapp.tick` are now included. Execution branches remain omitted below that tick.
   - **6.3 — CONFIRMED with qualification:** clock advancement fires the listed sources. Native CPU interrupt acceptance can also enter handlers during a subsequent continue; handler execution is not exclusively through `kernel.deliver` (`machine.mjs:323`).
   - **6.4 — CONFIRMED:** both composition flags reach a CPU store; only the true branch explicitly advances to a frame and calls the wrapped delivery function.
   - **6.5 — CONFIRMED:** opcode, register setup, step, and restoration match.
   - **6.6 — CONFIRMED:** single-step interrupt/breakpoint behavior, pending-debug refusal, instruction limit, and probes match.
   - **6.7 — CONFIRMED:** doorbell synchronization, composition, publication, and clock-advancing commands match.
   - **6.8 — CONFIRMED with qualification:** direct composition does not execute or write guest DRAM. Output filling precedes some plane validation, however; zero return status does not establish an error-free composite.
   - **6.9 — CONFIRMED:** lifetime note deduplication and persistence after `CMD_CLEAR` match.
   - **6.10 — CONFIRMED with qualification:** table and blend caches match. An uninitialized `chanRegs` throws if execution reaches its iteration; earlier validation can return first.
   - **6.11 — CONFIRMED:** ordinary and event-context scene-loading paths differ as stated.
   - **6.12 — CONFIRMED:** automatic A15 handling reads the mirror and writes the assumption byte.
   - **6.13 — CONFIRMED:** frame callback, text extraction, and learned-bar assignment match.
   - **6.14 — CONFIRMED:** advancing `ctx.screen()` and read-only `ctx.s.screen()` are correctly distinguished.
   - **6.15 — CONFIRMED:** device reachability and compositor dispatch match.
   - **6.16 — CONFIRMED:** the direct path avoids synchronization, publication, IRQ updates, and execution.
   - **6.17 — CONFIRMED as INFERRED:** the direct path preserves the identified firmware state.
   - **6.18 — OVERSTATED input inventory:** determinism follows with **all** consumed inputs fixed, but the explicit list omits palette contents and palette written flags. Kind 1 reads `ch.pal` and palette flags (`vsccompose.mjs:305–323`); kinds 2/3 read `ch.store` and palette flags (`vsccompose2.mjs:180–196`).
   - **6.19 — CONFIRMED:** diagnostics are not idempotent.
   - **6.20 — CONFIRMED:** accumulated diagnostics can affect later wrapper outcomes.
   - **6.21 — CONFIRMED:** E147 leaves the trampoline address unmapped by the port table; direct getter calls receive `MDR = 0xa2100007`.
   - **6.22 — CONFIRMED with correction:** the four call-site families are identified. `prepare` changes phase to `'link'` only when the previous phase is `'boot'` (`real_v2.mjs:157`).
   - **6.23 — CONFIRMED:** passthrough link/subject reads and substituted mode-entry reads take different instrumentation paths.
   - **6.24 — CONFIRMED:** completion is checked before sentinel-hook dispatch; filtering recorded output alone leaves installation active.
   - **6.25 — WRONG in part:** category mechanics are correct, but refresh is not invariably categorized `'link'`. The phase change is conditional, and `observe.hooksRefresh()` also runs at operation refresh sites (`real_v2.mjs:204`; `exec_v4.mjs:101,111`). `OUTSIDE` is declared at `refresh_v4.mjs:7`, not line 5.
   - **6.26 — CONFIRMED:** display substitutions skip the getter call and emit separate records.
   - **6.27 — CONFIRMED as INFERRED:** entry-time sentinel classification, before recording or return-hook installation, preserves non-sentinel firmware entries during advancing reads.
   - **6.28 — CONFIRMED as INFERRED:** the sentinel identifies the immediate direct call, not all harness-caused execution.
   - **6.29 — CONFIRMED:** session getter paths exist; no external `ctx.cells()` call was found in the reviewed proof tree.
   - **6.30 — CONFIRMED as INFERRED:** observer re-entry risk and the bus-backed-only image-check condition are supported.
   - **6.31 — CONFIRMED as INFERRED:** direct composition preserves the stopped CPU context under the stated callback restrictions.
   - **6.32 — CONFIRMED:** the coordinator’s composition reading and corrected image-check condition match.

   **Remaining items:**

   - **Item 7 — OVERSTATED:** citations largely support the findings, but complete leaf-level execution chains are still not supplied.
   - **Item 8 — CONFIRMED:** the result establishes a static boundary, not an execution result.
   - **Item 9 — OVERSTATED:** most requested corrections are addressed; chain completeness and equality conditions remain incomplete.
   - **Item 10 — CONFIRMED with qualification:** stated uncertainties are appropriate but omit palette stability and zero-status plane errors.
   - **Item 11 — CONFIRMED direction; incomplete validity condition:** direct sampling and entry-time getter classification are supported. Returning zero alone is insufficient to establish a valid, error-free frame.
   - **Item 12 — OVERSTATED:** the remaining audit omissions are additional departures from the requested completeness.
   - **Conclusion (a) — CONFIRMED with qualifications:** the non-executing path exists. Its residual diagnostics can affect later wrappers. Equality requires unchanged palette state as well as the other consumed inputs.

   **Previous required corrections:**

   - **Correction 1 — DONE:** required residual mutations, persistent note suppression, caches, and later wrapper effects are assessed.
   - **Correction 2 — NOT DONE:** substantial additions are present, but execution branches and source-description errors remain.
   - **Correction 3 — DONE:** bus-backed and non-bus image checks are correctly separated.
   - **Correction 4 — DONE:** the entry-time rule, return-hook prevention, separate getter families, and unused session paths are covered. The additional category assertions need correction.
   - **Correction 5 — NOT DONE:** labels and hashes are corrected; the explicit unchanged-input conditions still omit palettes and their flags.

5. **Contradictions with established findings:** None with either contextual T13 review’s substantive §§4–6 findings.

   The revised audit preserves their distinction between an unsafe advancing observer callback and a passive device sample. The historical trap’s complete causal chain remains unproved.

6. **Alternative explanations** not excluded by the evidence.

   Different palette contents or palette flags can change pixels despite unchanged latched registers and plane bytes.

   A zero-status composition can contain skipped planes or drawing errors. For example, kind-2/3 enabled IMG planes record `FMT_UNMODELLED` and continue without setting nonzero status (`vsccompose2.mjs:149,204–209`). Kind 1 similarly records plane errors after output filling (`vsccompose.mjs:444–465`).

   Later wrapper failure can therefore reflect model errors or accumulated diagnostics without any execution by the direct sample.

7. **Scope and safety:** This review made no writes and used PowerShell reads, searches, JSON parsing, and hashing only. It ran no OM-Emu, Node, Ghidra, Java, or tests.

   No image construction, hardware recommendation, or proposed emulator modification was found in the submitted result or hashing script. Historical no-write/no-execution assertions remain supported rather than independently established.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections:

   1. **Finish the execution chains.** Include or establish inapplicability of `tick → post_all → lab.call/settle` (`camapp.mjs:2004–2008,1895–1903`), `mdet.tick → offer → lab.call/settle` (`mdet.mjs:470,485–504`), and subject transform/post calls (`subject.mjs:120–144,160–184`). Extend the truncated `pump` coverage beyond `camapp.mjs:1467`, including its output-device native calls (`:1490,1520–1529`).
   2. **Repair remaining source descriptions.** `in_interrupt` restores nesting but clears flag bit 0 from the current flags, rather than restoring both saved bytes (`kernel.mjs:375–380`). `Timer.publish` does not call `setLine`; `updateLines` does (`timer.mjs:88–105`). Account for native interrupt acceptance on continue (`machine.mjs:323`). Correct the refresh-category conditions and `OUTSIDE` citation.
   3. **Complete equality and validity conditions.** Explicitly include palette contents and palette written flags. Distinguish zero top-level status from an error-free composite, and state the required diagnostic assessment before calling the sample valid.
   4. **Regenerate affected output hashes** after these corrections, preserving v1.

   Optional improvements: retain the separate firmware-state, pixel-determinism, and diagnostic-idempotence assessments, and the warning that sentinel classification covers direct getter calls only.