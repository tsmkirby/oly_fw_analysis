# T13g review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS

2. **Baseline checked:** `TASK.md`, `review-brief.md`, all of `brief.md`, `audit/previous-review.md`, both result versions, the manifest, observation/support scripts, retained traces and command records.

   Research checked: T13f decision corrections 1–3 and owner decision; T13f result §6 and e8–e9 trace; T13d run-2 decision; accepted harness plan, executor, gate, adapter and combined-hook predicates; converter and record-copy listings. Independently checked firmware bytes, the converter table, OM-Emu hook/watch/register semantics, and isolation audit records.

   **Fidelity confirmed first:** processes 04–06 pass the declared size/kind/link values using `gate.perform(op, value)`. Their e8 after-state has live sizes **1,1**, half buffer **`[14,2,2,0,1,0,1,0,0,0]`**, owner **2**, and consumer **`[17,2,3,0,3,0,3,0,0,0]`**, matching T13d run 2. V1 was not faithful; v2 faithfully reproduces the relevant setup and defect. These custom observation drivers do not constitute an acceptance run.

   No observation script, emulator, harness or Ghidra process was run during this review.

3. **Hash verification:** All **134 manifest file entries MATCH**: six inputs, five sources and 123 outputs. All **123 output byte counts MATCH**. The separate `brief_sha256` field MATCHES. No unlisted work files were found, excluding the manifest itself.

   Each file in these explicitly defined sets was recomputed individually:

   - **MATCH — inputs:** `brief.md`; `inputs/00_0100_50000020.decoded.bin`; T6 `overlay-changed-bytes.csv`; T13f `decision.md`; T13d `decision-run2.md`; T14 `converter.txt`, at their manifest paths.
   - **MATCH — sources:** `afon_hooks_v7.mjs`, `predicates_v3.mjs`, `plan_v2.mjs`, `exec_v3.mjs`, `gate_v3.mjs`, under the accepted T13d harness directory.
   - **MATCH — `work/out/cmd/`:** each of `01`, `02`, `03` with each suffix `.cmd.txt`, `.err`, `.exit`, `.out`.
   - **MATCH — `work/out/`:** `e9-store-trace.md`, `e9-store-trace-v2.md`, `readers.md`, `readers-v2.md`.
   - **MATCH — `work/out/obs/`:** `extract.txt`, `patched-dump.txt`, `progress-src.txt`, `progress.txt`, `source-summary.txt`, `source.json`, `static-chain.txt`, `summary.json`, `trace.json`.
   - **MATCH — `work/out/session-src/`:** `session-disp-seed-a.jsonl` and each `disp-seed-a-seed-a-eN.png` for N=0–9.
   - **MATCH — `work/out/session/`:** `session-disp-seed-a.jsonl` and each `disp-seed-a-seed-a-eN.png` for N=0–10.
   - **MATCH — `work/out/v2/cmd/`:** each of `04`, `05`, `06` with each suffix `.cmd.txt`, `.err`, `.exit`, `.out`, `.shell-exit`.
   - **MATCH — `work/out/v2/`:** `digest.txt`, `fidelity.json`, `getter-rows.txt`, `getters.json`, `jumptable.txt`, `progress-fid.txt`, `progress-get.txt`, `progress-trace.txt`, `trace.json`.
   - **MATCH — `work/out/v2/session-fid/`:** `session-disp-seed-a.jsonl` and each `disp-seed-a-seed-a-eN.png` for N=0–8.
   - **MATCH — each of `work/out/v2/session-get/` and `session-trace/`:** `session-disp-seed-a.jsonl` and each `disp-seed-a-seed-a-eN.png` for N=0–10.
   - **MATCH — `work/`:** `result.md`, `result-v2.md`.
   - **MATCH — `work/scripts/`:** `dump-patched.mjs`, `extract-trace.mjs`, `lib-drive-v2.mjs`, `obs-e9.mjs`, `obs-fidelity-v2.mjs`, `obs-getters-v2.mjs`, `obs-source.mjs`, `obs-trace-v2.mjs`, `print-getters-v2.mjs`, `static-chain.mjs`, `static-table-v2.mjs`, `summarize-source.mjs`, `summarize-v2.mjs`, `write-manifest-v2.mjs`, `write-manifest.mjs`.

