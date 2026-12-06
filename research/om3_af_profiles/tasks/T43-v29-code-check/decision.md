# T43 decision (Opus)

**Verdict: CLOSED. Code (A) REJECT; Grok's check (B) ACCEPT-WITH-CORRECTIONS. The corrections are work items W1–W5,
done before a second code review (T44).** Date: 2026-12-06.

Run `run-20261206-060319` was reviewed in `run-20261206-063005-review` (gpt-6.2-sol, model verified).

## Accepted by Sol

- **Boundaries and OPEN cases:**
  - the R5 drop BOUNDARY, with `test_v30` reaching all three drops through the production settle wrapper;
  - the R12 Subject Detect Human BOUNDARY, matched in d11 and d12, and C-AF with Subject Detect Off in acceptance;
  - the R13 split: genuine stock for arrows, the direct screen and menus, and K2 for S1;
  - R4's `0x2c` and saved-versus-change cases OPEN;
  - R10's On/Off stores without a legacy change.
- **Substantive evidence:**
  - R9's persistence evidence;
  - the R8/R14 row ids, rendered highlights and commit/reopen cycles;
  - the T37 title hook's address is untouched by the probe.
- **The build is intact.** No sealed file changed, and the run-4 comparison path is kept by inspection. Equality is still
  to be shown at real identity.

## Work items

- **W1. Entry points.**
  - The runner, launcher, exit check and freeze maker agree on mode-specific operations, persistence documents, seal
    coverage, and real-only plans.
  - The coverage preflight is filtered by mode.
  - The capture and fake launcher paths are exercised, including refusals, before a real identity run.
- **W2. Witnesses:**
  - R1–R6:
    - starting-state readbacks;
    - full consumer checks with independent zone fields;
    - an exact standard publication on AF-ON up;
    - matched stock starts and stops for edges;
    - a matched free-Right control;
    - a positive release witness;
    - a same-point Small-to-Mid transition;
    - an independent zone check for linkPub.
  - R7: a matched K2 arm comparing the delta, `0x8b54[1338]` and the write order, with the PLAN allowance.
  - R8/R14:
    - the full owner help text;
    - a pinned page-27 baseline comparison;
    - a matched stock EVF route.
  - R9–R11:
    - the completed-store event;
    - a direct final-document check;
    - a planted-word readback;
    - an independent full-field initial load;
    - `created: true`;
    - the full factory mirror at creation.
  - R12: producer before and after, and S1 against K2.
  - R13: an exact, ordered row exclusion, with `0x3D6F` validated separately.
  - Completion: both BOUNDARYs and the OPEN cases are recorded.
- **W3. Malformed and empty evidence fails.**
  - Every check and reference is typed and validated.
  - Event identity and exact counts are asserted, and no conflicting event types are allowed.
  - Empty `want` and `fields` are refused.
  - Stores need a completed event, and `relations_t29_v1`'s store and load checks use literal link and version.
  - Expectations independent of the hook's `profileOf` are used where they matter.
  - The chooser read needs an active-instance witness.
  - The budget override is set inside its protected scope, with a restore-on-failure test.
  - `test_v30` gains the missing negatives (relation, codec, link, gate).
- **W4. A reproducible build:** one clean ordered replay yielding all 17 hashes, from archived inputs only.
- **W5. Records:** stale version comments and usage strings.

## B corrections (Grok's report), recorded

- The report should hash the omitted loaded inputs and the runtime digest.
- Its replay totals are 8 matches and 9 non-matches, and 8 non-matches after the codec generator.
- Its acceptance summary should state the launcher refusal and the scope of the direct fake smoke.
