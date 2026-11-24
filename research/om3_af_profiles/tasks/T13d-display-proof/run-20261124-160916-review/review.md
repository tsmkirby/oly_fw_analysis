# T13d review (Codex Sol, read-only)

1. **Verdict:** ACCEPT — **ACCEPT-CODE**.

   V11 is ready for a new six-process run-only stage. This accepts the code, not successful display proof.

2. **Baseline checked:** Read `TASK.md`, `review-brief.md`, `brief.md`, `templates/review.md` and `work/result.md` completely.

   Reviewed the v11 modules, their differences from v9, the accepted hook and adapter, freeze, manifest, retained outputs and `i-final` scratch evidence.

   Research checked: the previous review; T13b decision and identity records; T13f decisions, including the superseding “Behave like stock” decision, and findings 2–5 and 14–16; T13g decision; T5 “Which byte is which” and “Records”; T14 converter listing; T9d constants and seed-a observations; run-2 core and seed-a logs; the owner’s deadline decision.

3. **Hash verification:** Using zero-based manifest indices:

   - `inputs[0]` through `inputs[407]`: each **MATCH**.
   - `sources[0]` through `sources[99]`: each **MATCH**.
   - `outputs[0]` through `outputs[509]`: each **MATCH**.
   - `brief_sha256`, `result_sha256`, `freeze_sha256`: each **MATCH**.

   All **1,018 manifest file entries** match. Declared lengths match. No file under current `work/out/` is omitted.

   External freeze digest **MATCH**: `80e9f493e3631dc4500387f3bc532bd3bd4b97a0fb4f7e069f439cdd0a812a49`.

   All **508 frozen files** match hashes and lengths. The four frozen directories contain exactly their listed files.

   All **100 test-source fingerprints** match submitted and scratch copies. Both fixture fingerprints and both test-result copies match. All **58 declared reused files** match T13. The hook matches both checked T12 copies. The hook, adapter, gate, plan and recorder match the retained v9 scratch copies.

4. **Claim-by-claim:**

   - **Previous correction 1 — DONE.** Real-mode checks reject `fake_v3`, `fake_v4`, `fake_v5`, `afon_hooks_v8` and `real_v8`, and require `afon_hooks_v7`. The added regression assertion checks rejection of each listed fake adapter.
   - **Previous correction 2 — DONE.** The core-risk paragraph names the K1e S1 half-target reference and retained 3×3 Small records. Withdrawing the v10 hook removes the identified size regression. Core relations remain unchanged.
   - **V11 change 1 — CONFIRMED.** `isTakeover()` selects edges 2, 5 and 8 from `OWNERS`. Seed-a expects `WRITER_A` there and T9d `SMALL` at held edges 9 and 10. Seed-b and K2 retain their existing records. The source strings distinguish writer and reconcile expectations. No core, frame, deadline or preservation relation is relaxed.
   - **V11 change 2 — CONFIRMED within the toy model.** Half-press while AF-ON remains held changes the seeded fixed-zone record to 1×1; the drawn frame retains its previous representation until ownership changes. This matches run-2 e9’s unchanged frame and changed record. It does not establish firmware execution.
   - **V11 change 3 — CONFIRMED.** The real-mode import path selects `real_v7`, which imports `afon_hooks_v7`. The reviewed dependency graph does not select withdrawn v10 modules or fake adapters; the parent checks reject the specified prohibited loads.
   - **V11 change 4 — CONFIRMED.** Hash comparisons establish preservation of the named accepted components.
   - **V11 change 5 — CONFIRMED.** Launcher, child, executor, freeze maker and tests consistently select the v11 cascade.
   - **Validation 1 — CONFIRMED for test logic.** Literal assertions cover all five seed-a owner-2 edges, seed-b takeover/held cases, and rejection of a writer record at e9 with the corrected source label.
   - **Validation 2 — CONFIRMED for test logic.** Assertions require the specific fake-load rejection message. The `real_v7` assertion establishes only that its load is not forbidden, as claimed.
   - **55/55 tests, six fake launches and real-proof refusal — SUPPORTED-NOT-INDEPENDENT.** Retained records consistently report these results. Fake launches have `ok:true`, `valid:false`; real proof reports `identity mode fake != real`. Tests were not rerun.
   - **Run-2 history — CONFIRMED from retained records.** All 324 core operations passed, followed by seed-a e0–e8. E9 failed only the old target expectation: actual 1×1 versus expected 3×3; its frame remained unchanged.
   - **Deleted development-run explanation — SUPPORTED-NOT-INDEPENDENT.** The note discloses deletion of `i-try1`; its claimed 14 failures cannot be independently checked.
   - **Historical numbered claims — historical only.** They do not establish current filenames, counts or run readiness. The historical v6 paragraph pairs the current digest with its old 472-file count; the current freeze independently contains 508 files.

5. **Contradictions with established findings:** None in the operative v11 changes.

   The latest owner decision, “Owner’s answer,” supersedes the earlier size decisions. T13g, “Established on the faithful session,” supports converter-produced 1×1 and writer arming only when ownership enters 2. T9d observed `SMALL` even at e8; v11 correctly attributes its takeover expectation to the combined-hook writer rather than presenting it as the T9d record.

6. **Alternative explanations** not excluded by the evidence.

   Fake and controlled tests do not establish native execution, successful display reproduction or completion of the remaining real sessions. Later edges or sessions may still fail. Actual-time deadline failures remain possible. The unchanged historical “invariant” comment supplies no return-time bound.

7. **Scope and safety:** This review made no writes and ran no tests, launcher, freeze maker or OM-Emu. Inspection and hashing used read-only commands.

   No new emulator modification, installable-image construction or hardware recommendation was identified. Inherited image preparation remains in-memory and emulator-only.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections: none.

   Optional improvements: explicitly test K2 expectations and rejection of the two withdrawn real modules; preserve future failed development-run evidence; correct the historical v6 digest/count pairing.

   The new run brief should specify `launch_v11`, the verified v11 digest and fresh tags, retain first-failure stopping, and carry forward the actual-time deadline reading and historical-comment qualification.