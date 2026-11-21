# T13d review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS — **ACCEPT-CODE-WITH-CHANGES**.

   The two principal v4 defects are corrected in the implementation. Before the six-process stage, preserve hook registration options and complete the missing accepted-hook regression coverage.

2. **Baseline checked:** Read `TASK.md`, `review-brief.md`, `brief.md`, `templates/review.md`, `work/result.md`, and the manifest.

   Read all six contextual audit documents, T13 `design_v2.md` §§0–9, and T13b’s promoted README and code/run reviews. Inspected the six new modules, their predecessor differences, affected reused modules, freeze, retained test results, fingerprints, fake completions, and refusal evidence.

   Independently checked the relevant OM-Emu compositor, diagnostic, debugger-read, observer, hook, trampoline, and patch-audit implementations. Compared core construction with T13b and display preparation with T9d.

3. **Hash verification:** Using zero-based manifest indices:

   - `inputs[0]` through `inputs[407]`: each **MATCH**.
   - `sources[0]` through `sources[63]`: each **MATCH**.
   - `outputs[0]` through `outputs[473]`: each **MATCH**.
   - `brief_sha256`, `result_sha256`, and `freeze_sha256`: each **MATCH**.

   All **946 manifest file entries** match their hashes and declared lengths. All **472 frozen files** match; the four frozen directories contain exactly their listed files.

   External freeze digest **MATCH**:

   `fa0365f2a15bca7e3ded6bb7402a4a2d7be30fb01e6179a6a1465eb52a973102`

   All **58 declared reused files** match T13. All **64 test-source fingerprints** match submitted files and retained scratch copies. Both fixture fingerprints match, and the two retained test-result copies are identical.

4. **Claim-by-claim:**

   - **Item 1 — CONFIRMED / SUPPORTED-NOT-INDEPENDENT:** task, scope, historical rejection, and accepted preparation changes agree with the contextual records. Historical execution was not repeated.

   - **Item 2.1 — CONFIRMED:** `real_v4.mjs:117–140` calls device `tables()` and the selected compositor, then debugger reads and host pixel analysis. This path does not advance execution. Time remains fixed during sampling. Both diagnostic totals are restored on normal return, including returned invalid status/error cases. The validity check rejects nonzero status and new errors other than `PAL_UNWRITTEN`; invalid observer samples fail the recorder check. Boundary shots remain outside the sampling callback.

   - **Item 2.2 — CONFIRMED for getter separation, with an additional wrapper defect:** sentinel classification precedes the accepted handler’s recording and return-hook branch. Disabling `onGetter` at entry also covers its dynamically consulted `finish` wrapper. Recorder-only sentinel entries are skipped. Non-sentinel entries remain eligible during assertion and advancing screen reads; `assertRead` changes category only.

     However, `real_v4.mjs:171` replaces `l.hook` with a three-argument wrapper. `MenuLab.observe` calls `this.hook(address, callback, name, pass)`, while `HLE.hook` defaults omitted `pass` to **false** (`menu.mjs:265`, `hle.mjs:96`). Consequently, newly registered display observers lose their accepted pass-through classification. That classification controls patch-hook exemption and debugger probe handling. This does not establish an inevitable failure on the current overlay, but it is an unintended semantic change.

   - **Item 2.3 — CONFIRMED as static behavior preservation:** T8d/zone operations, waits, payloads, construction order, pose installation, and hook selection remain consistent with T13b. The new wrappers are display-only. No core behavior change was identified.

   - **Item 2.4 — CONFIRMED:** the unchanged plan defines nine identity sessions, core proof, and four display plans. Display preparation retains the reviewed 250/150 ms waits, setup-frame removal, and post-plant/post-seed installation.

   - **Item 3 — CONFIRMED / SUPPORTED-NOT-INDEPENDENT, with OVERSTATED test coverage:** retained records report **50/50 PASS** on matching fingerprints. Six fake launches report `ok:true`, `valid:false`: identity **436 operations / 1862 relations**, proof **324 reproduced**, displays **30/30/29/23**. Real proof with fake identity is refused.

     The new tests exercise adapter logic with stand-ins. They do **not** establish that sentinel reads are answered by the accepted hook: `hookDeps` neither calls `finish` nor performs passthrough, and its `refresh()` is empty (`test_v6.mjs:720–742`). The assertion-read test injects handler calls rather than exercising advancing `ctx.screen()`. The claimed in-window test invokes `sampleNow()` directly with a recorder stand-in, without opening an actual refresh window. Thus the previously required accepted-hook link-refresh regression remains incomplete.

   - **Item 4 — CONFIRMED as limitations:** real display behavior remains unproved; stand-ins do not validate compositor output. Persistent note suppression and the carried deadline/reference qualifications remain relevant.

   - **Item 5 — CONFIRMED as proposed workflow; readiness conditional:** the six-process sequence and supplied digest are consistent. Complete the corrections below before launching it.

5. **Contradictions with established findings**:

   The test-coverage wording exceeds what the tests demonstrate and does not complete `audit/t13-v4-code-reject.md` §8 correction 3’s accepted-hook link-refresh requirement.

   The principal implementation now agrees with T13c decision’s accepted passive path and entry-time discriminator, and addresses the earlier rejection’s §4 execution/suppression findings.

6. **Alternative explanations** not excluded by the evidence.

   Fake success cannot establish real compositor validity, display timing, process determinism, or complete resolution of the historical sentinel trap.

   Passive and boundary samples can differ when advancement changes consumed state, including palettes and their written flags. Diagnostic totals are restored, but persistent note suppression and other audited diagnostic/cache mutations remain.

7. **Scope and safety:** This review made no writes and ran no tests, launcher, freeze maker, OM-Emu, Ghidra, or Node process.

   Reviewed output destinations remain under `work/`. Frozen emulator files match the submitted baseline. Inherited image construction is in-memory and emulator-only; no new installable-image construction, hardware recommendation, or unapproved emulator change was identified.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections:

   1. Preserve trailing registration arguments, particularly `pass`, through the display `hook` wrapper and observer wrapper. Add a regression using the actual `MenuLab.observe` registration behavior.
   2. Exercise the accepted `afon_hooks_v7` getter handler and `refresh()` with a controlled simulator: verify sentinel passthrough and substituted answers, no sentinel records/hooks, firmware return completion, and firmware recording during an advancing assertion read. Use the actual recorder to verify an opened, stamped, closed window.
   3. Version affected files, rerun validation, and regenerate fingerprints, freeze, manifest, external digest, and accurately scoped result claims before the run-only stage.

   Optional improvements: restore diagnostic totals in `finally`; persist `invalidSamples` and `harnessGetters`, which the unchanged executor currently omits from refresh JSONL.