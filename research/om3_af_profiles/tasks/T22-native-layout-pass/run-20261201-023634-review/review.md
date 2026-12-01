# T22-native-layout-pass review (Codex Sol, read-only)

1. **Verdict:** REJECT

2. **Baseline checked:** `TASK.md`, `review-brief.md`, `brief.md` §§0–4, both templates, the previous review, `work/result.md`, the manifest, the original and round-2 outputs and scripts, and the archived run-1 copies. I checked T4’s binding, routing, face, budget and reset-head findings, T4b’s staged boot trace and coverage limits, stage 0 Findings 2 and 5 and the task-context repair, the stage 1–2 log template, and the installer comparisons. I traced the T15 run-11 hooks, session, plan, predicates, codec and runner against the T3/T3m, T5–T7, T8d, T9d, T10b and T17–T21 records. I independently compared the four CSVs and checked the decoded firmware bytes, descriptor flags, capacity windows and reset-head occupancy.

3. **Hash verification:** All 57 entries matched. The separate `brief_sha256` field and all recorded byte lengths also matched.

   - MATCH `inputs/00_0100_50000020.decoded.bin`
   - MATCH `inputs/02_0106_458c0020.decoded.bin`
   - MATCH `brief.md`
   - MATCH `ref/tasks/T22-native-layout-pass/run-20261130-221205-review/review.md`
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
   - MATCH `ref/analysis/button-af/readiness/task-context-placement1/proposed-changed-bytes.csv`
   - MATCH `ref/analysis/button-af/readiness/t3-afon-zone-row/design/T3i-design.md`
   - MATCH `ref/analysis/button-af/readiness/t4-afon-packaging/out/packaging.md`
   - MATCH `ref/tasks/T3a-afon-zone-row/run-20261118-053855/work/scripts/build_overlay_v2.py`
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
   - MATCH `work/out/r2/inventory.md`
   - MATCH `work/out/r2/layout.md`
   - MATCH `work/out/r2/measure.txt`
   - MATCH `work/out/r2/sites.txt`
   - MATCH `work/out/sites.txt`
   - MATCH `work/result.md`
   - MATCH `work/scripts/measure_layout.py`
   - MATCH `work/scripts/measure_r2.py`
   - MATCH `work/scripts/write_manifest.py`

4. **Claim-by-claim:**

   1. **CONFIRMED.** Both input lengths match, and a full search of each input found no `olycompress`.
   2. **CONFIRMED.** Both overlays contain 3,262 unique addresses with identical proposed bytes. The stock columns match the decoded main. The two unchanged proposals are at `0x6031ecbd` and `0x60a8f719`, leaving 3,260 changed bytes.
   3. **CONFIRMED.** Both overlays propose `99` at `0x60a8f70b`, and both archives propose `9f`. The preceding byte is `a1` in all four files. The other 13 matching proposals and the unchanged `ff` row are accounted for in the corrected dump.
   4. **CONFIRMED.** I reproduced 3,214 overlaps and 925 differences against the 3,617-row archive, and 3,208 overlaps and 888 differences against the 3,612-row proposal. Both comparisons have 349 shared Z addresses and 182 different Z proposals. The archive-to-archive counts also match.
   5. **CONFIRMED.** The raw counts and largest windows reproduce for each placement and union. After excluding the 72-byte mirror and MODE reservation, the overlay’s 336-byte window leaves a contiguous 264-byte suffix. The raw counts establish CSV occupancy only.
   6. **CONFIRMED.** The Z ledger sums to 368, including four leading bytes, eight provider-list bytes and 72 copied page-row bytes. All three placements contain eight zero proposals at the node, and the session replaces those bytes before linking the bucket. R16 and R21 are outside R20’s 2,876-row subtotal.
   7. **CONFIRMED.** Both archives list 167 changed rows in the installer gap and the same five-byte key-port trampoline. Four stock `ff` bytes within the recorded 171-byte body are absent from both CSVs. The 66- and 105-byte lengths come from the stage-0 repair record, and the older 174-byte body is separately identified.
   8. **CONFIRMED.** The stock prefixes match. Run 11 tests return address `0x604193c7` inside the setter hook at `0x60063431` and has no hook at `0x604193ca`. T4’s 5-, 6- and 7-byte counts support the three menu sites. The other displaced lengths remain open.
   9. **OVERSTATED.** The named lifecycle paths and store → reload → writer order are supported. The inventory still omits the explicit initial `load` operation and its `persist.armed` conditions, and R14 conflates the storage needed for five stock snapshots and two separately retained AF-ON dwords. The pose-refusal summary also drops the active-pose or reset-value condition on the mirror-copy test.
   10. **OVERSTATED.** The conflicts and the conclusion that a reconciled layout is unestablished are supported. The 862–1,696 range reproduces when the cache row alone is removed, so it still includes the 48-byte face helper that the corrected inventory says it excludes. The tail comparisons hold, but the range remains an incomplete sketch.

