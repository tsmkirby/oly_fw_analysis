# T13d review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS — **ACCEPT-CODE-WITH-CHANGES**.

   The fixed-size hook change matches the corrected owner decision. Two minimal corrections remain before the next run: repair the mode check and accurately describe the concrete core-session regression risk.

2. **Baseline checked:** Read `TASK.md`, `review-brief.md`, `brief.md`, `templates/review.md` and `work/result.md` completely.

   Reviewed the Round 6 files and their differences from the accepted versions; the manifest, freeze, retained test results, scratch fingerprints and fake-launch records; `audit/previous-review.md`, the T13b decision, both T13f decisions, the T13g decision and the owner’s deadline decision.

   Research checked: T5 `target-bytes.md`, including “Which byte is which” and “Records”; T14 `listings/converter.txt`; T9d validation constants and seed-a observations; T13b retained core identity states and operation logs.

3. **Hash verification:** Using zero-based manifest indices:

   - `inputs[0]` through `inputs[407]`: each **MATCH**.
   - `sources[0]` through `sources[91]`: each **MATCH**.
   - `outputs[0]` through `outputs[501]`: each **MATCH**.
   - `brief_sha256`, `result_sha256`, `freeze_sha256`: each **MATCH**.

   All **1,002 manifest file entries** match; declared lengths also match. All **500 frozen files** match hashes and lengths. Each of the four frozen directories contains exactly its listed files.

   External freeze digest **MATCH**: `88d1b7648469b997b8e298be02d5042a5bdcf9838a1c3c11adc460d2d96a1813`.

   All **92 test-source fingerprints** match submitted and scratch copies. Both fixture fingerprints match. The two retained test-result copies match. All **58 declared reused files** match T13.

4. **Claim-by-claim:**

   - **V10 change 1 — CONFIRMED.** The hook diff adds only the documented fixed-size logic and comments. The set `{0,1,2,3,5,10}` matches T5’s table and T14’s converter paths. `profileZone()` duplicates the `RET_ZONE` bank-and-fallback rule. The new answer is confined to `inWriterForAfon`, key `0x1dd1`, indices 0–1. Custom-zone handling, editor routing, display-size hook and sessions without this hook retain their previous paths.
   - **V10 change 2 — CONFIRMED.** Seed-a owner-2 expectations now use T9d `SMALL`; the five corresponding edges are 2, 5, 8, 9 and 10. `WRITER_A` is no longer used as an expectation.
   - **V10 change 3 — CONFIRMED within the toy model.** `fake_v4` supplies fixed sizes for the seeded fixed-zone case. This does not establish real emulator behavior.
   - **V10 change 4 — CONFIRMED except for one missed version update.** The execution/import cascade selects the new modules, and real mode requires `afon_hooks_v8`. However, `exitcheck_v10.mjs:14` still forbids `fake_v3.mjs`, leaving the current `fake_v4.mjs` unrecognized by the real-mode forbidden-load check.
   - **Validation 1 — CONFIRMED for the submitted diff.** The source test checks preservation of v7 lines and permitted additions. Its broad regular expression is weaker than an exact diff assertion.
   - **Validation 2 — CONFIRMED for test logic; SUPPORTED-NOT-INDEPENDENT for execution.** The test installs the actual hook and calls its actual `applyWriter()`, exercising the writer flag, getter substitutions, consumer publication and half-buffer restoration. Firmware execution is replaced by an explicitly identified stand-in. It does not test native writer arming or firmware conversion.
   - **Validation 3 — CONFIRMED.** The assertions check all five seed-a owner-2 expectations against the literal T9d record.
   - **56/56 tests, six fake launches and real-mode refusal — SUPPORTED-NOT-INDEPENDENT.** Retained records consistently report these outcomes. Fake launches have `ok:true`, `valid:false`; real proof rejects the fake identity.
   - **Mutation execution — SUPPORTED-NOT-INDEPENDENT.** The old hook logically supplies 3,3 in this controlled case, making the claimed failure plausible. No retained mutation execution record independently establishes that run.
   - **Core-risk paragraph — WRONG in reference attribution and incomplete in assessment.** Candidate AF-ON press targets use the named **K1e S1 half-target** reference, not K2. T13b retained candidate Small profiles with 3,3 cells and 3×3 expected records. V10 changes those writer answers to 1,1. Several fixed-zone `zcand` references likewise retain larger sizes. This is a concrete expected regression against unchanged relations, rather than merely an unidentified possibility.
   - **Historical numbered claims — SUPPORTED-NOT-INDEPENDENT as history**, with implementation preservation confirmed by hashes and diffs. Historical “no emulator run yet,” filenames and freeze counts do not describe v10.

5. **Contradictions with established findings:** The core-risk attribution conflicts with `relations_v3.mjs`, “Ten-byte records,” and T13b’s named K1e press reference.

   The fixed-size change itself agrees with `audit/t13f-decision-size.md`, “Owner’s answer,” which supersedes the earlier profile-size decision. Historical deadline commentary retains the qualifications recorded in `audit/previous-review.md` §4.

6. **Alternative explanations** not excluded by the evidence.

   Controlled tests do not establish successful firmware execution, native arming, rendered frames or display reproduction. An identity failure may arise from the identified core-reference mismatch before display testing begins. Actual-time deadline failures remain possible.

7. **Scope and safety:** This review made no writes and ran no tests, launcher, freeze maker or OM-Emu. Inspection and hashing used read-only commands.

   No new emulator modification, installable-image construction or hardware recommendation was identified. Inherited image preparation remains in-memory and emulator-only.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections:

   1. Add `fake_v4.mjs` to the real-mode forbidden loads in `exitcheck_v10`. Add a regression assertion that a real-mode inventory containing that load is rejected. Regenerate affected tests, freeze and manifest.
   2. Correct the result’s core-risk paragraph: name the K1e press reference and identify the retained fixed-zone size mismatches. Carry this expected regression into the new run brief; do not silently relax the core relations.

   Optional improvements: retain mutation output and source fingerprints; tighten the source-diff assertion; exercise linked banks with distinct zone values.

   After these corrections, the staged run can proceed as a regression attempt. Successful core or display acceptance is not established.