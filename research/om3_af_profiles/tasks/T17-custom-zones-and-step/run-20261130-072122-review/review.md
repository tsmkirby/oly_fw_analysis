# T17 review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS

   The correction run supplies the four reopens, the stock C3 size edit, and the two-axis C3 step trial. C4’s retry supports the same stock comparison as the other reopens. The remaining corrections concern reporting and can be made from the existing captures.

2. **Baseline checked:** `TASK.md`, `review-brief.md`, `brief.md` §§0–4, `audit/previous-review.md` including §8, `work/result.md`, `work/out/zones.md`, the manifest, and the scripts, command captures, traces, checkpoints, and selected screenshots under `work/`. I checked T15n `source.md` §§1–4 and the static and trace sources, T15m `move.md` §§1–4 and its decision, the T15 closing decision and run-11 harness, FEATURE-SPEC items 2–3, T8d “Accepted,” T15c “The fix decided,” and T3m “Native sites” and “Exit handling.” The review was read-only. No emulator, Ghidra, or task scripts ran during review.

3. **Hash verification:** MATCH for `brief_sha256`, `inputs[0–1]`, `sources[0–22]`, and `outputs[0–1781]`. All listed file sizes match, and the output inventory covers every file under `work/` except the manifest itself. The five source additions requested in brief §4 are present. The 17 distinct supplemental helper and resource hashes also match. Of the 1,229 run-1 outputs, only `work/result.md`, `work/out/zones.md`, and `work/scripts/manifest.mjs` differ. The manifest itself was revised separately.

4. **Claim-by-claim:**

   1. **CONFIRMED** — An independent walk of the decoded image found one bank-7 `0x5871` registration at ROM `0x600e571c`, live `0x62920be4`, with two one-byte cells. UI 1987 and 1988 bind indices 0 and 1.
   2. **CONFIRMED** — The ROM bindings and setter traces agree on zones 6–9 in `0x99a1[0]` and `0x90d1[0]`, dimension pairs in `0x1dd1[2–9]`, availability in `0x5a11[5–8]`, and custom step pairs in `0x1de1[0–7]`.
   3. **SUPPORTED-NOT-INDEPENDENT** — Each OK writes its own availability cell from `0x604193c7`. After C1’s OK the other three cells remain zero. The traces cover the individual enables.
   4. **SUPPORTED-NOT-INDEPENDENT** — Run 1 start 01 cycles presets with all four bits off. R2 start 05 visits the stated sequence through C4 with all four on. The enabled sweep ends at C4.
   5. **SUPPORTED-NOT-INDEPENDENT** — In the tested stock sweep, `sel-4-dial` writes `0x5871[1]` then `[0]` to 1. The later C2–C4 transitions emit no step setter.
   6. **SUPPORTED-NOT-INDEPENDENT** — Stock movement matches the recorded 39-unit vertical and 1-unit horizontal increments. R2 start 05 confirms C3 at zone 8, position 58 and kind 7, before and after OK.
   7. **CONFIRMED** — Codec v3 represents all four custom zones in each pose, with per-pose positions and shared dimension and `0x1de1` tables. The dimension and step slots use enumerated values. The record excludes availability and `0x5871`.
   8. **CONFIRMED** — The hook’s getter and setter use the shared-key exception for `0x5a11`. `0x5871` has no mirror slot and passes through.
   9. **SUPPORTED-NOT-INDEPENDENT** — At `1,1`, the candidate mirror movements match the stock live movements for each zone. Candidate live zone and position remain 2 and 526 throughout those moves.
   10. **CONFIRMED** — I decoded the four checkpoint records and independently verified CRCs `b255`, `a3c9`, `5bfd`, and `4a61`. The candidate AF-down samples publish position 58, kind 7 and dimensions 3×3 while live zone stays 2.
   11. **CONFIRMED** — The run-1 reopen record has valid CRC `d56e` and decodes to landscape zone 7 and position 643. The writer bytes publish 643, kind 7 and dimensions 3×3 while live zone stays 8.
   12. **OVERSTATED** — The run-1 trial is C2. The r2 trial is C3 with live C1. Setter rows 496–497 are the two labelled calls, both to `0x5871`. Down moves 526→643, and Left and Right move 643→640→643. The first Up changes the sampled mirror from 19 to 526. The observed 117-unit vertical delta applies to Down.
   13. **SUPPORTED-NOT-INDEPENDENT** — The stated samples and `0x5962` returns agree with the trace. Getter row 37 is passthrough with an uncaptured value. The trace leaves the starting position source open, and no **captured** getter return is 643.
   14. **CONFIRMED** — The C3 size screen and setter trace agree. Native OK at `0x0b02` writes `0x1dd1[6–7]` to 19 and 27. The record bytes are identical before and after, and the later reopen publishes 3×3 with live custom slots still at 19 and 27.
   15. **SUPPORTED-NOT-INDEPENDENT** — Live-step dependence is an inference supported by the forced-step trial. Start 02 observes the C1 selection changing `0x5871` from `3,3` to `1,1` and retaining it after exit. Stock shows the same selection write. Hook and codec sources support the availability and stored-position statements.
   16. **CONFIRMED** — Each later session’s seed hash matches its checkpoint. The AF-down and release bytes match the report. The direct stock consumer comparison is at `c6`–`c9-s1-down` in `05-stock/samples.jsonl`, where all four targets equal candidate AF-down. C1’s consumer at confirm still contains the earlier target. Stock S1 release retains the custom target, while candidate AF release returns to its own pre-press S1 target. Start 02 emitted the same C4 record before the S1 fault that start 06 subsequently checkpointed. Start 04 loaded that record and completed the C4 press and release. This supports a like-for-like comparison of the published press fields.

