# T15b review (Codex Sol, read-only)

1. **Verdict:** REJECT

   The central leak identification is supported. However, six observation processes were started against the explicit five-process limit. The proposed restore also needs a precise exit-only condition before its stated editor behavior and risk assessment are justified.

2. **Baseline checked:** `TASK.md`, `review-brief.md`, `brief.md`, `templates/review.md`, `work/result.md`, all three scripts, the manifest, and the retained output records.

   Research checked: T15 `decision-run1.md`, retained identity log and candidate/K2 session and NVRAM records; harness v14 routing, layout, operation delivery, persistence and restore code; `AFON-MENU-RESEARCH.md` bank-header section, AF target mappings and T8c/T10/T9c findings; T3b accessor descriptions; T3d `exp-k4-d1-summary.txt`; setter disassembly; relevant OM-Emu hook and register-reset implementations. Also checked the isolation audit and original terminal captures.

   No emulator, submitted script, test or Ghidra analysis was run. Independent checks used file reads, hashing, byte decoding and record comparisons.

3. **Hash verification:** All 103 manifest file entries—100 distinct files—MATCH in SHA-256 and byte length. The following grouped notation identifies every checked entry.

   - **MATCH — inputs:** `brief.md`; `inputs/00_0100_50000020.decoded.bin`; `inputs/02_0106_458c0020.decoded.bin`.
   - **MATCH — retained inputs**, under `ref/tasks/T15-afon-persistence-stage/run-20261125-142809/work/out/t15r1-identity/`: `nvram-p-a-save.json`, `nvram-p-k2-save.json`, `session-p-a-save.jsonl`, `session-p-k2-save.jsonl`.
   - **MATCH — sources:** `ref/tasks/T15-afon-persistence-stage/decision-run1.md`.
   - **MATCH — harness sources**, under that retained run’s `work/harness/`: `afon_hooks_v10.mjs`, `plan_v4.mjs`, `real_v11.mjs`, `session_v4.mjs`, `state_v1.mjs`.
   - **MATCH — research sources:** `ref/analysis/button-af/AFON-MENU-RESEARCH.md`; `ref/tasks/T9b-afon-display-coordinate-path/run-20261119-153249/work/out/disasm-setter-b1.txt`; `ref/tasks/T3b-afon-target-editor/run-20261119-063452/work/out/stock-target-screen.md`.
   - **MATCH — source and output entries:** `work/scripts/layout_retained.mjs`, `work/scripts/observe.mjs`, `work/scripts/make-manifest.mjs`. Each appears in both manifest collections.
   - **MATCH — command outputs:** every combination of prefixes `00`, `01`, `02`, `03`, `04`, `05`, `06` and suffixes `-command.txt`, `-exit.txt`, `-stderr.txt`, `-stdout.txt` under `work/out/cmd/`—28 entries.
   - **MATCH — main outputs:** `work/result.md`; `work/out/layout-retained.json`, `layout-ui.json`, `leak-trace.md`, `offset4.md`.
   - **MATCH — observation records:** in each of `work/out/obs-p-a-save/`, `obs-p-a-save-divergent/`, `obs-p-a-save-r2/`, and `obs-p-a-save-r3/`: `calls.jsonl`, `hits.jsonl`, `samples.jsonl`, `session-p-a-save.jsonl`, `summary.json`.
   - **MATCH — K2 records**, under `work/out/obs-p-k2-save/`: `calls.jsonl`, `hits.jsonl`, `samples.jsonl`, `session-p-k2-save.jsonl`, `summary.json`.
   - **MATCH — screenshots**, under `work/out/obs-p-a-save/`, with prefix `p-a-save-pas-` and extension `.png`: `af-down`, `af-up`, `back-shoot`, `base`, `e-ok`, `e-open`, `e-up`, `enter-exif6`, `enter-land`, `l-af-down`, `l-af-up`, `p-af-down`, `p-af-up`, `p-menu`, `p-up`, `pose-exif6`, `pose-land`, `pre-l-s1-down`, `pre-l-s1-up`, `pre-p-s1-down`, `pre-p-s1-up`, `pre-s1-down`, `pre-s1-up`.

   Manifest `brief_sha256`: **MATCH**. Manifest `tool_versions.node_exe_sha256`: **MATCH**.

