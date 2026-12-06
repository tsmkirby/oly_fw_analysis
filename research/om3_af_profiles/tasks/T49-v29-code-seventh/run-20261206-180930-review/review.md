# T49-v29-code-seventh review (Codex Sol, read-only)

1. **Verdict:** A — **ACCEPT**. W12 resolves both T48 code-review corrections. I found no new defect that blocks starting an acceptance run. B — **ACCEPT-WITH-CORRECTIONS**. The retained evidence supports the non-emulator re-check. The report needs one correction to its explanation of the changed freeze digest.

2. **Baseline checked:** `TASK.md`, `review-brief.md`, `brief.md` §§0–3, `templates/review.md`, `work/result.md`, the evidence manifest, retained outputs, and the isolation audit. For A, I checked the T48 review and decision §W12, the published build and changed modules, PLAN §§R5 and R9–R13 and Acceptance conditions, SESSIONS §§Rules, Boundaries, Requirements as implemented, and Acceptance conditions, and the d38 and d39 completion and operation records. I checked the T15 bar against the v28 code decision, run-11 decision, closing decision, and sealed identity completion.

3. **Hash verification:** **MATCH** for all 1,135 input, 31 source, 114 executed, and 510 output manifest entries, including Node, both decoded inputs, and the sealed T15 identity log. All 17 modules **MATCH** the published sums, retained replay, and assembled harness. The 13 diffs, four standalone sources, and eight d38/d39 files **MATCH** their checksum lists. All 732 freeze entries **MATCH** the verified manifest entries. The freeze digest **MATCHES** `ded2ff592e4484bfca2fa50ecdf430b9474e66db23ec128bf20d55eda7104e1f`. The result and manifest **MATCH** the host’s harvested hashes. The separate `omEmuDiffDigest` pin was not independently recomputed.

