# T13d review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS — **ACCEPT-RUN-WITH-CORRECTIONS**.

   The records support emulator display acceptance under “Judge real times,” “Behave like stock,” and “Record, don’t fail.” Two report corrections are required. No rerun is required by these findings.

2. **Baseline checked:** Read `TASK.md`, `review-brief.md`, `brief.md`, `templates/review.md` and `work/result.md` completely.

   Reviewed the manifest, freeze, all six processes’ launch and completion records, inventories, logs, identity seal, display session records and all eight refresh records. Read the relevant v12 launcher, exit-check, executor, plan, reproduction, seal, adapter and recorder sources.

   Research sections read: the previous ACCEPT-CODE review; the three owner decisions; T13h’s six corrections, “Established” and “What follows”; the run-3 decision; T13b’s acceptance and limits; T13c’s accepted findings and carried constraints; T9d’s owner/target/frame definitions and reference records. Also checked isolation and run-audit metadata. Superseded directories were not accessed.

3. **Hash verification:** Using zero-based manifest indices:

   - `inputs[0]` through `inputs[2]`: each **MATCH**.
   - `sources[0]` through `sources[2]`: each **MATCH**.
   - `outputs[0]` through `outputs[301]`: each **MATCH**.
   - `brief_sha256`: **MATCH**.

   All **308 manifest entries** match hashes and lengths. All **302 files** under the twelve run directories are listed.

   External freeze digest **MATCH**: `28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb`. All **517 frozen files** match hashes and lengths; the four frozen directories contain exactly their listed files.

   Every child output listed by its launcher matches. Extension inputs and their consumed hashes match. Identity seal **MATCH**: `3d82b5026600fd0443b0bf07b3782ff0db5b01d4076243b8bb6f649d217dc748`, **2,884,076 bytes**, **436 rows**. Seal, plan, freeze and real-mode bindings agree. The four report/implementation files checked against audit harvest hashes also **MATCH**.

4. **Claim-by-claim:**

   - **§1 — CONFIRMED.** Task, brief version and emulator-only scope agree with the records.
   - **§2 — CONFIRMED.** Brief, freeze and input hashes agree.
   - **§3 — CONFIRMED for retained execution evidence; SUPPORTED-NOT-INDEPENDENT for exclusivity.** Six successful launcher records appear in the required order, without overlapping intervals. Their commands, durations and child exits agree with the report. Retained receipts cannot independently prove that no additional process was started.
   - **§4 — SUPPORTED-NOT-INDEPENDENT.** The named evidence exists; the author’s reading history is self-reported.
   - **§5 — CONFIRMED for file coverage.** There are 302 launcher-output files, all manifested. “Files created” is incomplete without the temporary files admitted in §12.

   **§6 findings:**

   - **Finding 1 — CONFIRMED.** All six exits report `ok:true`, `valid:true`, `mode:"real"`, child exit 0 and empty problems. Completions are successful; stderr files are empty.
   - **Finding 2 — CONFIRMED for recorded counts and coverage.** Operations are **436, 324, 30, 30, 29, 23**; relations are **1862, 1096, 208, 208, 199, 151**, with zero failures. Reproduction counts and press references agree. Operation logs match completion order; later runs match the corresponding identity subsets.
   - **Finding 3 — CONFIRMED.** No log row has `pass:false` or `active:true`; only the plan row lacks `pass`.
   - **Finding 4 — CONFIRMED.** Each execution set contains **78** late-return rows: **20/20/19/19**, comprising **70 × 16,682,820 ns** and **8 × 33,365,640 ns**. Display-process rows agree with identity rows and stdout. Their actual times remain in the judged sample lists.
   - **Finding 5 — CONFIRMED for timing; WRONG for whole-row JSON equality.** All 48 edges retain samples within **599,607,940 ns** of `t0`, with none before `t0`. Reported per-edge maxima match. However, every identity/display edge pair differs at `sourceMap.fields`: identity records `"recorded (identity pass)"`; reproduction records a field-source object. All other top-level fields and `sourceMap.relations` agree.
   - **Finding 6 — CONFIRMED.** Seed-a takeover edges **2, 5, 8** contain the writer record; held edges **9, 10** contain the reconcile record, under the stated relation sources.
   - **Finding 7 — CONFIRMED independently.** The expected target bytes agree with `relations_v4` and the owner’s two-step rule, beyond merely relying on empty problem arrays.
   - **Finding 8 — CONFIRMED.** All eight refresh files have closed, stamped windows, valid timestamp placement, returned calls, declared outside categories, zero orphans and zero refused-return rows. Counts match completion and end records. Each display refresh file is byte-identical to its identity counterpart.
   - **Finding 9 — CONFIRMED.** Frame-key counts and distinct return sites match. In session order seed-a/seed-b/k2/k1, counts are **38/38/32/0** for `0x1dd1`, **31/31/28/0** for `0x1e01`, and **45/45/45/38** for `0x1e71`.

   - **§7 — CONFIRMED.** The cited records support the findings, subject to the equality correction.
   - **§8 — CONFIRMED with the same equality correction.** Independently checked owner, target, half-target, frame geometry/counts, deadline and preservation for all display edges using full identity states and matching reproduced observations. Every settle time appears in the refresh samples; each final sample signature matches the judged frame. Window/call/sample counts are **33/179/220**, **33/179/220**, **33/167/223**, **33/165/223**. Inventory terminators, sequence numbers and chains recompute correctly: **654/656/656/656/656/655 entries**. Required real modules loaded; forbidden modules did not. Nonces and flag digests agree. Full-field reproduction beyond the compact persisted observations remains **SUPPORTED-NOT-INDEPENDENT**, based on accepted code and successful completion.
   - **§9.1–2 — CONFIRMED.** These are new run records; the earlier recorder failure agrees with the run-3 decision.
   - **§10.1–3 — CONFIRMED.** Prediction overruns are distinct from deadline failures; matching absolute times are recorded; other frame keys are counted without enumeration.
   - **§11 — SUPPORTED-NOT-INDEPENDENT.** This is a recommendation, not additional evidence.
   - **§12 — CONFIRMED as a disclosed deviation.** Creating and subsequently deleting counting-script files violates brief §0. Deleting them does not restore compliance. Their paths and timing are not supplied.

