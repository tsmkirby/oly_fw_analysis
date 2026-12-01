# T22-native-layout-pass review (Codex Sol, read-only)

1. **Verdict:** REJECT

2. **Baseline checked:** `TASK.md`, `review-brief.md`, `brief.md` §0–3, both templates, `work/result.md`, all files under `work/out/` and `work/scripts/`, and `work/evidence-manifest.json`. I checked T4’s binding, face, routing, budget and loader findings, T4b’s staged boot order and coverage limits, stage 0’s Findings 2 and 5 and both installer placements, the stage 1–2 log template, the consolidated installer maps, and the relevant `PROJECT-STATE.md` entries. I traced the T15 run-11 hooks, session, plan, predicates and codec against the T3/T3m, T5–T7, T8d, T9d, T10b and T13b readiness records and the T17–T21 findings. I independently compared the overlay CSVs, the two archived placement CSVs and decoded firmware bytes.

3. **Hash verification:** All 47 listed files matched. The separate `brief_sha256` field also matched. All recorded byte lengths matched. Paths below are relative to the workspace.

   - MATCH `inputs/00_0100_50000020.decoded.bin`
   - MATCH `inputs/02_0106_458c0020.decoded.bin`
   - MATCH `brief.md`
   - MATCH `TASK.md`
   - MATCH `templates/result.md`
   - MATCH `ref/PROJECT-STATE.md`
   - MATCH `ref/HARDWARE-STAGE0-RECORD.md`
   - MATCH `ref/HARDWARE-STAGE1-2-LOG.md`
   - MATCH `ref/tasks/T4-afon-packaging/decision.md`
   - MATCH `ref/tasks/T4b-afon-boot-order/decision.md`
   - MATCH `ref/tasks/T15-afon-persistence-stage/decision-close.md`
   - MATCH `ref/tasks/T17-custom-zones-and-step/decision.md`
   - MATCH `ref/tasks/T18-afon-outside-window-reads/decision.md`
   - MATCH `ref/tasks/T19-settings-export-import/decision.md`
   - MATCH `ref/tasks/T20-new-key-feasibility/decision.md`
   - MATCH `ref/tasks/T21-reenable-and-tail-reset/run-20261130-161124/work/result.md`
   - MATCH `ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/afon_hooks_v14.mjs`
   - MATCH `ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/codec_v3.mjs`
   - MATCH `ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/session_v5.mjs`
   - MATCH `ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/plan_v15.mjs`
   - MATCH `ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/predicates_v3.mjs`
   - MATCH `ref/tasks/T8-afon-integrated-acceptance/run-20261119-132229/work/out/overlay-combined-t8.csv`
   - MATCH `ref/tasks/T8b-afon-integrated-acceptance-generated/run-20261119-153249/work/scripts/lib_map_c1.mjs`
   - MATCH `ref/analysis/button-af/readiness/t6-afon-target-size-position/out/overlay-changed-bytes.csv`
   - MATCH `ref/analysis/button-af/readiness/om-emu-af-acceptance1/proposed-changed-bytes.csv`
   - MATCH `ref/analysis/button-af/readiness/t3-afon-zone-row/README.md`
   - MATCH `ref/analysis/button-af/readiness/t3m-afon-editor-state-leak/README.md`
   - MATCH `ref/analysis/button-af/readiness/t4-afon-packaging/README.md`
   - MATCH `ref/analysis/button-af/readiness/t4-afon-packaging/out/packaging-c1.md`
   - MATCH `ref/analysis/button-af/readiness/t4-afon-packaging/out/listings/head.txt`
   - MATCH `ref/analysis/button-af/readiness/t4b-afon-boot-order/README.md`
   - MATCH `ref/analysis/button-af/readiness/t5-afon-button-handoff/README.md`
   - MATCH `ref/analysis/button-af/readiness/t6-afon-target-size-position/README.md`
   - MATCH `ref/analysis/button-af/readiness/t7-orientation-producer/README.md`
   - MATCH `ref/analysis/button-af/readiness/t8d-afon-target-record/README.md`
   - MATCH `ref/analysis/button-af/readiness/t9d-afon-display-size/README.md`
   - MATCH `ref/analysis/button-af/readiness/t10b-afon-profile-codec/README.md`
   - MATCH `ref/analysis/button-af/readiness/consolidated-installer5/live-profile-relocation-map.txt`
   - MATCH `work/out/cmd/profile-read.cmd.txt`
   - MATCH `work/out/cmd/sites.cmd.txt`
   - MATCH `work/out/inventory.md`
   - MATCH `work/out/layout.md`
   - MATCH `work/out/measure.txt`
   - MATCH `work/out/sites.txt`
   - MATCH `work/result.md`
   - MATCH `work/scripts/measure_layout.py`
   - MATCH `work/scripts/write_manifest.py`

