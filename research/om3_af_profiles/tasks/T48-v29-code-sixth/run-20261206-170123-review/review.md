# T48-v29-code-sixth review (Codex Sol, read-only)

1. **Verdict:** A — **REJECT**. The EVF confirmation check can still pass with an inconclusive chooser sample. The five K2 start assertions are resolved, and the documents preserve the acceptance bar, but PLAN retains conflicting pass conditions. B — **ACCEPT-WITH-CORRECTIONS**. The retained outputs support Grok’s non-emulator re-check. Its conclusion needs to identify the remaining code and documentation gaps as pre-run corrections.

2. **Baseline checked:** `TASK.md`, `review-brief.md`, `brief.md` §§0–3, `templates/review.md`, `work/result.md`, the evidence manifest, retained outputs and isolation audit. For A, I checked the T47 review and decision §W11, the published W11 changes, PLAN §§R2, R5, R8–R10, R12–R14 and Acceptance conditions, SESSIONS §§Rules, Boundaries, Requirements as implemented and Acceptance conditions, and the d37 completion and operation records. I checked the acceptance bar against the T15 v28 code decision, run-11 decision, closing decision and sealed run-11 regression record.

3. **Hash verification:** **MATCH** for every recomputed manifest entry across 1,129 inputs, 31 sources, 114 executed entries and 510 outputs, including Node, both decoded inputs and the sealed T15 log. All 17 published modules **MATCH** the build sums, retained replay and assembled harness. The 13 archived diffs, four standalone sources and four d37 files **MATCH** their sums. All 732 freeze entries **MATCH** the verified manifest entries. The freeze digest **MATCHES** `67234ec5c7ab8d220d38e5ec478783fdf10da4eeeaac45958841aced217f0f66`. I did not recompute the separate `omEmuDiffDigest` pin.

4. **Claim-by-claim:**

   **A. v29 acceptance code**

   - **A1 — Resolved.** `plan_v16.mjs:1112–1127` places the literal live `0x88b2[0] = 529` assertion after the opening Right and dial turns and before the first walk arrow on Cross, Mid, Large, Single and C1. The candidate mirror-zone checks and `edgeMatch` comparisons remain. All five start assertions passed in d37.
   - **A2 — Still blocks an acceptance run.** Both confirms on genuine stock and on both candidate variants capture screen text, require a frame digest, and retain the literal commits of 0 and 1. The remaining defect is in `relations_v29_v1.mjs:370–374`. `real_v25.mjs:541–549` returns `pick: null` whenever the two pixels fail to distinguish a selection, even with a rendered frame. The menu state also holds while the chooser is open. `after.texts.includes('EVF Auto Switch')` checks a string shared by the row and chooser title, without identifying its role or location. The W11 negatives cover a missing frame, missing text and a recognized pick. An ambiguous drawn chooser can still pass. The d37 records show the EVF row highlighted again and the correct commits at all six confirms. They also retain the chooser object at all six, so its presence cannot establish current visibility.
   - **A3 — Boundary order and as-built coverage resolved.** PLAN lists R5 drops, R12 Human, R5 orphan, OPEN R4 and OPEN R7 in the enforced order. SESSIONS covers R5, the R9 unlinked move before link On, the R10 C2 seed, the R12 `[0, 1]` producer pair and the R13 stock/K2 split. Both preserve the authenticated 436-row regression and all 15 real reproductions. Older PLAN requirements still conflict with that account, as listed in §5.
   - **Optional changes — Adopted.** `bindRows` checks record IDs against displayed row IDs in order, row-label collection is gated on `0x3D70`, and the W11 test rejects a missing control producer count. d37 records ordered row IDs and the resolved label at `vqr-afbutton`. I found no additional acceptance blocker in these changes.

   **B. `result.md` §6**

   1. **SUPPORTED-NOT-INDEPENDENT** — The transcript reports 17/17 MATCH. The retained replay bytes independently match all published modules.
   2. **CONFIRMED** — The assembled harness preserves all 289 sealed files and adds exactly the 17 verified modules.
   3. **SUPPORTED-NOT-INDEPENDENT** — Both transcripts report 21/21. Source inspection confirms the stated direct negatives and their limits.
   4. **CONFIRMED** — The five trees have the reported file counts and zero reparse points. The freeze transcript records success.
   5. **SUPPORTED-NOT-INDEPENDENT** — The freeze digest, size and inventory match. All seven capture exit and completion records support the operation counts, `captureComplete: true` and the single capture-mode diagnostic.
   6. **SUPPORTED-NOT-INDEPENDENT** — All three fake launch records support the reported counts, zero failed relations, `ok: true` and `valid: false`.
   7. **SUPPORTED-NOT-INDEPENDENT** — The refusal record contains both required invocations, their real-only diagnostics and exit 2.
   8. **SUPPORTED-NOT-INDEPENDENT** — The static transcript reports 640 checks, 346 refs, 31 kinds and zero validation problems. Source inspection confirms the plan-derived refusal and mode-aware coverage wiring.
   9. **CONFIRMED** — Plan validation dispatches every declared operation check to kind and schema validation.
   10. **CONFIRMED** — The source enforces earlier references and per-plan dependency order. The W3 and W6 transcripts support the described negatives.
   11. **CONFIRMED** — The stated event counts and producer integer predicates match the source, including the absence of a claim-count assertion for `afonUp`.
   12. **CONFIRMED** — The executor derives mode-aware coverage, the launcher supplies completion expectations, and the freeze maker delegates operation selection to the capture child.
   13. **CONFIRMED** — The executor and launcher derive the same ordered boundaries, the exit check compares them, and real identity requires the authenticated run-4 comparison.
   14. **CONFIRMED** — All ten T48 completions have empty boundaries and null run-4 results. Both identity modes skip 38 v29 sessions.
   15. **CONFIRMED** — The five dialled starts and separate Small start match the built plan and d37 pass records.
   16. **CONFIRMED** — The finding accurately describes the fields the closure predicate reads and the ambiguity of a null pick.
   17. **CONFIRMED** — The source implements the stated GetString reads and ordered row binding. The separate d37 AF Button record supports the reported label behavior.
   18. **CONFIRMED** — The session table, as-built requirements and boundary order agree with the build. The three cited PLAN conflicts remain.
   19. **OVERSTATED** — The retained outputs support the non-emulator results. The conclusion lists the pending real runs but leaves the EVF false-pass path and conflicting requirements outside its list of acceptance blockers.

