# T13d review (Codex Sol, read-only)

1. **Verdict:** ACCEPT — **ACCEPT-CODE**.

   V12 is ready for a fourth six-process run-only stage. This accepts the code, not completed display proof.

2. **Baseline checked:** Read `TASK.md`, `review-brief.md`, `brief.md`, `templates/review.md` and `work/result.md` completely.

   Reviewed the nine v12 modules, their changes from v11, accepted T12 hook and recorder sources, OM-Emu’s `hle.mjs` and `MenuLab.observe`, freeze, manifest, retained outputs, and `j-final` and `j-try1` evidence.

   Research sections read: `audit/decision-run3.md`; T13h decision’s six corrections, “Established” and “What follows”; the owner’s “Record, don’t fail” decision; previous v11 review; T13c accepted findings and carried constraints; the owner’s actual-time deadline decision. Superseded directories were not accessed.

3. **Hash verification:** Using zero-based manifest indices:

   - `inputs[0]` through `inputs[407]`: each **MATCH**.
   - `sources[0]` through `sources[108]`: each **MATCH**.
   - `outputs[0]` through `outputs[882]`: each **MATCH**.
   - `brief_sha256`, `result_sha256`, `freeze_sha256`: each **MATCH**.

   All **1,400 manifest file entries** match. Every declared length matches. No current `work/out/` file is omitted.

   External freeze digest **MATCH**: `28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb`.

   All **517 frozen files** match hashes and lengths. Each frozen directory contains exactly its listed files.

   Both retained test runs’ **109 source fingerprints** match submitted and scratch copies. Both fixture fingerprints match. The four unchanged modules named in the byte-identity claim match T12.

4. **Claim-by-claim:**

   - **Change 1 — CONFIRMED.** The hook replaces the shared `h.finish` wrapper with a local getter-only `fin()`. All nine known-return sites record once before calling the original finish method. Passthrough recording, one-shot return hooks and explicit display substitutions remain unchanged. Setter and library-stub finishes no longer enter getter recording. Independent text normalization against T12 confirms no other hook change.
   - **Change 2 — CONFIRMED.** `refresh_v5` adds only the declared category `frame`, apart from its explanatory header. Window closure, stamping, null-return and orphan checks remain intact.
   - **Change 3 — CONFIRMED.** `real_v9` selects the new hook and recorder. Assertion reads retain category `assert`; other edge-phase getter calls receive `frame`. `noteGetter()` gives an open refresh window precedence, so in-window calls remain categorized as `refresh`. Sentinel separation, passive sampling and actual-time deadline handling are unchanged.
   - **Change 4 — CONFIRMED.** The parent accepts returned `frame` rows, requires the v12 real modules and rejects the named previous modules and fakes. Its window, orphan and null-return checks remain unchanged. Refused hooks, invalid samples and instrumentation failures still stop the child; the parent rejects its nonzero exit and failed completion. Those failures are not independently reconstructed by `checkRefreshFile()`.
   - **Change 5 — CONFIRMED.** `exec_v6` changes only the header and recorder-rule label.
   - **Change 6 — CONFIRMED.** Launcher, child, executor, freeze maker and tests consistently select the v12 cascade. No core relation change was identified.
   - **Change 7 — CONFIRMED within the controlled model.** The lab shares one HLE object across getter hooks and stub finishes. This matches the relevant OM-Emu mechanism: `_loop1()` invokes `stub(this, result)`, and library stubs call that object’s `finish()`.

   - **Validation 1 — CONFIRMED for test logic.** The same scenario exercises v12 and v11. It checks that v12 retains the firmware return and exactly one known-return record, installs no return hook for that known answer, and excludes the stub. The v11 comparison must produce the false null-return stub record.
   - **Validation 2 — CONFIRMED for test logic.** Assertions distinguish returned `frame` calls, missing returns, assertion categorization and uncategorized calls.
   - **Validation 3 — CONFIRMED for test logic.** Parent fixtures check acceptance of returned `frame` rows and rejection of null returns, orphans and undeclared categories.
   - **Validation 4 — CONFIRMED.** The normalization removes bounded instrumentation blocks, requires nine finish replacements and compares the remaining complete text. I independently reproduced both normalized equalities against T12.
   - **Validation 5 — CONFIRMED for test logic.** Assertions check rejection of each named v11 load and require each new real module.
   - **60/60 tests in both retained runs — SUPPORTED-NOT-INDEPENDENT.** Both result files report 60 passes and zero failures. The shared-finish test reports two v12 records versus three v11 records, with `null-outside` in v11. Tests were not rerun.
   - **Six fake launches and real-proof refusal — SUPPORTED-NOT-INDEPENDENT.** Retained exit records consistently show `ok:true`, `valid:false` for all six fake plans. Real proof is refused with `identity mode fake != real`.
   - **Run-3 counts and diagnosis — SUPPORTED-NOT-INDEPENDENT.** The operative narrative agrees with the accepted T13h decision. Static HLE source supports the shared-finish causal explanation; this review did not recount the archived run.
   - **Limits — CONFIRMED.** The fake cascade does not exercise the new real recorder mechanism. Historical numbered claims remain historical and do not establish current counts or successful real execution.

5. **Contradictions with established findings:** None in the operative v12 changes.

   The hook correction follows T13h, “What follows.” The category relaxation follows the owner’s “Record, don’t fail” decision. Sentinel handling remains consistent with T13c, “Accepted,” finding 3. Actual-time deadline enforcement remains consistent with the owner’s “Judge real times” decision.

6. **Alternative explanations** not excluded by the evidence.

   Controlled tests do not establish native display execution or successful completion of all four display sessions. Further return-site collisions, missing returns, invalid composites, reproduction differences or actual-time deadline failures may still occur. The stock K1 session has yet to establish whether its firmware exhibits comparable outside-window reads.

7. **Scope and safety:** This review made no writes and ran no tests, launcher, freeze maker or OM-Emu. Inspection and hashing used read-only commands.

   No new emulator-source change, installable-image construction or hardware recommendation was identified. Inherited image preparation remains in-memory and emulator-only.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections: none.

   Optional improvements: add direct parent regression cases for refused-return records and child failures caused by invalid samples or instrumentation errors; correct the inherited historical “invariant” comment and stale test comment naming `refresh_v4`.

   The fourth-run brief should use `launch_v12`, the verified digest and fresh `t13d4-*` tags, retain six-process order and first-failure stopping, carry forward actual-time deadline reporting, and require reporting `frame` calls including AF target/display reads.