4. **Claim-by-claim:**

   V2 §6 findings, which supersede v1:

   - **1 — CONFIRMED.** The v1 drivers omit the setter value; accepted executor/gate sources establish why the plants became zero.
   - **2 — CONFIRMED.** All three v2 processes retain the required e8 live, half-buffer, owner and consumer values.
   - **3 — CONFIRMED.** E9 changes consumer sizes 3→1 while owner remains 2 and live/half-buffer/mirror values remain unchanged. Source predicates and retained writer records support no e9 `applyWriter`.
   - **4 — CONFIRMED.** Raw watch records identify `0x60903e70` and `0x60903e76`, storing halfword 1 at instruction counts 49872 and 49874. Independently checked opcodes are `movhu D0,(4,A2)` and `movhu D0,(6,A2)`.
   - **5 — CONFIRMED as STATIC reconstruction.** Call instructions support the copy/accessor/reconcile chain. Captured stack words support it without establishing a complete unwind.
   - **6 — CONFIRMED.** The accessor’s enabled, owner and pointer tests agree with the listing. The enabled-test outcome is appropriately labelled INFERRED.
   - **7 — CONFIRMED.** Process 06 records e9 `0x99a1[0]`, return `0x60a8f71c`, hook answer 2 at count 49588. Process 05 records converter input 2, returned stack sizes 1,1, staging stores, profile stores and consumer stores.
   - **8 — CONFIRMED for the retained phase-tagged records.** The two e9 size returns are passthrough answers 1 at `0x609b3c99` and `0x609b3caa`; neither supplies the later converter output.
   - **9 — CONFIRMED STATIC mechanism; supported INFERRED provenance.** Independently reconstructed table index 2 is `0x609b3eef`; its immediate-producing arm contains no size getter. Observed input, surviving A1 and stack output support the stated provenance.
   - **10 — CONFIRMED.** The writer arm requires entry into owner 2; the display substitution targets another call site; the converter size-getter predicate cannot intercept this immediate arm. `RET_ZONE` does supply the selecting answer.
   - **11 — CONFIRMED.** Raw records contain 19 size-overlapping reads, with no dropped reads. E9’s compare sees 3; later reads see 1; e10’s compares see 1.
   - **12 — SUPPORTED-NOT-INDEPENDENT as the stated inference.** Settings/reconcile roles are plausible from the code and stacks. Focusing hardware or AF-area setup is not demonstrated. The unlisted reader mnemonics remain explicitly unconfirmed.
   - **13 — SUPPORTED-NOT-INDEPENDENT as an unimplemented intervention.** Overwriting caller SP+5/+6 at `BACK_CONV`, guarded by owner, valid mirror sizes and selected arm, addresses the traced mechanism. D2/D3 are restored registers. The fallback and session distinctions are correct. No successful fix or regression outcome has been observed.

   Other numbered sections:

   - **§§1–5, 7–9 — CONFIRMED with stated limits.** Three new observation processes are retained, within the four-process allowance. Their exit codes are zero and stderr files are empty. Store and coverage conclusions now apply to the faithful setup.
   - **§10 — SUPPORTED-NOT-INDEPENDENT.** Separate-process provenance is acknowledged; no complete execution trace or ultimate reader purpose is claimed.
   - **§11 — SUPPORTED-NOT-INDEPENDENT.** Appropriate proposal for later implementation and validation.
   - **§12 — WRONG in one process detail and incomplete in scope/completeness reporting.** Process 04 stops after e8, despite “each through e10.” Process-03 watch expansion is still absent from the amended deviations. Missing ancillary command records also affect v2 helpers, not only v1.

   V1’s erroneous getter attribution, profile-restoration uncertainty, focusing-role implication and original fix wording are superseded rather than independently rehabilitated.

5. **Contradictions with established findings** (cite document §):

   None in the corrected store, coverage or reader conclusions. V2 agrees with T13f decision correction 1 and owner decision, T13f result §6.1/§6.7, and T13d run-2 decision “Where it stopped.”

   V1’s zero-valued setup differed from the accepted harness. That difference did not invalidate its recorded store PCs or static coverage mechanism; v2 now confirms those conclusions dynamically in the accepted setup.

6. **Alternative explanations** not excluded by the evidence:

   The observed readers’ ultimate AF-control consequences remain unknown. Watchpoints exclude debugger/device accesses and unwatched aliases, so the records are not a complete memory-access history. Getter and store evidence comes from separate processes; matching phases and instruction counts support their correspondence.

   These limits do not provide a competing explanation for the demonstrated immediate→staging→profile→consumer path. The proposed override’s release behavior and effects on other hooked sessions remain untested.

7. **Scope and safety:** No new OM-Emu or harness modification is evidenced. The isolation audit reports zero violations and zero allowed changes; the normalized retained OM-Emu diff matches the initial diff hash. Its four local modifications predate this work.

   Observation wrappers preserve callback results and registration flags; memory watches are non-stopping. No added hook answer or firmware-memory intervention was found in the observation scripts. Outputs target `work/`; image construction uses the accepted in-memory overlay, with static scripts modifying private buffers only. No deployable image or hardware recommendation was found.

   Process 03 and process 05 expand watches beyond the expressly named consumer range. These are observation-only scope expansions requiring accurate documentation.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Status of the previous five required corrections:

   1. **DONE — Fidelity.** V1’s omitted argument and affected plants are identified; v1 dynamic conclusions are limited; faithful v2 evidence replaces them.
   2. **DONE — Getter attribution.** Process 06 supplies phase-tagged entries/returns and instruction counts. Unsupported v1 e9 counts are withdrawn, and immediate provenance is labelled STATIC/INFERRED.
   3. **DONE — Snapshot error.** The mirror-address mistake is explained; profile-restoration uncertainty and cached-alias follow-up are withdrawn.
   4. **DONE — Concrete fix description.** Stack outputs, guard, fallback, release/other-zone risks and hooked/unhooked sessions are specified. This remains a proposal requiring validation.
   5. **NOT DONE — Documentation remainder.** Reader conclusions are corrected, but the requested deviation/completeness amendment remains incomplete.

   Required corrections:

   1. Amend `result-v2.md` §12 to identify process 03’s observation-only watches: `0xa031edc0`–`0xa031ee1f` and `0xa031ed00`–`0xa031ed1f`. State that ancillary command/stdout/stderr/exit records are missing for helper invocations in both rounds; distinguish asserted exits from retained process records.
   2. Replace “each through e10” with “04 through e8; 05 and 06 through e10.”
   3. Correct the fix paragraph’s load addresses: SP+5/+6 are loaded at `0x60a8f72c`/`0x60a8f732`; `0x60a8f72f`/`0x60a8f735` are the staging stores.

   Optional improvements: explicitly describe e10’s expected guarded behavior. Before implementation, resolve hook registration/audit treatment: an output-writing callback cannot retain the current observer’s `pass=true` classification (`hle.mjs` hook contract; `patchaudit.mjs` hook rule).