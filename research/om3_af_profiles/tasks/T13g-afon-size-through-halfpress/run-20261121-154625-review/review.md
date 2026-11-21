# T13g review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS

2. **Baseline checked:** `TASK.md`, `review-brief.md`, all of `brief.md`, `work/result.md`, the manifest, all seven observation/support scripts, and retained output records. Research baseline: T13f decision corrections 1–3 and owner decision; T13f result §§6–12 and complete e8–e9 trace; T13d run-2 decision; accepted harness plan, executor, gate, adapter, session, predicates and relevant combined-hook bodies; stock converter and record-copy listings; T6 overlay. Checked OM-Emu watchpoint, observer and hook semantics, firmware bytes at the stores/converter, the converter jump-table entry, and isolation audit records. No observation script, emulator, harness or Ghidra process was run during this review.

3. **Hash verification:** All 63 manifest file entries MATCH; all 54 output byte counts MATCH. The separate `brief_sha256` field also MATCHES. No output/script inventory omissions were found.

   Input entries, each recomputed:

   - MATCH — `brief.md`
   - MATCH — `inputs/00_0100_50000020.decoded.bin`
   - MATCH — `ref/analysis/button-af/readiness/t6-afon-target-size-position/out/overlay-changed-bytes.csv`
   - MATCH — `ref/tasks/T13f-seed-a-e9-target-diagnosis/decision.md`
   - MATCH — `ref/tasks/T13d-display-proof/decision-run2.md`
   - MATCH — `ref/tasks/T14-stock-afon-vs-halfpress/run-20261120-193408/work/out/listings/converter.txt`

   Source entries, each recomputed, under `ref/tasks/T13d-display-proof/run-20261121-104914/work/harness/`:

   - MATCH — `afon_hooks_v7.mjs`
   - MATCH — `predicates_v3.mjs`
   - MATCH — `plan_v2.mjs`

   Output entries, each recomputed:

   - MATCH — `work/out/cmd/01.cmd.txt`
   - MATCH — `work/out/cmd/01.err`
   - MATCH — `work/out/cmd/01.exit`
   - MATCH — `work/out/cmd/01.out`
   - MATCH — `work/out/cmd/02.cmd.txt`
   - MATCH — `work/out/cmd/02.err`
   - MATCH — `work/out/cmd/02.exit`
   - MATCH — `work/out/cmd/02.out`
   - MATCH — `work/out/cmd/03.cmd.txt`
   - MATCH — `work/out/cmd/03.err`
   - MATCH — `work/out/cmd/03.exit`
   - MATCH — `work/out/cmd/03.out`
   - MATCH — `work/out/e9-store-trace.md`
   - MATCH — `work/out/obs/extract.txt`
   - MATCH — `work/out/obs/patched-dump.txt`
   - MATCH — `work/out/obs/progress-src.txt`
   - MATCH — `work/out/obs/progress.txt`
   - MATCH — `work/out/obs/source-summary.txt`
   - MATCH — `work/out/obs/source.json`
   - MATCH — `work/out/obs/static-chain.txt`
   - MATCH — `work/out/obs/summary.json`
   - MATCH — `work/out/obs/trace.json`
   - MATCH — `work/out/readers.md`
   - MATCH — `work/out/session-src/disp-seed-a-seed-a-e0.png`
   - MATCH — `work/out/session-src/disp-seed-a-seed-a-e1.png`
   - MATCH — `work/out/session-src/disp-seed-a-seed-a-e2.png`
   - MATCH — `work/out/session-src/disp-seed-a-seed-a-e3.png`
   - MATCH — `work/out/session-src/disp-seed-a-seed-a-e4.png`
   - MATCH — `work/out/session-src/disp-seed-a-seed-a-e5.png`
   - MATCH — `work/out/session-src/disp-seed-a-seed-a-e6.png`
   - MATCH — `work/out/session-src/disp-seed-a-seed-a-e7.png`
   - MATCH — `work/out/session-src/disp-seed-a-seed-a-e8.png`
   - MATCH — `work/out/session-src/disp-seed-a-seed-a-e9.png`
   - MATCH — `work/out/session-src/session-disp-seed-a.jsonl`
   - MATCH — `work/out/session/disp-seed-a-seed-a-e0.png`
   - MATCH — `work/out/session/disp-seed-a-seed-a-e1.png`
   - MATCH — `work/out/session/disp-seed-a-seed-a-e10.png`
   - MATCH — `work/out/session/disp-seed-a-seed-a-e2.png`
   - MATCH — `work/out/session/disp-seed-a-seed-a-e3.png`
   - MATCH — `work/out/session/disp-seed-a-seed-a-e4.png`
   - MATCH — `work/out/session/disp-seed-a-seed-a-e5.png`
   - MATCH — `work/out/session/disp-seed-a-seed-a-e6.png`
   - MATCH — `work/out/session/disp-seed-a-seed-a-e7.png`
   - MATCH — `work/out/session/disp-seed-a-seed-a-e8.png`
   - MATCH — `work/out/session/disp-seed-a-seed-a-e9.png`
   - MATCH — `work/out/session/session-disp-seed-a.jsonl`
   - MATCH — `work/result.md`
   - MATCH — `work/scripts/dump-patched.mjs`
   - MATCH — `work/scripts/extract-trace.mjs`
   - MATCH — `work/scripts/obs-e9.mjs`
   - MATCH — `work/scripts/obs-source.mjs`
   - MATCH — `work/scripts/static-chain.mjs`
   - MATCH — `work/scripts/summarize-source.mjs`
   - MATCH — `work/scripts/write-manifest.mjs`