4. **Claim-by-claim:**

   1. **CONFIRMED.** Independently checked both input lengths and searched both complete files for `olycompress`.
   2. **CONFIRMED.** Independently read all ten descriptor flags and checked both reported `ff` runs against the decoded main. The section-7 span and longest-run results agree with T4.
   3. **CONFIRMED.** Both overlays contain 3,262 unique addresses with identical proposed bytes. All stock bytes match, and the source and section counts agree. Two rows propose the stock byte, so 3,260 bytes actually change.
   4. **CONFIRMED.** For the submitted 3,617-row archive, I reproduced 3,214 shared addresses, 48 overlay-only, 403 archive-only, 2,289 equal proposals and 925 differing proposals.
   5. **CONFIRMED.** I reproduced the Z split and the 447 overlay versus 428 archive rows in the 452-byte span.
   6. **CONFIRMED.** Both CSVs end the section-4 placement at `0x60a8f7d4`, leaving a contiguous 43-byte suffix. The stated section-1 window has 70 stock `ff` bytes outside both CSVs, including the 32- and 16-byte holes.
   7. **CONFIRMED.** I found no qualifying 48-byte window under the union of the two CSVs in the three searched tails. Both CSVs contain the node and helper addresses. The 48 rows at the helper address agree byte-for-byte between the CSVs and still occupy the proposed helper site.
   8. **CONFIRMED.** Independently read both 24-byte records and reproduced the literal searches. T4’s `packaging-c1.md` §1 already documented both addresses and the three directory literals. A new reader or a proof of non-use was not established.
   9. **CONFIRMED.** All 10,008 bytes are `ff`. The address lies in the gap between the loaded section-1 end and section-2 start.
   10. **WRONG.** Both overlay CSVs propose `99` at `0x60a8f70b`. The archive proposes `9f`. The preceding byte is `a1` in both, so the immediate changes from `0x9fa1` to `0x99a1` through its high byte. The 13 matching rows and the `ff` no-op at `0x60a8f719` are confirmed.
   11. **CONFIRMED.** The three stock byte sequences and both CSV membership claims match. The overlay’s section-7 call site proposes `9e f5 25`.
   12. **CONFIRMED.** Independently read the stock pointer/count fields and the binding directory from the decoded main and checked the destinations against `session_v5.mjs`.
   13. **CONFIRMED.** The stock listing loads the end immediate at `0x60021105`, stores it at `0x6002110b`, and calls the copy routine at `0x60021187` with the stated source and destination. Both CSVs omit that destination range. The face-table immediate is at `0x611f7f37`.
   14. **CONFIRMED.** The two cited CSVs conflict as drawn. The 925 differences are the total across the shared addresses. Central-edge and `new` account for 742 of them, Z for 182, and profile-read for one.
   15. **OVERSTATED.** The arithmetic reproduces 870–1,712 bytes and the midpoint column sums to 1,266. T4’s face-helper listing counts to 48 bytes. The rest is an incomplete estimate. The inventory leaves out required lifecycle and installer work, does not establish displaced-instruction and branch costs at several sites, and gives I-cache synchronization a four-instruction allowance without a supported implementation basis.
   16. **OVERSTATED.** The deficit arithmetic describes the stated 113-byte allowance. That allowance combines the section-4 suffix with section-1 holes outside **both** CSVs. It does not measure the space after either placement separately, and it excludes smaller holes inside the section-4 tail. The incompatibility of the two placements is established. An integrated layout shortfall still needs a reconciled occupancy and payload budget.
   17. **CONFIRMED.** Codec v3 uses 13 unnamed words in the existing `0x5b82` key. T20 correction 4 concerns a new runtime registry slot. The existing-key path still needs a native load and save lifecycle.
   18. **SUPPORTED-NOT-INDEPENDENT.** I reproduced the flags and magic search. T4 and T4b support the bounded loader and callee findings. The flash-callee traversal was not repeated.
   19. **OVERSTATED.** The pass-through, captured-size and export constraints are supported. Logging, page-28 reference construction and sensor injection are harness mechanisms. The wrappers also perform behavior that needs a native equivalent, including pose-gate termination on key or dial input and ordered deferred processing of the profile store, changed-record reload and target writer. Five stock working-copy values and the two AF-ON carry values remain functional state even when the full 2,300-dword snapshot is reduced.

