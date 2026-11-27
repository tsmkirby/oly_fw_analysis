# T15d-c1-witness-trace review (Codex Sol, read-only)

1. **Verdict:** REJECT

   The live-key trace and stock result are supported. The required replacement witness has not been demonstrated saving and restoring a changed value in stock firmware.

2. **Baseline checked:** `TASK.md`, `review-brief.md`, `brief.md` completely; both templates; `work/result.md`; the manifest; both scripts; command captures; all four sessions’ operation, call, watch, scan and summary records; isolation and run audits.

   Research checked: `decision-run3.md`, including the witness, failure and decision; `decision-design-v5.md`; run `20261127-101437` design §4 and §§5.1–5.5, C1 identity rows and `session-p-a-open.jsonl`; harness C1 construction, setter delivery, navigation, hook interception and executor relations; T15b layout, leak analysis and instrumentation; T15c findings, readers and instrumentation; T9b setter listing; T3b stock target-screen analysis.

   No emulator, submitted script or Ghidra session was run during this review.

3. **Hash verification:** All **76 manifest file entries MATCH**, and all 58 output lengths MATCH. The following identifies each recomputed entry; grouped filenames denote separate checks.

   - **MATCH — inputs:** `inputs/00_0100_50000020.decoded.bin`; `inputs/02_0106_458c0020.decoded.bin`.
   - **MATCH — sources:** `brief.md`; `TASK.md`; `templates/result.md`.
   - **MATCH — sources under `ref/tasks/T15-afon-persistence-stage/`:** `decision-run3.md`; `decision-design-v5.md`; `run-20261127-101437/work/design_v5.md`; and that run’s `work/harness/plan_v7.mjs`, `afon_hooks_v13.mjs`, `real_v14.mjs`, `exec_v11.mjs`.
   - **MATCH — T15b sources:** `run-20261125-145956/work/out/layout-ui.json`; `run-20261125-145956/work/out/leak-trace.md`.
   - **MATCH — T15c sources:** `run-20261125-175153/work/result.md`; `run-20261125-175153/work/out/readers.md`.
   - **MATCH — other sources:** T9b `run-20261119-153249/work/out/disasm-setter-b1.txt`; T3b `run-20261119-063452/work/out/stock-target-screen.md`.
   - **MATCH — outputs:** `work/result.md`; `work/scripts/trace.mjs`; `work/scripts/manifest.mjs`; `work/out/c1-trace.md`; `work/out/stock-control.md`; `work/out/cmd/ledger.md`.
   - **MATCH — command outputs:** each of `command.txt`, `exit.txt`, `stdout.txt`, `stderr.txt` with each prefix `work/out/cmd/00-`, `00a-`, `00b-`, `01-`, `03-`, `04-`, `05-`.
   - **MATCH — session outputs:** each of `calls.jsonl`, `hits.jsonl`, `ops.jsonl`, `scans.jsonl`, `session.jsonl`, `summary.json` under each directory `work/out/hooked-unset/`, `work/out/hooked/`, `work/out/stock/`, `work/out/locate/`.

   Additionally, `brief_sha256` MATCHES; HEAD matches the pinned commit; the audited diff matches the manifest digest after CRLF-to-LF normalization. The manifest itself matches the audit’s harvested SHA-256, `f10f9f5ee6c56c5be636b4e9ee76e0326a96aaf7071a2edd0be74cbd6a49cd90`.