4. **Claim-by-claim:**

   - **Finding 1 — CONFIRMED for this recorded run; OVERSTATED as faithful reproduction.** Raw edge captures show owner 2, consumer sizes 3→1, live sizes 0,0 and half-buffer sizes zero. Both drivers omit the value argument: `obs-e9.mjs:417` and `obs-source.mjs:254` call `gate.perform(op)`. The accepted executor passes `gate.perform(op, value)` (`exec_v3.mjs:104–113`); the gate forwards that separate value to setters (`gate_v3.mjs:85`). `setKey` supplies it as A1, and OM-Emu coerces undefined register arguments to zero. Consequently the drivers also miss the declared kind-2 and link-1 plants. Grok’s session did **not** faithfully reproduce the accepted setup.
   - **Finding 2 — CONFIRMED.** Raw e9 watch records name `0x60903e70` and `0x60903e76`, each storing halfword 1, with A0=`0xa031edf0` and A2=`0xa33ca384`. Independently checked firmware bytes agree with the stock listing.
   - **Finding 3 — CONFIRMED as a static reconstruction supported by recorded stack words.** The accessor call returns at `0x60903e5d`; calls at `0x60902a31` and `0x60a8f21f` establish the stated callers. Arbitrary intervening stack words must not be treated as an unwound chain.
   - **Finding 4 — CONFIRMED with a qualification.** The overlay redirects the accessor to `0x60a8f64a`; the observed source pointer is `0xa031edf0`. The accessor also requires enabled byte `0xa031ed06` equal to 1, besides the owner and pointer tests.
   - **Finding 5 — CONFIRMED static mechanism; OVERSTATED observation label.** Jump-table index 2 contains `0x609b3eef`. Its `mov 1,D3` / `mov D3,D2` path contains no size getter. Source watches show 1 copied from staging addresses `0xa031ee84/86` into `0xa031edf4/6`. However, the retained zone-getter row labelled e9 has time `10845833000`, shared by e9-after and e10-before. The converter observer places the e10 conversion at that time; the e9 conversion is at `10228568660`. Thus that retained row does not independently establish the e9 getter answer. The e9 zone-2/immediate provenance is a strong **STATIC + INFERRED** reconstruction.
   - **Finding 6 — OVERSTATED.** No e9 `applyWriter` step is supported by the session log and hook predicate. The claim that exactly two *e9* size calls returned zero relies on the same ambiguous timestamp bucketing. Process 03 captures getter-entry phase but its passthrough `d0After=7633` is the key, not the eventual return. Distinguish recorded calls, static passthrough behavior and inferred answers.
   - **Finding 7 — CONFIRMED statically.** Owner remaining 2 fails `shouldArmWriter`; the display hook intercepts another call site; widening a getter predicate cannot intercept an immediate-producing converter arm. `RET_ZONE` remains an existing substitution path.
   - **Finding 8 — CONFIRMED for retained watch hits.** Six reader PCs appear with the reported addresses and counts. The aggregation preserves first-hit values/stacks only. Membership of `0x609dc357/364` in the same function is inferred in `readers.md`, rather than established by its displayed disassembly.
   - **Finding 9 — SUPPORTED-NOT-INDEPENDENT as an inference.** The builder compares candidate and consumer records within reconcile logic. This supports an AF-target-state role. It does not demonstrate that these bytes configure focusing hardware, AF areas or zones. Absence of display call sites from a short stack is insufficient to prove that distinction. Section 9.9’s “AF-side reader” wording needs this qualification.
   - **Finding 10 — SUPPORTED-NOT-INDEPENDENT as a proposed intervention; OVERSTATED as an established smallest fix.** Replacing the converter’s two output sizes could address this mechanism. A getter-window/predicate extension alone cannot do it: a new output override is needed. Its location, validity fallback and regression scope need the corrections below.

   Other numbered result sections:

   - **§§1–5:** Baseline and file inventory are supported. Three attempted observation invocations, including one preboot import failure, are consistent with retained records; no evidence of exceeding five. Process 01’s empty stdout/stderr leaves its diagnostic only in `progress.txt`. Static/summary command exits are asserted in the manifest without equivalent command-output records.
   - **§§7–8:** Evidence references are useful, subject to the getter attribution corrections. `runZone ok=true` reports callback completion; the custom drivers bypass the executor’s relation judgments.
   - **§9:** Store/coverage advances are supported. A different run with live zeros does not contradict T13f’s corrected statement that T13d’s final sizes *equalled* live/half-buffer values while their source remained untraced.
   - **§10 — WRONG regarding the alleged profile restoration.** `obs-source.mjs:155` adds `0xc0/0xd0/0xe0/0xf0` to a base already equal to `0xa031edc0`. Its labelled `f0` snapshot actually reads `0xa031eeb0`, the mirror. The reported `2,2,255,255,...` therefore does not show a restored profile record or suggest an unseen cached-alias store.
   - **§§11–12:** Review-before-implementation is appropriate. The proposed cached-alias investigation rests on the snapshot-address error. Deviations omit the setup-value bug and the wider process-03 watch ranges.