4. **Claim-by-claim:**

   - **§6.1 — CONFIRMED.** Independently walked the firmware registration records: `0x8b54` has 2300 dwords at `0x62952724`. The two offsets resolve to indexes 1338 and 1648 at the reported addresses. Independently decoded retained M values: candidate 292/409, K2 526/526. UI mappings agree.
   - **§6.2 — CONFIRMED.** `state_v1.mjs` excludes `0x8b54`. Its captured `0x5962` cells occupy a different address range. Retained identity record `pas-live` passed; retained M confirms the relevant packed position cells remain 526.
   - **§6.3 — CONFIRMED as a record audit.** Candidate hits 12–13 and setter entry 50 agree on operation, value, key/index and MODE 1. Firmware bytes and disassembly confirm stores at `0x60063519`/`0x6006351b`; the recorded setter-entry return is `0x6041987e`. Samples preserve 292 through save. No independent emulator reproduction.
   - **§6.4 — CONFIRMED as a record audit.** Hits 14–15 and setter entry 67 establish the corresponding 409 write during `pas-p-up-down`, MODE 1. The earlier landscape 409 write is also recorded.
   - **§6.5 — CONFIRMED.** Entries 54 and 71 show the property setter calls. Static routing confirms MODE 1 sends these LAYOUT writes to the mirror and finishes without executing the native setter body.
   - **§6.6 — SUPPORTED-NOT-INDEPENDENT.** Entries 93 and 99 show setter requests for index 1646 with 409 then 526. Native passthrough and setter disassembly support actual writes; retained M independently confirms final 526. This cell was not watched, as the result acknowledges.
   - **§6.7 — CONFIRMED.** The restored ranges exclude both leaked dwords, and `0x8b54` is absent from LAYOUT. The object restore writes a 16-byte record whose first halfword is replaced; describing only the halfword omits that implementation detail without changing the exclusion conclusion.
   - **§6.8 — CONFIRMED as a record audit.** Header documentation, independently checked firmware bytes, candidate hits 9/16/17 and K2 hits 9/10 agree. Generation changes are 1→2→3 versus 1→2 at the reported operations.
   - **§6.9 — CONFIRMED at the stated INFERRED class.** The extra increment aligns with the middle M save and return to shooting. Setter disassembly establishes dirty marking. The trace does not identify the last dirtying write, which the result correctly leaves uncertain.
   - **§6.10 — CONFIRMED as an INFERRED recommendation.** Generation explains offset 4, and changed profile cells provide a separate reason for dirtying the bank after position restoration. Allowing offset 4 remains a proposed acceptance-rule amendment, not an existing allowance.

   Other numbered sections:
   - **§§1–5, 7 and 9 — CONFIRMED where independently checkable.** Script contents, files, hashes and retained records support the reported baseline and principal evidence.
   - **§8 — CONFIRMED with a boundary.** The faithful candidate and K2 behavioral session rows exactly match their retained counterparts after excluding helper-hash rows. `summary.ok` establishes successful trace execution; this observer does not rerun the identity relation checks.
   - **§10 — WRONG in one detail.** The faithful trace retains seven getters of `0x8b54[1338]`, including two at MODE 1—not ten.
   - **§11 — OVERSTATED.** Restore and mirror-routing are plausible descriptions, but preservation of editor reads requires an explicit exit-only guard for the new restoration. Accepted-session risk remains INFERRED and untested.
   - **§12 — CONFIRMED.** Six starts occurred, including the failed import; five reached emulator sessions. The process-limit deviation is accurately disclosed.

5. **Contradictions with established findings:** No contradiction in the key identification, writer mechanism or saved-index mapping.

   The offset-4 recommendation changes the existing comparison rule: T15 `decision-run1.md`, “Where it stopped: the store comparison,” expressly lists offset 4 as disallowed. `AFON-MENU-RESEARCH.md`, “T8c/T10/T9c round 1 findings,” describes the earlier allowance as checksum offsets 2–3 plus unnamed profile cells. The new evidence supports reconsideration, but does not itself amend that rule.

6. **Alternative explanations** not excluded by the evidence:

   - Either working-copy writes or profile writes may have been the last setter to mark the bank dirty before the middle save.
   - Setter entries for index 1646 do not independently observe its stores.
   - Matching unmodified profile images and writer records does not establish that either proposed fix preserves all nine accepted sessions.
   - The captured `chain` arrays contain MDR and raw stack words, including arguments; they are not complete unwound return chains.

7. **Scope and safety:** The isolation audit reports zero violations, with workspace and inputs unchanged. The audited OM-Emu diff, normalized to LF, hashes to the recorded initial diff hash; its four modified files were baseline changes.

   The final observation script adds log-only watches and forwards the existing getter/setter handlers without changing their answers. Its explicit file writes remain under `work/`. The retained harness applies the existing emulator overlay; no new deployable firmware image or hardware recommendation appears.

   Original terminal records independently confirm six distinct observation-process starts and exit codes. Command captures 01–06 exactly match those terminal bodies. They are real **merged-console** captures; separate stdout/stderr provenance cannot be recovered from their later classification by `make-manifest.mjs`.

   The five-process limit was exceeded. The import failure has no stated exemption in brief §0.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections:

   1. Treat the six-start run as procedurally noncompliant. The existing disclosure is accurate; relabeling the failed import cannot establish compliance with the five-process cap.
   2. Specify that the newly added working-copy restoration occurs only on exit, with both address aliases restored. `afon_hooks_v10.mjs:497–498` also calls `restoreLeaks` during `copy-while-flag` and after leave; adding unconditional writes there would not justify the claim that editor getters retain edited values throughout MODE 1.
   3. Label proposed-fix behavior and accepted-session risk as INFERRED and untested. Include the effect on subsequent working-copy reads and pose-copy behavior.
   4. Correct §10’s getter count to seven total, two at MODE 1.
   5. Present offset 4 as a recommended amendment to the existing allowance, pending the separate acceptance decision.

   Optional improvements: retain original merged terminal captures in the evidence bundle; hash the cited T3d summary and setting-name source; distinguish raw stack snapshots from unwound return chains.