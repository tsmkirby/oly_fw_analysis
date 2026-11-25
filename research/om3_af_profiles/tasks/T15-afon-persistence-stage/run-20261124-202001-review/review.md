# T15 review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS — equivalent to ACCEPT-DESIGN-WITH-CHANGES. The approach is suitable for emulator implementation after the corrections in item 8. Persistence is not yet established.

2. **Baseline checked:** Read `TASK.md`, `review-brief.md`, `brief.md`, `work/result.md`, and `work/design_v3.md` completely. Checked all five named basis documents, including T13 design v2 §§0–9 and `PROJECT-STATE.md` §6; FEATURE-SPEC’s revised persistence requirement; the seven specified accepted harness modules; T10 `accept_t10h.mjs`; codec v2; and OM-Emu’s `emu/host/nvram.mjs` and `emu/src/lab/nvramdoc.mjs`. Also inspected the mirror layout, identity seal, reproduction code, and native NVRAM initialization/save paths. No tests, harness, or emulator were run.

3. **Hash verification:** No T15 evidence manifest was supplied.
   - Accepted T13d freeze: recomputed SHA-256 `28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb` — **MATCH** against the accepted implementation manifest.
   - All 109 files in `work/harness/`: individually recomputed SHA-256 against the accepted run-4 harness — **MATCH**, with equal file counts and no differences.
   - No other manifest entries were recomputed. The referenced run-4 identity seal was not independently reverified.

4. **Claim-by-claim:** `result.md` contains no numbered claims; its substantive statements are assessed below.
   - **CONFIRMED:** The design is in `work/design_v3.md`.
   - **CONFIRMED:** The 109-file harness copy matches the accepted run-4 source. The named freeze hash matches.
   - **SUPPORTED-NOT-INDEPENDENT:** The stated original copy location and provenance; comparison used the retained research copy.
   - **SUPPORTED-NOT-INDEPENDENT:** “No code was written for T15 yet” and “No Grok run and no emulator process.” The supplied work tree is consistent with these statements; historical process activity was not independently audited.
   - **CONFIRMED, design-level:** Deferred store outside callbacks, explicit load arming, saved-bank mapping 0/4/2, encode rejection, setter readback, and named-cell protection are sound choices. They require implementation review.
   - **OVERSTATED, coverage:** Every T10 deferred topic is named, but “save/reopen per bank” lacks an EXIF 8 edit and press. FEATURE-SPEC additionally requires decisions about C1–C4, settings save/load, and external backup files; this stage covers only C1 and native saving.
   - **SUPPORTED-NOT-INDEPENDENT, two boots:** Ordered folding through the three `nvramSave*` helpers followed by `nvramDecode` matches OM-Emu’s host persistence mechanism. Correct inherited-state handling, session teardown, and reproduction binding remain underspecified.
   - **UNSUPPORTED, relation completeness:** Reopen comparisons preserve values but do not independently establish their correctness. Profile B lacks its promised pre-save press reference. The K2 comparison and run-4 cross-check need the corrections below.
   - **CONFIRMED, operation provenance:** The specified save sequence and bit flip match T10. Reset, C1, and art refer to the correct procedures, but their navigation and completion assertions still need specification.

5. **Contradictions with established findings:**
   - Design §§0/4/8 acknowledge incomplete EXIF 8 coverage despite T10 decision “Different approach” requiring save/reopen per bank.
   - T8d’s accepted table keeps candidate live settings unchanged during AF-ON edits; K2’s normal edits change live settings. Consequently, the proposed edited K2/candidate pair does not establish the equivalent non-profile baseline required by design §5.3’s restricted M difference.
   - T13 design v2 §4.1 and the accepted executor seal states and commit identities. Timing and refresh records are separate outputs; the identity seal alone cannot supply design §5.6’s complete comparison.
   - No contradiction found in storage authorization: `PROJECT-STATE.md` §6 Q7 explicitly permits option (a) with its documented residual ownership uncertainty.

6. **Alternative explanations** not excluded by the evidence:
   - A consistently wrong bank mapping or profile conversion could produce equal pre-save and reopened observations.
   - A skipped store could satisfy an allowed-offset comparison if no required profile difference is asserted.
   - Unchanged cells across C1 could result from navigation that never completed Assign/Recall; T10 already described its completion witness as weak.
   - Different SCPU/clock seeds could share identical M/E hashes.
   - A mirror reconstructed from codec fields could lose other mirror bytes while preserving the checked profile.
   - Emulator reload equivalence does not establish physical power-off, flash durability, or hardware behavior.

7. **Scope and safety:** This review made no writes. No T15 execution artifacts were present in `work/out/`. The accepted session code constructs emulator firmware overlays in memory and contains output-writing paths under `work/`; it does not demonstrate an installable image. No hardware installation recommendation appears in the result or design. A historical audit of all prior writes or OM-Emu changes was not performed.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections:

   1. **Complete bank coverage — §8 Q4:** Add a distinct EXIF 8 edit, store, reopened press/release, and explicit bank-2 assertion. Use distinguishable values across all three poses.

   2. **Specify independent expectations:** Anchor profile A’s edits and presses to accepted K1e/T8d references, and profile B’s mirror to a frozen explicit fixture. Add the missing pre-save B press. Name actual half-press reference operations for releases. Independently validate `p-fresh`; comparison with itself is insufficient.

   3. **Repair the K2 store control — §8 Q5:** Establish identical live settings and identical save side effects before comparing M/E. T10’s K2 baseline did not perform the proposed edits. Require a located, verified key image, the expected encoded payload, and a nonempty profile difference; reject ambiguous location matches. The save’s AF Target Mode change is acceptable only with this equivalence demonstrated.

   4. **Define profile-to-mirror reconstruction:** Specify every encoded field’s offsets, both memory aliases, and treatment of unencoded mirror bytes. Compare the persisted profile projection explicitly, or define a canonical full mirror that makes full equality meaningful. Reset the initialization bookkeeping when loading unset state.

   5. **Complete seed binding:** Start each session’s document from its inherited seed and apply subsequent saves to that document. Retain and bind the full document, including SCPU memory and clock state, plus the clock input used at boot. Capture final saves after teardown. Fail reproduction on missing or changed seed evidence.

   6. **Make the run-4 comparison executable — §8 Q3:** Keep explicit arming for this stage. Authenticate and consume run-4 identity, timing, and refresh outputs through the launcher’s input extension. Match rows by session/operation despite changed plan hashes; enumerate permitted binding differences. Existing identity rows alone do not contain all promised evidence.

   7. **Specify operation completion:** Preserve T10’s save order and fresh posted-M/status-zero witness, while adding per-key gates. Require exactly *Initialize All Settings → Yes* rather than T10’s fallback reset row. Prove both C1 Assign and Recall completed. Require complete, ordered art traces and their nonconstant named-cell witness. Test missing references, skipped operations, wrong payloads, and disallowed store differences.

   8. **Resolve remaining design questions and scope:** For §8 Q1, accept editor-exit storage with deferred execution; explicitly order pending store, reload, and owed writer work. For Q2, accept changed-record reload outside callbacks while closed, with callback exclusion covering getters as well as setters; reconcile the stated 13-cell read with “16 calls.” Explicitly defer or define C2–C4, settings import/load, and external backups, so this stage cannot claim the whole FEATURE-SPEC persistence requirement.

   Optional improvements: Add a focused armed-session check for half-press/display preservation, and retain the established storage-reader uncertainty in the eventual acceptance report.