5. **Contradictions with established findings** (cite document §):

   The assertion of faithful session reproduction conflicts with T13f result §6.7 and `plan_v2.mjs:208`: declared live sizes are 1,1. T13f’s e8–e9 trace anchors retain half buffer `[14,2,2,0,1,0,1,0,0,0]`; this run retains `[14,2,0,0,0,0,0,0,0,0]`.

   This difference does **not** invalidate the observed stores, source pointer or static coverage gap. The immediate-producing arm is independent of live size cells once zone 2 selects it. It does limit transfer of the dynamic diagnosis to T13d’s exact setup and prevents treating the proposed fix as validated there. There is no contradiction with the T13f decision’s correction 1, which explicitly leaves the original source untraced.

6. **Alternative explanations** not excluded by the evidence:

   The incorrect kind/link plants may change paths outside the demonstrated converter/copy sequence. Shared-time edge attribution can assign another edge’s getter calls to e9. First-hit reader aggregation and short stack captures leave later values and ultimate callers unresolved. AF-control consequences remain unproved. The apparent profile-record restoration is explained by erroneous snapshot addresses, without requiring a hidden restore.

7. **Scope and safety:** No new harness or OM-Emu file modification is evidenced. Observation wrappers forward original callbacks, return their results unchanged and preserve registration arguments; watches are non-stopping. The isolation audit reports zero violations and zero allowed changes. The retained OM-Emu diff matches the initial diff hash after normalizing its CRLF representation to LF; its four local changes predate this task.

   Filesystem outputs target `work/`. Candidate construction uses the accepted in-memory T6 overlay; static scripts patch private buffers only. No hardware recommendation or deployable image output was found. Process 03 additionally watches selector/profile RAM beyond the consumer range expressly named in the brief; document this observation-only scope expansion.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections:

   1. State explicitly that the session was not faithful, identify the omitted setter argument and affected size/kind/link plants, and limit dynamic conclusions to this recorded setup. Any subsequent faithful confirmation must use the accepted value-passing convention.
   2. Correct getter evidence attribution and labels. The inclusive, first-matching timestamp windows cannot distinguish shared edge boundaries. Withdraw exact e9 answer/count claims unsupported by phase-tagged returns; label the converter provenance reconstruction STATIC/INFERRED.
   3. Remove the profile-restoration uncertainty and cached-alias follow-up: the snapshots address staging/mirror RAM, not the labelled profile records.
   4. Make the preferred fix description concrete: in `installCombined`, override the converter’s two output bytes before the builder consumes them, guarded for the intended owner/profile/arm. Merely broadening `inConv && key === 0x1dd1` cannot work. At `BACK_CONV`, the relevant outputs are caller stack bytes +5/+6; D2/D3 have been restored by the converter return. Specify unset-mirror fallback. Retain release-order and other-zone risks. Distinguish hooked `disp-k2`, `candidate` and `zcand` from unhooked core `k2`, `k1e`, `zk1e` and stock display K1; “K2 and the core sessions” is too broad.
   5. Restrict reader conclusions to observed consumers and inferred reconcile/settings roles; do not claim demonstrated focusing setup. Amend deviations and record completeness statements, including process-03 watch expansion and missing ancillary command logs.

   Optional improvements: Preserve operation phase and instruction count on getter entry/return records, retain reader samples per edge, and record the actual address alongside every named snapshot.