4. **Claim-by-claim:**

   Findings in `result.md` §6:

   - **6.1 — CONFIRMED.** Hooked calls 1 and 11 and watch records show live stores of 5 and 10 at `0x6295946c` and its alias.
   - **6.2 — CONFIRMED.** Operation snapshots show the five named working-copy indexes unchanged. The instrumentation does not establish that every other working-copy index is unchanged.
   - **6.3 — CONFIRMED.** The setter listing shows the byte path at `0x60063546`–`0x60063550`; the recorded stores follow it.
   - **6.4 — CONFIRMED.** Assign invokes the working-copy getter and reads index 163 as 2 while live is 5.
   - **6.5 — CONFIRMED, with the stated boundary.** Locate watch records 10 and 13 show writes of 7 to `0x62954dc0` and `0x629258dc`. Hooked scans show 2 at those locations. The unmodified sequence does not directly record those equal-value setter calls.
   - **6.6 — CONFIRMED.** T15b’s registration-derived layout identifies both sibling bases. Under this brief’s restricted classification vocabulary, label this `STATIC` with its source.
   - **6.7 — CONFIRMED as arithmetic; bank interpretation remains INFERRED.** `4675 = 2 × 2256 + 163`. However, T15b’s `live: 2256` is a byte offset from its RAM base, not evidence of bank stride. The repeated scan bases independently show a `9024 = 2256 × 4` byte spacing.
   - **6.8 — CONFIRMED.** Recall setter arguments are 2 and 7, returning to `0x6041987e`. Both destination cells already equal their respective arguments, so neither demonstrates a changed working-copy cell being restored. The source sibling is not directly traced.
   - **6.9 — CONFIRMED.** Recall writes live 2 from the recorded mapped-setter return `0x604193c7`, including in locate with working-copy value 7. The upstream source of 2 remains unobserved, as §10 acknowledges.
   - **6.10 — CONFIRMED.** Stock uses `hooks:false`, stock image and no candidate overlay. Its calls and hits equal the hooked records after operation-prefix normalization. Recall reads back 2.
   - **6.11 — CONFIRMED for sampled endpoints only.** Both sessions retain the same profile cells and all-`ff` mirror. These are fresh sessions without a loaded AF-ON profile; they do not demonstrate preservation of profile A across Recall.
   - **6.12 — OVERSTATED.** A working-copy witness is a supported proposal, not a demonstrated valid stock witness. Stock keeps index 163 at 2 throughout. Locate is hooked and keeps it at 7 between Assign and Recall. Neither proves restoration after an intervening change. The AF-ON preservation requirement’s intent remains supported by design §4.

   Other numbered result sections:

   - **§1 — CONFIRMED:** task and brief digest.
   - **§2 — WRONG in one sentence:** the unpacked resource block does not match the decoded 0106 input digest. Captures distinguish unpacked `.0101.bin` (`6d2bef74…8226`) from input 0106 (`3d9fd442…b059`). The input hashes themselves match.
   - **§3 — SUPPORTED-NOT-INDEPENDENT:** records support four counted sessions and three exempt dry imports. Session stdout contains the retained session rows. However, `trace.mjs:47–54` writes its intended exit code before calling `process.exit`; this is not an external capture of actual process termination.
   - **§§4–5 — CONFIRMED:** cited materials and output inventory are present.
   - **§7 — CONFIRMED as evidence mapping**, subject to the limits above.
   - **§8 — OVERSTATED:** question 5 remains incomplete. Session `ok:true` reports successful execution; this script bypasses the executor’s persistence-relation judging.
   - **§9 — OVERSTATED:** profile preservation is confirmed only for the fresh, unset state. The reported MODE-255 correction is supported.
   - **§10 — CONFIRMED as limitations**, but should also identify the missing stock witness demonstration.
   - **§11 — OVERSTATED:** recommend the working-copy witness for validation, not adoption as already proven.
   - **§12 — CONFIRMED as disclosed deviations**, with process-history verification limited as above.

5. **Contradictions with established findings:** No contradiction in the principal live/working-copy distinction. Stock’s result invalidates the witness assumption accepted in design §4 and `decision-design-v5.md`’s accepted-witness paragraph; it does not invalidate the intended profile-preservation requirement. MODE 255 corrects `decision-run3.md`, “The failure — The witness,” which says MODE 0.

6. **Alternative explanations** not excluded by the evidence:

   - Recall could reapply an already-current value without proving restoration from an independently saved C1 value.
   - Fresh, unset profiles could conceal preservation failures affecting a loaded profile.
   - Either sibling, or another intermediate copy, could supply Recall; watches on the identified slots record writes, not their Recall reads.
   - The source producing live 2 is not established by its setter argument and return address alone.
   - Self-recorded command files do not independently exclude omitted starts or establish actual host exit statuses.

7. **Scope and safety:** The isolation audit reports zero violations and no changes outside the allowed output area. Existing OM-Emu changes belong to the pinned baseline. Observer wrappers forward to existing hooks; no submitted hook-answer replacement was found.

   Locate deliberately changes emulator state through `trace.mjs:473`. This disclosed diagnostic perturbation is outside unchanged `c1Ops` and is not read-only instrumentation. It must remain separate from faithful-sequence evidence.

   Candidate sessions apply the existing emulator overlay in memory; stock does not. No new firmware image construction or hardware recommendation was found.

8. **Required corrections** and **optional improvements**.

   Required corrections:

   1. Complete brief question 5 with stock, hooks-off evidence: set a working-copy witness to A, Assign, change it to distinct B, Recall, and show A restored. Until then, mark the proposed witness unvalidated and question 5 incomplete. This reviewer did not perform another run.
   2. Limit profile/mirror preservation claims to the sampled fresh, unset state. Retain preservation of the loaded profile as an unverified requirement; retain the design’s intent unchanged.
   3. Correct §2’s unpacked-resource hash statement and §6.7’s stride provenance. Use scan spacing to support the inferred bank layout.
   4. Distinguish intended, internally written exit codes from externally captured process exit statuses. Supply retained host command records where available; otherwise qualify process-cap and capture-authenticity verification.
   5. Apply the brief’s claim labels consistently and update PASS/BOUNDARY wording and the manifest after corrections.

   Optional improvements: trace Recall reads from the sibling memories and the upstream source of live 2; capture a changed loaded profile before and after both operations.