# T24 review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS

2. **Baseline checked:** I read `TASK.md`, `review-brief.md`, `brief.md`, `work/result.md`, all files under `work/out/` and `work/scripts/`, the evidence manifest, and the isolation audit. I checked the E147 image bytes, the relevant OM-Emu model entries, fact rules, ports, play and display paths, RTOS routing, compositor, and touch tests. I also checked `model-survey.md` findings 75, 84–89 and 114, `om1-input-spec.md` §§5–6, `om1-menu-spec.md` §5, `hle-gaps.md` §§4.4.2–4.4.3 and 4.7.5, the owner decision, the T16 and T16b decisions and supporting editor records, and the archived E147 decompilation for the disputed paths. The E143 and E146 comparisons are based on the pinned source and documented scans. Their decoded images were unavailable for direct comparison in this workspace.

3. **Hash verification:** All 42 SHA-256 entries match. Each recorded output size also matches.

   - MATCH — `brief.md`
   - MATCH — `inputs/00_0100_50000020.decoded.bin`, `inputs/02_0106_458c0020.decoded.bin`
   - MATCH — `TASK.md`, `templates/result.md`, `tools/bin/run-ghidra.cmd`, `tools/bin/node26.cmd`
   - MATCH — `om-emu/emu/src/fw/models.mjs`, `om-emu/emu/src/fw/facts.mjs`, `om-emu/emu/src/fw/ports.mjs`, `om-emu/emu/src/fw/model.mjs`, `om-emu/emu/src/fw/expand.mjs`
   - MATCH — `om-emu/emu/src/lab/touchpanel.mjs`, `om-emu/emu/src/lab/play.mjs`, `om-emu/emu/src/lab/playui.mjs`, `om-emu/emu/src/lab/display.mjs`, `om-emu/emu/src/lab/rtos.mjs`, `om-emu/emu/src/lab/menudata.mjs`
   - MATCH — `om-emu/emu/src/core/cpu.mjs`, `om-emu/emu/src/dev/vsccompose.mjs`, `om-emu/emu/test/test_touch.mjs`
   - MATCH — `om-emu/docs/model-survey.md`, `om-emu/docs/om1-input-spec.md`, `om-emu/docs/om1-menu-spec.md`, `om-emu/docs/hle-gaps.md`
   - MATCH — `ref/tasks/OWNER-2026-12-01/decision-owner.md`, `ref/tasks/T16-art-cursor-editor-writes/decision.md`, `ref/tasks/T16b-cursor-widget-write-set/decision.md`
   - MATCH — `work/result.md`, `work/out/omemu-touch.md`, `work/out/e147-touch.md`, `work/out/editor-entry.md`, `work/out/spec.md`
   - MATCH — `work/out/touch-facts.txt`, `work/out/touch-deep.txt`, `work/out/touch-wait.txt`, `work/out/touch-tail.txt`
   - MATCH — `work/scripts/touch_facts.mjs`, `work/scripts/touch_deep.mjs`, `work/scripts/touch_wait.mjs`, `work/scripts/touch_tail.mjs`, `work/scripts/hash_manifest.py`