5. **Contradictions with established findings:** None in the substantive display results.

   Deadline results follow the owner deadline decision, “What follows”; writer/reconcile targets follow the size decision, “Behave like stock”; returned outside calls follow the recorder decision, “Record, don’t fail.”

   The run does **not** establish absence of AF target/display reads outside refresh windows. `0x1dd1` and `0x1e01` occur in all three AF-ON sessions and are absent from `disp-k1`. Generic outside-window getter activity occurs in stock too.

6. **Alternative explanations** not excluded by the evidence.

   The stock comparison does not isolate why the AF-ON sessions make those additional reads. Category `frame` records edge-phase calls; it does not prove that each call originated in display drawing.

   Matching runs establish reproducibility for this pinned emulator and scenario. They do not establish hardware behaviour, the unresolved stock AF-ON press reference, all lifecycle/persistence requirements, or completion criterion A. Retained outputs also cannot exclude unrecorded host actions or reconstruct deleted temporary files.

7. **Scope and safety:** This review made no writes and ran no emulator, launcher, tests or freeze maker. Read-only PowerShell checks were used because `node26` was unavailable.

   Isolation metadata reports zero violations and unchanged protected workspace/inputs; current frozen files match. No new installable-image construction or hardware recommendation was identified. Emulator image preparation is inherited from accepted code.

   The report admits unauthorized temporary-file creation and deletion. It provides insufficient detail to determine those files’ locations; this must not be represented as full brief compliance.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections:

   1. Correct §6 finding 5 and §8’s whole-object JSON-equality claims, including the owner-2 paragraph. State that observations, timing, identities and relation sources agree, while `sourceMap.fields` intentionally differs.
   2. Expand §§5 and 12 to identify the extra counting-script files, their locations, purposes and creation/deletion timing. Explicitly acknowledge the brief §0 violation and distinguish supported six-process execution from independently proven exclusivity.

   Optional improvements: explicitly state display acceptance under the three owner decisions, while preserving the limitations above and the AF-ON/stock difference in outside-window reads.