5. **Contradictions with established findings**

   - The three contradictions from the previous review §5 are corrected. T4b’s two hook-point executions are described as stock executions. The 174-byte body is separated from the 66-byte ENSURE and 105-byte IRQ installer. The eight runtime node bytes are separated from Z and tied to their central-edge rows.
   - `work/out/r2/inventory.md`, “Sizes that are not a total,” excludes the face helper in prose but carries it in the total. Run 1’s inventory lists the 48 bytes explicitly, consistent with T4 `packaging-c1.md` §§2–3. Removing both the cache allowance and the face helper from run 1’s table yields 814 / 1,206 / 1,648 bytes.
   - `work/out/r2/layout.md` §5 names the hook point, builder and reads as reset witnesses, but its proposed watch omits actual publication. Stage 0, “Resumption audit and task-context repair” and “Completed verification,” records that the revised installer deferred until section 7 was ready and that the fixture supplied that readiness bit. A hook-point hit alone cannot establish that publication preceded a consumer.

6. **Alternative explanations**

   - The duplicate `0x216` record can still be reached by an indexed reader or a scan for another ID. The correction faithfully retains the gaps for walks 2 and 3, scans past index 151, page 28 and the uncovered editor routes.
   - A stock `ff` byte inside a declared installer body, mirror reservation or instruction span can be occupied even when the changed-byte CSV omits it. Other measured tails still have unresolved ownership and reach.
   - The section-7 flag, plain decoded instructions and lack of `olycompress` leave raw copy, an unlisted transform, integrity checks and hardware processing open. The staged order leaves physical reset order open. A single byte-survival probe would establish only that probe’s result.

7. **Scope and safety:** The isolation audit reports zero violations, and the OM-Emu status and diff match the archived run-1 records. The submitted scripts have output paths under `work/`. I found no evidence of an emulator start, Ghidra invocation, image construction, hardware activity or a recommendation to perform hardware work in this round. I used read-only inspection and recomputation. All six original `work/out/` files and `work/scripts/measure_layout.py` match the run-1 copies byte for byte. `work/scripts/write_manifest.py` was overwritten in addition to `result.md` and the manifest, contrary to the round-2 preservation requirement.

8. **Required corrections**

   1. Complete the inventory. Restore R17 as a row with both display sites, the stock prefixes already in `sites.txt`, the owner/key/sentinel conditions and the unresolved displaced lengths. Expand R12 and R15 to identify the converter entry and return latch, the four getter answers, and the stock writer’s ten-byte publication and release handoff. Give R18 the stock pose word and both link reads.
   2. Complete the lifecycle and size ledger. Record the initial post-boot load and arming, the conditions on deferred store and reload, the observed stock save trigger and any unresolved native sites. Budget the five stock dwords and two carried dwords as distinct state, and account for the profile snapshot and lifecycle flags. Correct the pose predicate and the face-helper subtotal. Give supported estimates or leave the incremental publication and lifecycle sizes explicitly open.
   3. Restore the reset-head copy to the corrected layout, including the stock face-table dependency and zero CSV rows in `[0x60357000, 0x60387094)`. Carry the reserved intervals through the placement analysis. For each consumer, specify the publication write, section readiness or rebuild event, and first read needed to establish order. Preserve the bounded conclusion and the open I-cache size.
   4. Restore the archived run-1 `write_manifest.py`, put the round-2 generator at a new path under `work/`, and update the manifest to hash that generator and any additional sources used.

   **Optional improvements.** Put the original-byte and proposed-byte forms beside each firmware site in the corrected ledger.