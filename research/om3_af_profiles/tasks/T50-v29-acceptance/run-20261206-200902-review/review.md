# T50-v29-acceptance review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS. The emulator run meets all five v29 acceptance conditions. The corrections concern the report and manifest. No harness rerun is required.

2. **Baseline checked:** Read `TASK.md`, `review-brief.md`, `brief.md` §§0–3, `work/result.md`, and `work/evidence-manifest.json`. Checked `PLAN.md` §Acceptance conditions, `SESSIONS.md` §§Rules, Boundaries, and Acceptance conditions, `build/BUILD.md`, the T49 decision and code review, and the T15 v28 code decision, run-11 decision, round-21 review, and closing decision. Inspected the retained launcher records, completions, logs, inventories, and host audit.

3. **Hash verification:**

   - **MATCH** for every manifest entry, including byte counts. Inputs 1,131/1,131, sources 31/31, executed modules 169/169, outputs 1,253/1,253. These cover 2,020 distinct paths. Both decoded inputs and the pinned Node executable match.
   - **MATCH** for all 1,254 host-harvested files, including the manifest itself. All 761 child-output entries in the launcher exit records match the files independently hashed above.
   - **MATCH** for all 17 published module hashes against the published files, replay outputs, assembled harness, and replay transcript. All 289 sealed T15 files match their assembled copies.
   - **MATCH** for the freeze digest, all 732 frozen files, all seven capture exit-record pins, all 23 inventory chains, and all 8,750 hashed inventory records. The archived OM-Emu diff matches the recorded pin after CR removal.
   - **MATCH** for the pinned T13d run-4 manifest and all 16 referenced files. The identity seal records the hash of `identity.json` as `84474bb573d5c95a09e7dee48d584c70d8e73ab7ccb677572c9aa5f32f8c05e7`. The separate `identity.seal.json` hashes to `13ba2692271ce1938ec5c94d47d993269b57dfd7671b9c8561e46dff37056616`. All 15 reproductions read both files at those hashes and used the same freeze.

4. **Claim-by-claim:**

   - **Report §§1–2 and 4 — CONFIRMED.** The brief and baseline pins match, including the accepted build, sealed harness, decoded inputs, OM-Emu HEAD and diff, and Node runtime.
   - **Report §§3, 5 and 12 — OVERSTATED as an exhaustive record.** The 1,253 output entries cover every retained file under `work/` apart from the manifest itself. The manifest omits the failed `pins-check.mjs` invocation disclosed in §3 and the Git executable invoked by that helper. The report also omits the archived agent CLI diagnostics for a denied user-PATH update and three reconnect attempts. The retained records show no failed, skipped, refused, or retried real acceptance launch. The three exit-2 launcher refusals in `test_v30` are expected negative tests.
   - **Finding 1 — SUPPORTED-NOT-INDEPENDENT** for replay execution. The transcript reports 17/17 and all 17 retained replay files independently match.
   - **Finding 2 — CONFIRMED.** The assembled harness contains the 289 unchanged sealed files and exactly the 17 accepted additions.
   - **Finding 3 — SUPPORTED-NOT-INDEPENDENT.** The `test_v30` transcript reports 21/21, including the three expected launcher refusals.
   - **Finding 4 — CONFIRMED** for the retained freeze and capture records. The five scanned trees have the reported counts and zero reparse points. All seven bootstrap captures have `captureComplete: true`, child exit 0, and the expected capture diagnostic. The capture identity lists 38 v29 sessions deliberately skipped. Real identity lists zero skips.
   - **Finding 5 — CONFIRMED** for real identity. The launcher and completion agree on 3,825/3,825 operations, 38 v29 sessions, 9,482 evaluated relations, and zero failures. The log contains the passing 436-row regression. The description of the identity document and seal as the “same record” is **WRONG** if read as file identity. The seal is a separate document that authenticates `identity.json`.
   - **Finding 6 — CONFIRMED.** Independently compared all 436 accepted operations across the nine sessions against authenticated T13d run 4. The sealed rows, selected log fields, settle late-return records, and four refresh files all match.
   - **Finding 7 — CONFIRMED** from all 15 real launcher records, completions, and inventories. Each exited 0, passed its relations, evaluated reproduction for every executed operation, and consumed the verified identity and seal. The four refresh records and 41 NVRAM records in the reproductions also match their identity counterparts.
   - **Finding 8 — CONFIRMED.** All ten real completions that executed v29 sessions carry the five required strings verbatim and in order. The six original T15 reproductions and all seven bootstrap completions have empty boundary arrays.
   - **Finding 9 and report §§7–11 — CONFIRMED** as an acceptance inference from the retained records. All five conditions hold at the scope specified in `PLAN.md`. The replay and unit-test execution results are supported by their transcripts.

5. **Contradictions with established findings:** None. The run agrees with `PLAN.md` §Acceptance conditions, the T49 decision’s accepted build, and the T15 closing decision’s qualification of reproduction as agreement on the checked observations.

6. **Alternative explanations** not excluded by the evidence. The retained records establish reproduction of the checked observations against one sealed identity. They leave behavior between samples, untested menu routes, and physical-camera behavior open. The launcher and inventory records cover the retained runs. The host summary provides a limited account of the broader command history.

7. **Scope and safety:** The isolation audit records zero violations and unchanged workspace and inputs. The agent CLI attempted a user-PATH registry update, which Windows denied. The accepted harness applies emulator overlays in memory. I found no persisted firmware image, flashing, hardware activity, or new hardware recommendation. This review used read-only inspection, hashing, and comparison of retained data.

8. **Required corrections** and **optional improvements**

   1. Update `work/result.md` §§3 and 12 to disclose the denied agent CLI PATH update and three reconnect attempts. Explicitly list the 38 planned capture-only skips and distinguish the three expected unit-test refusals from real acceptance launches.
   2. Update the manifest command history to include the failed pin-check attempt and its reported `TypeError`. Record the Git executable used by the helper with its hash if the archived evidence identifies it. Otherwise state that its run-time identity was not captured and qualify the completeness claim.
   3. Correct finding 5 to distinguish `identity.json` from `identity.seal.json` and identify which file the reported 26,322,941-byte digest describes.

   **Optional improvements:** None.