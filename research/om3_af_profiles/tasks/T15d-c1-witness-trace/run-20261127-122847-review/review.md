# T15d-c1-witness-trace review (Codex Sol, read-only)

1. **Verdict:** ACCEPT

   The correction round demonstrates the required stock witness: Assign saves 5, the working-copy cell changes to 10, and Recall restores 5. The loaded-profile preservation claim is supported for the sampled session.

2. **Baseline checked:** `TASK.md`, `review-brief.md`, `brief.md` including §4, `audit/previous-review.md`, both templates, `work/result.md`, the manifest, all three submitted scripts, command records, and all six sessions’ retained records.

   Research checked: `decision-run3.md`; `decision-design-v5.md`; run `20261127-101437` design §§1–9, particularly §§4 and 5.5; harness C1 construction, setter delivery, navigation, hook interception, session construction and executor judging; retained C1 identity rows, profile-load record and NVRAM seed; T15b leak analysis and sibling layout; T15c findings and reader analysis; T9b setter listing; T3b mapped-setter analysis.

   Isolation, run and baseline-diff audits were also checked. No emulator, submitted script or Ghidra session was run. Review operations only read and hashed existing files.

3. **Hash verification:** All **114 manifest file entries MATCH**: two inputs, 19 sources and 93 outputs. All 93 recorded output lengths MATCH. Grouped names below identify separate recomputed entries.

   - **MATCH — inputs:** `inputs/00_0100_50000020.decoded.bin`; `inputs/02_0106_458c0020.decoded.bin`.
   - **MATCH — local sources:** `brief.md`; `TASK.md`; `templates/result.md`; `audit/previous-review.md`.
   - **MATCH — T15 sources:** `decision-run3.md`; `decision-design-v5.md`; run `20261127-101437/work/design_v5.md`; that run’s `work/harness/plan_v7.mjs`, `afon_hooks_v13.mjs`, `real_v14.mjs`, `exec_v11.mjs`; and `work/out/t15r3-identity/nvram-p-a-save.json`, `session-p-a-open.jsonl`.
   - **MATCH — T15b sources:** run `20261125-145956/work/out/layout-ui.json`, `leak-trace.md`.
   - **MATCH — T15c sources:** run `20261125-175153/work/result.md`, `work/out/readers.md`.
   - **MATCH — other sources:** T9b run `20261119-153249/work/out/disasm-setter-b1.txt`; T3b run `20261119-063452/work/out/stock-target-screen.md`.
   - **MATCH — report and scripts:** `work/result.md`; `work/scripts/correct.mjs`, `manifest.mjs`, `trace.mjs`.
   - **MATCH — analysis outputs:** `work/out/c1-trace.md`; `stock-control.md`; `cmd/ledger.md`.
   - **MATCH — command records:** each of `command.txt`, `exit.txt`, `stdout.txt`, `stderr.txt` with prefixes `work/out/cmd/00-`, `00a-`, `00b-`, `00c-`, `00d-`, `01-`, `03-`, `04-`, `05-`, `06-`, `07-`; additionally `script-exit.txt` with prefixes `00c-`, `00d-`, `06-`, `07-`.
   - **MATCH — original session records:** each of `calls.jsonl`, `hits.jsonl`, `ops.jsonl`, `scans.jsonl`, `session.jsonl`, `summary.json` under each of `work/out/hooked-unset/`, `hooked/`, `stock/`, `locate/`.
   - **MATCH — correction session records:** each of `calls.jsonl`, `hits.jsonl`, `ops.jsonl`, `points.json`, `session.jsonl`, `summary.json`, `witness.jsonl` under each of `work/out/stock-witness/`, `loaded/`.

   The manifest covers every other file under `work/`. Its SHA-256, `8eb286083a4f6ea9ca50a635f829a74bda4e2b4399b9fa994a5b1aeb6c19f03b`, matches the harvest audit. `brief_sha256` matches. The audited OM-Emu diff matches `61cd1327…7702` after CRLF-to-LF normalization. Retained round-1 session records, command captures and `trace.mjs` match their archived round-1 hashes.

