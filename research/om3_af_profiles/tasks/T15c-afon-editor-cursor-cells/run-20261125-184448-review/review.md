# T15c review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS

2. **Baseline checked:** Read `TASK.md`, `review-brief.md`, `brief.md`, `work/result.md`, the complete manifest, all three scripts, and the retained output records. Checked the command captures, entry tables, calls, watch hits, operation snapshots, summaries, static analysis and control values.

   Research checked: T15b decision, including **Adopted**, **Not adopted as written** and **Next**; T15 decisions run 1 and run 2 in full; v14/v15 hooks, plans, adapters and gates; T15b registration-walk and observation scripts; cited T9b setter/getter listings, T2 initialization listing and T9d instruction encoding; retained identity logs, M images and T13d control slots. Also checked the supplied isolation audit and run log. No task script or emulator was executed during this review.

3. **Hash verification:** Recomputed SHA-256 and recorded byte lengths for every manifest file entry: **126 entries, 123 distinct files; all MATCH**. Array indexes below are one-based and identify each entry in the supplied manifest.

   - `inputs[1]` brief; `[2–3]` decoded images; `[4–5]` saved NVRAM documents; `[6–7]` retained logs; `[8]` T13d identity: **MATCH for every entry**.
   - `sources[1]` TASK; `[2]` result template; `[3–5]` decisions; `[6–8]` v14 hook/plan/adapter; `[9–11]` v15 hook/plan/adapter; `[12–14]` disassembly listings; `[15]` setting names; `[16–18]` scripts: **MATCH for every entry**.
   - `outputs[1–16]` command/exit/stderr/stdout captures; `[17]` entry table; `[18–52]` candidate records and PNGs; `[53–81]` p-a-save records and PNGs; `[82–87]` v14 zcand records; `[88–93]` v15 zcand records; `[94]` readers; `[95]` static analysis; `[96]` control values; `[97]` result; `[98–100]` scripts: **MATCH for every entry**.
   - Manifest `brief_sha256` and Node executable SHA-256: **MATCH**.
   - Additional checks: all 48 session-recorded helper hashes **MATCH**; the manifest’s hash matches the supplied audit’s harvested copy.

4. **Claim-by-claim:** Claim numbers refer to `result.md` §6.

   1. **CONFIRMED.** Independently checked all three first-entry records: zone cells 2, position cells 526, and matching mirror values.
   2. **CONFIRMED.** Checked every v14 entry and recomputed equality with the appropriate mirror bank. The z5 exception is real: `163=0`, `240=10`, bank-0 zone 0.
   3. **CONFIRMED**, distinguishing setter requests from effective writes. Landscape/EXIF 6/EXIF 8 use 1338/1648/1646. The dial calls setters for 163 and 240, but an unchanged value need not produce a store; z4 leaves 240 at 10.
   4. **CONFIRMED.** Independently checked image bytes and listings at `0x60063511`, `0x60063519`, `0x6006351B` and `0x60063A58`.
   5. **CONFIRMED** for read/store/read-back ordering and caller return addresses. **OVERSTATED** when §9.5 calls the compare-load an “initializing read”: it compares an already-computed setter argument and does not establish cursor initialization. Also, the four values 409/292/175/58 belong to z0–z3; z1–z3 supply 292/175/58.
   6. **OVERSTATED.** `zcand-enter-z1` is the first differing **entry**, not the first differing cell state. Both `ops.jsonl` files first differ at line 18, `zcand-zone-z0-up`: v14 has 409, v15 has restored 526.
   7. **CONFIRMED.** Independently compared the operation sequences and retained logs. The first differing after-target is `zcand-z5-af-down`; `[14,2]` encodes 526, not position 14.
   8. **CONFIRMED.** The first mirror divergence is `zcand-z4-dial`, `ops.jsonl` line 80. No setter request for 1338 occurs there; its getter sees 526 in v15 and 58 in v14. The z4 published targets nevertheless match.
   9. **SUPPORTED-NOT-INDEPENDENT.** The proposed getter-to-mirror causal path is a reasonable **INFERRED** explanation. The mirror store/dataflow itself was not traced. The measurements show that these up-key results do not require the previous working-copy value.
   10. **OVERSTATED.** Snapshot restoration is **STATIC**, and its execution is **OBSERVED-EMU**. The complete causal mechanism remains **INFERRED** and refines the earlier decision: repeated restores do not make the observed up-key sequence restart from 526.
   11. **CONFIRMED.** Independently walked registration bytes and recomputed working-copy addresses and M offsets. The names match the cited name catalog: 163 is `MODE_AF_AREA_TYPE`; 240 is `MODE_AF_AREA_TYPE_SAVE`.
   12. **CONFIRMED** for the traced native writes. Checked boot initialization, setter PCs, MODE values and aggregate counts. Neither zone cell has a recorded MODE 0 native write.
   13. **CONFIRMED.** Independently decoded both retained M images and compared all 2300 working-copy dwords. Only 1338 and 1648 differ; 163 and 240 are 2 in both, and 1646 is 526 in both.
   14. **CONFIRMED** as an inference from those records. The compared save does not exercise changed zone cells.
   15. **WRONG** as a solution to “every stock cell at the K2 value.” Leaving 163 and 240 unrestored leaves changed stock working-copy cells after zone edits. This is only a proposed fix for the three position cells. Its correctness and minimality are untested.
   16. **SUPPORTED-NOT-INDEPENDENT** for the predicted position-seeding effect. **OVERSTATED** in dismissing getter routing as necessarily too late: a later getter is precisely the read implicated in the z4 divergence. The compare-load does not prove that getter substitution plus exit restoration cannot work.
   17. **OVERSTATED.** A setter that passes through retains the native compare-load. A setter hook that handles the request and finishes it can bypass that body, as existing hook branches demonstrate. Such routing must address notifications and other setter effects; it does not inherently require intercepting `0x60063511` separately.

