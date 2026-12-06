# T44 decision (Opus)

**Verdict: CLOSED. Code (A) REJECT; Grok's re-check (B) ACCEPT-WITH-CORRECTIONS. The corrections are work items W6–W8,
done before a third code review (T45).** Date: 2026-12-06.

Run `run-20261206-100737` was reviewed in `run-20261206-103900-review` (gpt-6.2-sol, model verified).

## Accepted by Sol in this review

- **A4.** The reproducible build (replay 17/17).
- **Amendments:**
  - R7: the working-copy difference converges at the next native arrow;
  - R9: the restructured save session, to be recorded in PLAN R9;
  - R12: `s1Std` with delta 3 on the C-AF/Subject Detect Off route.
- **Completion boundaries**, by inspection.
- **R8/R14** substantially, and R11's `created` and factory mirror.

## Work items

- **W6. Structure (blocking).**
  - Every plan must contain the sessions it references: v29Check refs, `after.with`, `nvramFrom` and `valueFrom`.
    `v29-persist` gains `p-k2-save`. `validatePlans` checks this closure for every plan.
  - Commit coverage is mode-aware.
  - The launcher and the freeze maker take the real-only selection from `plan_v16.realOnlyPlan`, not a literal or a name
    prefix.
- **W7. Witnesses:**
  - Consumer byte +9 is read from its source cell (`0x1e01[0]`).
  - Move expectations use the pre-move mirror for the zone fields.
  - The `edge` start is read back.
  - `bankMatch` also requires the candidate bank to change and to publish, and allows no linked event.
  - The standard zone id is read back for Small-to-Mid.
  - The R5 release has a matched free-Right control, and the orphan release an immediate free Right.
  - Preset and C1 edge arms are matched where stock can be driven.
  - R7: the first delta against the K2 live cells, and the other live banks unchanged.
  - R8: the EVF strings compared, and the page compared with the sealed T15 candidate page.
  - R10: an independent initial-load check with literal link and version. The fixture is decided and recorded.
  - R12: the decisive producer count pair required; s1Std bound to a valid K2 publication.
  - R13: the added texts bound to their row ids, in order.
  - PLAN records the route and fixture amendments.
- **W8. Evidence rules:**
  - Nested `cells.want` is validated.
  - Exact cache event sequences for linkPub/linkAll.
  - A missing event array fails.
  - `stored` requires the hook's completed-store record.
  - Chooser reads require an active chooser.
  - A commit-refusal test runs through `gate_v17`.
  - The authenticated real identity comparison stays an acceptance condition.

## B corrections, recorded

The manifest should list the 276 sealed source paths read, and account for the display-capture nonce prereads. Finding
15 is overstated: the standalone `v29-persist` failure and the open witness gaps block acceptance.