5. **Contradictions with established findings** — PLAN §R5 still groups the orphan release with delivered-key evidence, while T47’s review and SESSIONS §Requirements as implemented record absence of the wrapper code. SESSIONS §Rules should qualify its general release rule accordingly. PLAN §R9 retains the link-already-On witness beside the approved unlinked-first route. PLAN §R12 still calls the producer comparison pending and gives an older equality rule despite the implemented `[0, 1]` pair. PLAN §R13 retains the single-stock condition beside the adopted stock/K2 split.

6. **Alternative explanations** — A chooser could remain drawn while both sampled pixels give an ambiguous selection. A matching title or background text can satisfy the current row check. d37 covers 2,761 operations and 6,323 passing relations with the development plan. Its `planSha: "dev"`, null freeze and null run-4 result leave full real identity, the authenticated 436-row comparison and all 15 real reproductions pending.

7. **Scope and safety:** The audit records zero isolation violations and unchanged workspace and inputs. The listed OM-Emu modifications were baseline changes. The retained re-check shows writes under `work/` and no emulator execution, image construction or hardware recommendation. This review used read-only inspection and hashing. No replay, harness, test suite or emulator was executed.

8. **Required corrections** and **optional improvements**

   1. **A — Require positive EVF closure evidence.** At both confirms on all three sessions, distinguish the restored settings row from the chooser title and require an observation that distinguishes an absent chooser from an ambiguous selection sample. Add a direct negative for a drawn chooser with an ambiguous pick. Keep the valid-frame and literal 0/1 commit checks.
   2. **A — Reconcile the normative requirements.** Update PLAN §§R5, R9, R12 and R13 to the implemented rules and qualify the SESSIONS release rule. Preserve the boundary order, 436-row regression and 15 real reproductions.
   3. **B — Correct finding 19 and the closing summary.** Identify the EVF false-pass path and the conflicting requirements as pre-run corrections, alongside the pending real-run evidence. The retained non-emulator findings can stand.

   **Optional improvements.** Update the SESSIONS header to reference W11 and add a direct `bindRows` negative with the same IDs in the wrong order.