5. **Contradictions with established findings:** The result correctly refines T15 `decision-run2.md` §**Cause → Why that broke the next edit**: the published position is 526, and the observed up-key values continue through 409/292/175/58 despite restoration. Therefore claim 10 should not say that the earlier mechanism holds without qualification.

   Claim 15’s complete-fix wording conflicts with the stock-state preservation requirement described in T15 `decision-run1.md` §**What this means**. Otherwise, the measured cell identities, writers and saved differences agree with T15b §**Adopted**.

6. **Alternative explanations:** The z4 getter and mirror change occur within one operation, but another intervening state transition or hook-mediated copy could connect them. Getter entry notes record the current cell, rather than a captured return value; native passthrough and watched loads support the reported values.

   Cursor initialization may use mirror-backed live settings or an editor object before the working-copy setter runs. The compare-load alone does not distinguish these paths. Matching T13d targets also does not prove complete identity of all hidden control state, although the reproduced retained targets support the substitution.

7. **Scope and safety:** The supplied audit reports zero violations, unchanged workspace/inputs and no new allowed changes. The four OM-Emu source differences are inherited baseline changes, not changes introduced by this task. The observation wrappers forward to the installed hooks without changing their answers; task-script output paths stay under `work/`.

   Four emulator starts have command captures, exit 0 and empty stderr. Decoded stdout records match the corresponding session logs. The scripts support one session per invocation and no emulator start during the dry branch. An exhaustive process-start audit and retained dry-import capture are absent, so “four starts total” is supported by the supplied record rather than independently proven.

   The retained harness constructs the established emulator candidate in memory using its overlay and hooks. No new flashable image construction or hardware recommendation was found.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections:

   1. Distinguish the first cell divergence (`zcand-zone-z0-up`), first differing entry (`zcand-enter-z1`), first mirror divergence (`zcand-z4-dial`) and first published-target divergence (`zcand-z5-af-down`).
   2. Replace “initializing read” with “setter compare-load” unless initialization dataflow is established. Correct z0–z3 value attribution and keep the getter-to-mirror mechanism **INFERRED**.
   3. Restrict the proposed three-cell fix to that scope. A complete stock-cell solution must also address 163 and 240, preserving their distinct semantics—including the observed 240 lag. Hardcoded 526 restoration is justified only for the demonstrated K2 fixture.
   4. Correct the routing discussion: fully handled setters can bypass the native load. Describe the risk of skipping notifications and other native setter effects; do not rule out getter routing solely from read-back order.
   5. Complete each option’s proposed validation: all nine accepted sessions and their existing checks; all poses and relevant exit paths; both aliases; changed-zone save/reload; full M comparison, including offsets 205488 and 205796 and the existing generation-word issue. Identify these as future tests, not completed validation.
   6. Qualify `ok: true` and PASS as observation-session completion. The custom loop does not execute the full acceptance assertions. Likewise, qualify the total-start claim to reflect the available evidence.

   Optional improvements: retain the dry-import capture and an authoritative start ledger; document stdout’s UTF-16LE encoding; trace the mirror write and cursor dataflow in a separately authorized follow-up.