5. **Contradictions with established findings**

   - `layout.md` §2 treats T4b’s executions of the stock key-port hook point as executions of the archived installer. T4b’s decision, “Established,” specifies a stock image with no overlay or patch. It observed the hook point twice during staged bring-up.
   - Inventory R22 budgets the older 174-byte consolidated installer against a CSV whose own reason identifies a task-context ensure routine and an interrupt-only installer. `HARDWARE-STAGE0-RECORD.md`, Finding 5 and “Resumption audit and task-context repair,” supersedes the old body with 66 bytes of task-context ENSURE and 105 bytes of IRQ installer. The stage-0 exact proposal is a separate 3,612-row CSV. I independently counted 3,208 shared addresses and 888 differing proposals against that CSV. The 349 Z overlaps still hold.
   - Inventory R10 places the node inside the 368 Z bytes. T4’s `packaging-c1.md` §3 counts the node separately. In the submitted combined CSV, `0x6031e9b8`–`0x6031e9bf` are eight zero-valued central-edge rows. `session_v5.mjs` lines 367–369 replace them at runtime with the descriptor and previous bucket head.

6. **Alternative explanations**

   - An indexed reader can reach either duplicate record with no literal pointer to it. The three known first-match walkers can also read past index 151 while searching for other IDs. The T4/T4b coverage gaps include walks 2 and 3, a scan past index 151, page 28 and distinct editor routes.
   - Stock `ff` runs and agreement between CSVs leave ownership open. They can include alignment bytes, reserved state or space used by another CPU or DMA. The 336-byte run outside the overlay at `0x6031eeb0` includes the prototype’s 72-byte mirror and mode reservation and overlaps archive wrapper bytes.
   - The flag and absence of a magic string leave raw copying, an unlisted transformation, integrity checking and hardware processing open. A modified byte surviving boot would establish the outcome of that probe. It would leave the general loader mechanism and re-encoding requirement open.

7. **Scope and safety:** The isolation audit reports zero violations and zero allowed changes. The four OM-Emu modifications match the supplied baseline status. The submitted scripts write only `work/out/measure.txt` and `work/evidence-manifest.json`, and I found no evidence of an emulator start, Ghidra invocation, image construction or hardware activity. The result proposes physical observation and mentions a modified section-7 hardware probe as future evidence. That probe is outside T22 and does not close the compression question by itself. I used read-only inspection and hash recomputation for this review.

8. **Required corrections**

   1. **Complete the inventory.** Trace the accepted harness’s native responsibilities through entry, exit and deferred work. In R14, include who sets MODE, the direct and size-menu exits, copy-return restoration and the five stock snapshots plus two carried values. In R13/R18, account for pose-gate termination on input and refresh of both live link settings. In R15/R19, preserve the settle ordering and distinguish the thirteen-word RAM store from the stock settings save. For each missing native site, give its address and displaced bytes where established, or explicitly mark the site unresolved. Reconcile T4’s default-writer site `0x604193ca` with the run-11 routing.
   2. **Correct the byte ledger.** Fix `sites.txt`, finding 10 and all derived references to `0x60a8f70b`. Separate the profile byte and leading data from the provider lists in R2. Count R10’s runtime node separately from Z and identify its preexisting overlay bytes. Remove R21’s three rows from R20’s subtotal if R21 is listed separately, and apply the same rule to R16 and R20. Distinguish CSV rows, changed bytes, reserved spans and runtime writes.
   3. **Reconcile the installer baselines and size the actual work.** Identify the 3,617-row comparison, the 3,612-row stage-0 exact proposal and the older 174-byte installer separately. Budget task-context work, IRQ publication, descriptor and bucket ordering, repeat-call safety, and runtime data writes. For any runtime instruction patch, include the editor-copy case alongside the face and section-7 call sites. Give a supported basis for cache synchronization or keep its size open. Hash all additional compared sources.
   4. **Recalculate capacity for each placement.** Give separate figures for the overlay, the archive and their union. In the reported section-1 window the raw counts are 468, 114 and 70 respectively. In the full section-4 tail they are 61, 62 and 61, each with a largest window of 43. Account for occupied spans, mirror and mode RAM, contiguity and branch reach before treating any of those bytes as usable. Correct the conclusion’s candidate arithmetic. A 1,296-byte tail cannot hold 1,712 bytes of code, and a 608-byte tail cannot hold even the 870-byte estimate on its own.
   5. **Bound the open questions and conclusion.** Restore T4/T4b’s binding coverage gaps, keep the stock staged-order observation distinct from actual publication, and state the evidence needed to establish reset ordering for each relevant consumer. Preserve the settings-registry caveat for a new key and the existing-key save requirement. Keep section-7 transformation, integrity checking and physical ordering open where the sources leave them open. Conclude only that the two layouts conflict as drawn and that a feasible reconciled native layout has yet to be established.

   **Optional improvements.** Generate the profile-read display directly from the parsed CSVs. Include exact half-open intervals for the capacity figures and a single address-level ledger showing the values proposed by each baseline.