4. **Claim-by-claim:** Findings in `result.md` §6:

   - **6.1 — CONFIRMED.** Session 03 calls and watches show live stores of 5 and 10 at `0x6295946c` and its alias.
   - **6.2 — CONFIRMED.** Operation snapshots preserve the five specified working-copy indexes. This does not establish preservation of every other index.
   - **6.3 — CONFIRMED.** The setter listing shows the byte compare/store path at `0x60063546`–`0x60063550`.
   - **6.4 — CONFIRMED.** Assign reads working-copy index 163 as 2 through `0x60063a58` while live holds 5.
   - **6.5 — CONFIRMED.** Locate watches show both stores of 7. Stock session 06 records the store of 5 at `0x629258dc`, the `0x8b64[163]` setter entry, and the unchanged dword at `0x62954dc0`.
   - **6.6 — CONFIRMED.** T15b’s sibling layout identifies both bases and keys.
   - **6.7 — CONFIRMED as arithmetic; bank interpretation remains INFERRED.** Independently calculated scan gaps comprise 22 gaps of 9024 bytes and two exceptions. The address and index arithmetic follow.
   - **6.8 — CONFIRMED.** Recall setter arguments and return `0x6041987e` match. Session 06 records a changed destination: 10 is replaced by 5.
   - **6.9 — CONFIRMED within the stated source limitation.** Setter arguments, mapped-setter return `0x604193c7`, live stores and readbacks agree. The upstream pose-copier load remains unobserved.
   - **6.10 — CONFIRMED.** Session 04 uses stock image, `hooks:false` and no candidate overlay. Its call and watch files equal session 03’s after operation-prefix normalization; live Recall returns 2.
   - **6.11 — CONFIRMED for sampled endpoints.** Fresh sessions 03 and 04 retain the specified cells and all-`ff` mirror. The report now limits this claim appropriately.
   - **6.12 — CONFIRMED.** Stock witness records show working-copy 5, Assign’s slot store of 5, working-copy 10, Recall’s slot read of 5, restoration to 5, and final working/live getter values of 5. Steps 3–5 have the reported call counts; correction-session drop counters are zero.
   - **6.13 — CONFIRMED for sampled endpoints.** Session 07 decodes the retained profile. Cells and all 71 mirror bytes match before Assign, after Assign and after Recall.
   - **6.14 — CONFIRMED as a bounded inference.** The direct live poke fails as a stock witness; the working-copy setter succeeds for this boot and value pair. Design §4 separately establishes the profile/mirror preservation intent.

   Other numbered result sections:

   - **§1 — CONFIRMED:** task identity and corrected brief hash.
   - **§2 — CONFIRMED:** input hashes and the distinction between unpacked `.0101.bin` and decoded input 0106. Repository provenance agrees with the supplied audits.
   - **§3 — SUPPORTED-NOT-INDEPENDENT for launch provenance; CONFIRMED for record contents.** The ledger lists four original sessions and two correction sessions. New host-status files contain 0 and are separate from script-written exit files. The original launching-shell transcript is not retained here.
   - **§§4–5 — CONFIRMED:** cited materials and output inventory are present.
   - **§7 — CONFIRMED:** evidence mapping supports the findings.
   - **§8 — CONFIRMED within its boundaries.** The stock restoration and loaded-profile endpoint checks pass. The report correctly distinguishes `runZone` completion from persistence-relation judging.
   - **§9 — CONFIRMED:** novelty, prior findings and the MODE-255 correction agree with the records.
   - **§10 — CONFIRMED:** unresolved sibling behavior, index-240 behavior and upstream live-value sourcing are disclosed.
   - **§11 — CONFIRMED as a bounded recommendation:** the proposed working-copy witness follows from session 06; owner control over harness changes is retained.
   - **§12 — CONFIRMED as disclosed deviations**, with launch-history provenance limited as above.

5. **Contradictions with established findings:** The stock result contradicts the live-key witness assumption in design §4 and the accepted-witness paragraph of `decision-design-v5.md`. It supports the intended profile-preservation requirement.

   Recorded MODE 255 corrects `decision-run3.md`, “The failure — The witness,” which states MODE 0. The report identifies both discrepancies.

6. **Alternative explanations** not excluded by the evidence:

   - Endpoint equality cannot exclude transient profile or mirror changes within an operation.
   - One boot, one value pair and one loaded profile do not establish general behavior across all profiles or C1–C4.
   - The upstream source of the live setter argument and the differing `0x8b64` behavior remain unresolved.
   - Retained command files support the stated launch history but do not independently exclude omitted launches. Round-1 exit files remain internally written intended codes.

7. **Scope and safety:** The isolation audit reports zero violations; the run audit reports unchanged workspace and inputs. Existing OM-Emu modifications match the pinned baseline. Submitted observer wrappers forward to previous hooks, and no hook-answer replacement was found.

   Locate’s deliberate working-copy write is disclosed diagnostic stimulus, separate from faithful-sequence evidence. Correction-round A/B writes and seed loading are authorized by brief §4. The ledger records four original emulator sessions, within five, and two additional correction sessions, within two; dry imports return before session startup.

   Candidate runs use the existing emulator overlay. Stock controls omit it. No new firmware-image construction, hardware recommendation or review-time write was found.

8. **Required corrections** and **optional improvements**.

   Status of the five round-1 required corrections:

   1. **DONE.** Stock session 06 demonstrates A = 5 restored after B = 10, with slot reads, destination writes and final working/live readbacks.
   2. **DONE.** Fresh-state claims are narrowed; session 07 separately supplies loaded-profile endpoint evidence.
   3. **DONE.** Resource hashes are distinguished, and bank stride derives from scan spacing.
   4. **DONE, with provenance limitation.** Intended script codes are distinguished from reported externally captured statuses. Sessions 06 and 07 have separate host-status files; `correct.mjs` writes only their script-status files. Independent verification of the launching-shell capture is unavailable from this package.
   5. **DONE.** Numbered findings use the required evidence classes; PASS/BOUNDARY wording and the manifest are updated.

   Required corrections: none.

   Optional improvements: retain the exact launching-shell commands and status output; investigate the `0x8b64` and index-240 discrepancies; watch profile/mirror writes if preservation throughout each operation must be established.