4. **Claim-by-claim:**

   **A. v29 acceptance code**

   - **A1 — Resolved.** Both confirms in `v-k-evf`, `v-p-row`, and `v-p-row-map` require a rendered-frame digest, a null pick, the menu screen, the settings-list highlight on `EVF Auto Switch`, and the drawn sibling `Behavior when switched`. Each session retains literal commits of 0 and 1. The ambiguous drawn-chooser test fails the closure check. In both d38 and d39, all six confirms pass the new closure relations and record the expected highlight and commits. The reopened choosers record a null list highlight. The chooser object persists through successful closure, which supports using the rendered observations.
   - **A2 — Resolved.** PLAN §R5 distinguishes delivered releases, the orphan boundary, and the separately tested drops. §§R9–R11 match the unlinked move and store before Link On, the C2 v3 seed and v4 upgrade, and factory-profile creation and reload. §R12 specifies the `[0, 1]` producer pair at `c-right-down`, and §R13 specifies the genuine-stock and K2 comparisons. SESSIONS qualifies its release rule. The prescribed boundary order, authenticated 436-row regression, and 15 real reproductions remain in the acceptance criteria.
   - **Optional changes — Adopted.** The SESSIONS header includes W11 and W12 in the `W10–W12` range. The `bindRows` negative supplies the same record IDs in the wrong order. The five dialled K2 start assertions from W11 remain intact.

   **B. `result.md` §6**

   1. **SUPPORTED-NOT-INDEPENDENT** — The replay transcript reports 17/17 MATCH. All retained replay bytes independently match the published modules.
   2. **CONFIRMED** — The assembly preserves all 289 sealed files and adds exactly the 17 verified modules.
   3. **SUPPORTED-NOT-INDEPENDENT** — Both test transcripts report 21/21. Source inspection confirms the stated negatives, including the ambiguous chooser and wrong-order row IDs.
   4. **CONFIRMED** — The five inspected trees have the reported file counts and zero reparse points. The retained freeze output records success.
   5. **SUPPORTED-NOT-INDEPENDENT** — The verified freeze has 732 entries. All seven capture records show child exit 0, complete operation coverage, zero failed relations, `captureComplete: true`, and the single capture-mode diagnostic.
   6. **SUPPORTED-NOT-INDEPENDENT** — Fake identity, persist, and proof record child exit 0, zero failed relations, `ok: true`, and `valid: false`, with 1,132, 843, and 324 operations respectively.
   7. **SUPPORTED-NOT-INDEPENDENT** — Both required invocations record exit 2 and the corresponding real-only diagnostic.
   8. **SUPPORTED-NOT-INDEPENDENT** — The static transcript reports 640 checks, 346 refs, 31 schema kinds, and zero validation problems. Source inspection confirms the plan-derived refusals and mode-aware coverage wiring.
   9. **CONFIRMED** — Plan validation dispatches declared checks to kind and schema validation. `closed` requires both nonempty strings.
   10. **CONFIRMED** — The source enforces earlier operation references and per-plan dependency order. The retained W3 and W6 results support the stated negatives.
   11. **CONFIRMED** — The stated event cardinalities and producer checks match the relation code. The `afonUp` path asserts zero moves and the restored standard publication without a claim-count assertion.
   12. **CONFIRMED** — The executor derives mode-aware coverage, the launcher supplies the exit-check expectations, and the freeze maker delegates operation selection to the capture child.
   13. **CONFIRMED** — The completion writer and launcher use the same ordered boundaries, and the exit check compares them. The authenticated run-4 comparison applies to real identity.
   14. **CONFIRMED** — All ten retained completions have empty boundary arrays and null run-4 results. Both identity completions list 38 skipped v29 sessions.
   15. **CONFIRMED** — The five dialled K2 arms assert 529 before their first walk arrow, and the separate Small arm asserts 526. The matching candidate zone and start comparisons remain wired.
   16. **CONFIRMED** — All six confirms wire the new list-highlight and sibling predicates with the frame, menu, null pick, and literal commit checks. The two-pixel sample can produce an ambiguous null pick.
   17. **CONFIRMED** — Row-label collection is gated on `0x3D70`, and `bindRows` checks record IDs against displayed row IDs in order. The stock and K2 additions and the direct negative match the source.
   18. **CONFIRMED** — PLAN and SESSIONS agree with the built requirements on the reviewed points. The session table, release/orphan split, boundary order, and acceptance criteria are preserved.
   19. **CONFIRMED** — The retained outputs support the non-emulator conclusion. The d38 and d39 completions record 425 and 6,329 evaluated relations respectively, with zero failures. Real identity, the authenticated 436-row comparison, and all 15 real reproductions against the new seal remain pending.

   **B. `result.md` §9 — OVERSTATED.** The T48 and T49 freezes differ in the three module hashes and in all seven `captures.*.exitSha` values.

5. **Contradictions with established findings** — None against T48 decision §W12 or the T15 run-11 and closing decisions. The incorrect freeze comparison is in `result.md` §9.

6. **Alternative explanations** — A null two-pixel pick can occur while a chooser is drawn. The settings-list highlight and sibling resolve that ambiguity on the reviewed EVF route. The retained development records cover the sampled frames and carry `planSha: "dev"`, no freeze, and no run-4 result. They leave the pinned real-run acceptance criteria unverified.

7. **Scope and safety:** The isolation audit reports zero violations and unchanged workspace and inputs. The retained re-check shows writes under `work/` and no new OM-Emu changes, emulator execution, image construction, or hardware recommendation. This review used read-only inspection and hashing. No replay, harness, tests, or emulator were run.

8. **Required corrections** and **optional improvements**

   1. **B — Correct `result.md` §9.** Record that the freeze changed in three module digests and all seven capture exit-record digests. No rerun is required.

   **Optional improvements.** Add a closure negative that retains the sibling text and removes only the list highlight, so the test detects loss of the highlight guard independently.