5. **Contradictions with established findings:** none. Claim 13 leaves the first Up’s cursor source open, consistent with T15c “The fix decided.” The consumer comparison is consistent with the writer field list in T8d “Accepted” and the size edit with T3m “Exit handling.”

6. **Alternative explanations:** A cursor already initialized on the direct screen could account for the first C3 Up. The capture does not identify that source. The C4 ring fault may depend on the preceding session sequence. The successful reopen establishes the later-session behavior. The step-write finding covers the tested dial route through C1. Direct entry into C2–C4 from other starting states was unmeasured.

7. **Scope and safety:** The captures support four run-1 starts and four session opens plus one dry import, and six r2 starts and nine session opens plus one dry import. R2 has separate command, stdout, stderr, and same-shell exit files. The inherited run-1 capture limitations remain documented. Isolation records and matching audit diffs support the pinned OM-Emu, harness, and `ref/` baseline. No Ghidra use, hardware recommendation, or out-of-scope filesystem write appears. The r2 stock control uses the authorized run-11 candidate image construction with the T8 overlay, H setup, help, and row label, with `afon_hooks_v14` absent. All 238 firmware setter rows and both direct link setters pass through. Candidate sessions use the unchanged hook. The two direct trial calls are labelled.

8. **Required corrections**

   1. In claim 16 and `zones.md`, use the stock S1-down consumer bytes for the writer comparison. Report that stock S1-up retains those bytes, while candidate AF-up restores its pre-press S1 record. Include live position and step in the reopen summary. Live position is 526 for C1, C2, and C4 and 58 for post-size C3. The live step is `3,3` in all four.
   2. In claims 12–13, attribute the observed 117-unit delta to Down and describe Up as 19→526 with its starting source unresolved. Qualify the getter statement as applying to captured returns. Note that the preserved run-1 trial’s reason string still says C3 while its recorded zone is C2.
   3. Complete `work/out/r2/setup-writes.md` with the inherited construction writes from `session_v5.mjs` §H, including the descriptor, binding, table and directory redirects, and lookup-bucket setup. The current inventory lists the two direct setting calls. Also correct `zones.md` to say r2 start 01 ended at `menu-tab missing` without reaching the checkbox selection.

   **Optional improvements.** Cite the matching pre-fault and recovered C4 record directly, and report the four verified CRCs alongside the decoded records.