4. **Claim-by-claim:** The numbering follows the findings in `work/result.md` §6.

   1. **OVERSTATED.** The gate, controller models, init and start calls, and `0x9100` lookup match the source. `display.mjs:478–481` installs the plain write and read hooks when the driver fact is true. `play.mjs:1533` replaces only the read with S-TPREG during touch bring-up. `play.mjs:2228–2240` skips synthetic GUI posts when `app_touch` is active.
   2. **CONFIRMED** for the E147 report call, open, mask word, task and port entries. The report uses slave `0x70`, register 2 and 11 bytes. The comparison with E143 and E146 is **SUPPORTED-NOT-INDEPENDENT** beyond the pinned port, fact records and documented scans. The null Y-flip placement is a mapping difference. E147 actually computes `599 - y` on one branch of `0x501f26d7` and `899 - x` on the other.
   3. **WRONG** about the task waiting on the shared semaphore. Boot calls init at `0x50024cf2`, then starts task 84 at `0x50024d00`. Init calls `OlySmWt` with timeout 0. The task calls `OlySmSi` at `0x501f2203` on that same semaphore when task flag mask `0x04` is handled. The close path waits on it at `0x501f2360`. The error log at `0x501f1ff3` tests the result of the later call at `0x501f1fd6`.
   4. **WRONG** about the completion flag and play-session wait behavior. The starter passes the callback at `0x501f355f` to the PER_SIO channel 5 open and waits on the flag ID at `0x60043014`. The callback sets mask 1 via `iOlyEvSt` or `OlyEvSt` at `0x501f3577` or `0x501f3589`. Both transfer bodies pass `0x60043016`’s flag ID to the same wait helper for transfer completion. The corresponding setters are at `0x501f3593` and `0x501f35c7`. Neither path uses the generic wait at `0x5004e424`. Play’s K-native routing in `menu.mjs:303–385` leaves semaphore waits native and scopes the event-wait stand-ins to specific display cases.
   5. **CONFIRMED.** I read the event map directly. Index 109 is the sole `0x9100` match in the lookup range 1–334. Indices 107 and 108 are `0xf839` and `0xf83a`.
   6. **CONFIRMED** for the reported fact outcomes by source and byte inspection, with the submitted scans supporting whole-image uniqueness. The trace-name miss yields `touchI2c` undefined. The single loaded `[TP]open` yields `0x501f22c8` without the form fallback. `touchRegList` returns before its throws because the semaphore-and-call sequence lies beyond its `0x40`-byte scan. `touchIntWait` has no matching controller-INT wait. The placed start, argument, queue and mask rules agree with the bytes. In particular, `0x501f2226` tests mask 8 before the queue load at `0x501f2238` and `OlyQeRd` at `0x501f2241`.
   7. **CONFIRMED** for the three stored layout-1 rectangles. Calling them touch hit boxes in `editor-entry.md` is **OVERSTATED**. The descriptors establish layout geometry. The active touch target and gesture remain unverified.
   8. **OVERSTATED.** T16 and T16b support the three selector routes and the observed Add Effects and Partial Color outcomes. The exercised keys, dials and SCP routes yielded no confirmed editor entry. `PLANC_UNOBSERVED` establishes a composition gap on the observed Partial Color Up and SCP-OK routes. The hidden surface’s identity and the behavior of a direct touch remain unresolved.
   9. **OVERSTATED.** The existing placements, lookup index and conditional HLE order are supported. The specification’s assumptions about the native waits, Y transform and route from HFW to the GUI need correction before they can support its implementation estimate.

5. **Contradictions with established findings:** `editor-entry.md` goes beyond T16’s decision §“Limits” and T16b’s decision §“Sol’s corrections” by treating the editor interaction as unreachable without touch. Those records leave the Partial Color surface and indirect dispatch unresolved. `omemu-touch.md` and `spec.md` omit the native camera-application forwarding path distinguished from S-TOUCHMAP in `om1-input-spec.md` §6 and `hle-gaps.md` §§4.4.2–4.4.3.

6. **Alternative explanations** not excluded by the evidence. A touch-enabled run could bypass both serial waits through the existing entry hooks and still fail later in firmware bring-up or camera-application forwarding. A stored widget rectangle could differ from the actual input target. Partial Color Up or SCP-OK could already enter an editor whose plane is skipped, or could open another surface.

7. **Scope and safety:** The pinned commit and normalized local-diff hash match the pre-run audit. The audit records zero isolation violations, and the reviewed scripts write only under `work/`. The records show zero emulator starts and no Ghidra invocation, so per-start capture and passthrough instrumentation checks are inapplicable. The launcher specifies `-noanalysis -readOnly`. I found no image construction or hardware recommendation in the result or scripts. I performed only read-only inspection and hashing. I did not execute the submitted scripts, the emulator or Ghidra.

8. **Required corrections** and **optional improvements**.

   1. Correct the semaphore lifecycle and init error branch in the result, Q2 and specification. Distinguish PER_SIO channel 5’s grant flag `0x60043014`, transfer-completion flag `0x60043016`, and panel-INT flag `0x60043018`. Cite the setters and distinguish callback evidence from the unresolved physical controller mapping and upstream IRQ path. Bound the E143 and E146 comparison to what the pinned source establishes.
   2. Revise the specification around K-native routing and the actual hook order. Use `0x501f26d7` for orientation evidence, qualify the unmapped Y-flip port entry, and account for native camera-application forwarding in the default lens configuration. Keep any additional wait handling and the size estimate conditional on what the current hooks cover.
   3. Describe the three coordinates as candidate test points. Scope the non-touch conclusion to the routes exercised and preserve the Partial Color uncertainty. Require an E147 test to check controller reads, HFW coordinates and gestures, and a GUI or frame outcome that identifies the intended control or editor.
   4. Update the fact and evidence records with the verified queue mask, the register-list scan limit, and the distinction between report parser entry `0x501f323d` and read call site `0x501f324f`. Add the newly cited sources to the manifest and regenerate affected hashes.

   **Optional improvements:** Include the native flag IDs and full event-map comparison in the evidence notes, with runtime and disassembly address conventions stated once.