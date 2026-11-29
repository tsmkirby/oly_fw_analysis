# T15 review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS. Run 11 is valid and needs no rerun. T15 can close once the report includes the observed persistence values required by the brief.

2. **Baseline checked:** Read `TASK.md` and `review-brief.md` completely and applied round 21. Checked the workspace and research copies of the run-11 brief, `work/result.md`, `work/evidence-manifest.json`, the prior review, the v28 code decision, the run-11 decision, and the owner’s art decision. Checked design v5 §§5.4–5.6 and §8, the T13d run-4 decision, the T2b ownership decision, PROJECT-STATE Q7, and the FEATURE-SPEC persistence requirement. Inspected all seven process records and the v28 parent checks.

3. **Hash verification:**

   - **MATCH** for every run-11 manifest entry, including byte counts. Inputs **2/2**, sources **4/4**, and outputs **577/577**. The output list covers all **535** session-directory files and **42** launcher files. All 535 session-directory files also match their launcher’s `exit.json`. The report and manifest match the coordinator’s harvest.
   - **MATCH** for the external freeze pin `35040149ebb0c8676830b8a03b5b8c6a0dbd59282797b3e5389169e146f1e93c`, all **715/715** frozen files, all seven freeze-capture exit hashes, and the pinned Node executable.
   - **MATCH** for the T13d run-4 manifest pin and all **16/16** referenced files. The run-11 identity seal matches `identity.json`, SHA-256 `6ab8589a3da112eadbd0e5d1b2cf462999f3b2d01e55ece691f70a0b4ec37632`, 7,783,494 bytes. All six reproductions consumed both files from `t15r11-identity` with the verified hashes.
   - **MATCH** for all seven inventory chains and input extensions. Every recorded read matched the freeze or its launch extension. Each inventory contained the required real modules and no forbidden modules.

4. **Claim-by-claim:**

   - **Report §§1–5, 8–9 and 11 — CONFIRMED.** The brief, report, and manifest list the same seven commands in the same order. The launcher records show seven distinct, sequential runs on the pinned freeze. All had exit 0, `ok: true`, `valid: true`, `mode: real`, empty problems, and empty stderr. Operation and relation counts were identity 1,132/3,223, proof 324/1,096, display-a and display-b 30/208 each, display-k2 29/199, display-k1 23/151, and persist 843/1,875. Every failed-relation count was zero. The parent enforced inventory, module policy, and completion for all seven with no waiver.
   - **Findings 1–3 — CONFIRMED.** The 1,153 identity log rows, operation order, completion, and seal agree. I independently compared all 436 accepted T13d operations across the nine sessions, including sealed states, log observations, late-return records, and the four refresh files. All matched within the comparator’s stated scope.
   - **Findings 4–6 — CONFIRMED.** All four refresh rows and all twelve persistence session checks passed. Each final NVRAM hash agrees with its file. The art boundary is exactly `namedChanged: false`, `values: [[3200,3200,3200]]`. I checked all 34 paired art screenshots and the corresponding named-cell samples. The PNGs match byte for byte and the named cells match at every sample.
   - **Findings 7–13 — CONFIRMED.** The A′ store and load observations, hook arrays, and relation sources agree with the records. The A and B store comparisons appear within their session checks. Independent comparison of the saved NVRAM documents against K2 found identical `E`, equal `M` lengths, and a unique matching key image at offset 1446 in each candidate. Both had nonempty profile differences confined to the unnamed cells and permitted header offsets. Only A differed at offset 4.
   - **Findings 14–17 — CONFIRMED.** The sealed identity shows the reset witness at 5 on `pao-rs-row` and 2 after Yes, matching the fresh value. The cells and mirror were preserved, the AF-ON edge passed, and A′ reopened.
   - **Findings 18–25 — CONFIRMED.** The five seeks reached `2.AF` in 20, 20, 25, 20, and 20 presses. All 20 save checkpoints passed. The corruption flip changed the first word from 42767 to 42766 and preserved the named words. The reopen recorded `decoded: false` and matched the fresh fallback. Profile B’s availability, store, restoration, and live-state checks passed. The sealed C1 witness was 5, then 10, then 5 after recall, with the profile preserved.
   - **Findings 26–27 — CONFIRMED.** All six reproduction logs have the reported row counts and zero active or failing rows. The display refresh files match their identity counterparts, and persist matches all twelve identity NVRAM and seed hashes. Both writer-call checks passed.
   - **Report §§7 and 10 — CONFIRMED as descriptions of the compact logs.** The sealed identity supplies full states omitted by those logs, and the NVRAM documents supply the byte differences. The report leaves out available observed values that brief §3 explicitly requests.
   - **Report §12 — SUPPORTED-NOT-INDEPENDENT for the complete command history.** The launcher records, directory timestamps, harvest, and isolation audit support one launch per authorized tag and no additional tag. The report discloses an inline evidence-hashing command after the launches. The available runner summary is not a complete process trace.
   - **Run-11 decision — CONFIRMED for the tested emulator paths.** The stock-control comparisons, saved-NVRAM reopens, reset, C1, corruption fallback, and sampled art route support closure of the T15 emulator stage. “Every result reproduces” applies to the six reproduction plans and their checked observations. The run-4 comparator ran in identity.

5. **Contradictions with established findings:** None. The reset agrees with T15f and the owner decision. The art result falls within the boundary documented in the owner’s art decision and the v28 code decision.

6. **Alternative explanations** not excluded by the evidence. The art trace leaves open writes between samples and the effects of entering the native type-3 cursor editors. General ownership of the unnamed cells remains unresolved under T2b and PROJECT-STATE Q7. The tested corruption case was a single bit flip. The run leaves hardware behavior, C2–C4, settings save/load, and external backups open.

7. **Scope and safety:** The isolation audit records zero violations, and the coordinator records unchanged workspace and inputs. No evidence shows writes beyond the allowed run outputs and reports or changes to the pinned OM-Emu checkout. The run loaded the existing emulator overlay and produced no hardware image. The owner’s cursor-editor boundary remains a prerequisite for hardware use. This review used read-only inspection and hash computation, with no emulator or test execution.

8. **Required corrections** and **optional improvements**.

   **Required corrections**

   1. Complete `work/result.md` under brief §3 using the sealed identity, session hooks, and NVRAM documents. Include the requested A′ profile and cells, live-state comparisons against K2, load and reopen mirror observations, reset witness values, corruption result, B restoration values, and the observed A/B store-difference offsets. Report the store comparisons as session checks and identify the independently computed byte differences as such. The existing evidence is sufficient.

   **Optional improvements:** In the run-11 decision, qualify “Every result reproduces” as the observations checked by the six reproduction plans, and carry forward the unresolved unnamed-cell ownership and lifecycle items alongside the art boundary.