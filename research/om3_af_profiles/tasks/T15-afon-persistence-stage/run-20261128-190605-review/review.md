# T15 review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS (**ACCEPT-CODE-WITH-CHANGES**). The frozen v23 plan uses the adopted Left seek in all five save sequences. Before run 7, close the new action’s validation gap so a malformed seek cannot deliver a commit key.

2. **Baseline checked:** Read `TASK.md` and `review-brief.md` completely. Reviewed the workspace run-6 brief, the research copy of the run-7 brief §§0–3, the v23 section of `work/result.md`, the implementation manifests, the freeze, and the retained validation records. Checked the v22 review, the run-6 report and decision, the T15g decision and trial records, and design v5 §4. Compared the v23 modules with their v22 predecessors.

3. **Hash verification:**

   - Current manifest inputs **426/426 MATCH**, sources **242/242 MATCH**, and current outputs **1,502/1,502 MATCH**, including listed byte counts. The **16,568** superseded output entries were outside this recheck.
   - The workspace brief, result, and freeze **3/3 MATCH** the manifest. Freeze entries **668/668 MATCH**, and capture exit records **7/7 MATCH**. The freeze **MATCHES** the external pin `8b5b3e8b131ecffd7fdd07b36ffcc17da202dcbe8caa7ddd51e8c7f8cce8d6e0`.
   - Retained v22 inputs **426/426 MATCH** and sources **231/231 MATCH**, including the hook, relations, and `expect_v3`. The two retained test runs each have **242/242 MATCH** against current source fingerprints. Both T11 fixture digests **MATCH**.

4. **Claim-by-claim:**

   1. **Bounded seek — CONFIRMED.** `navtitle_v1` reads the title before each pair and after the last allowed pair. It stops on exact `2.AF`, preserves the 80 ms and 450 ms waits, and throws on exhaustion. The last-pair and exhaustion tests exercise the shared helper.
   2. **Plan — CONFIRMED for the frozen sequences.** `p-k2-save`, `p-a-save`, `p-a-open`, `p-b-save`, and `p-corrupt` each replace exactly 20 Left pairs with one seek between menu open and `cp1`. The checkpoints and other operations match v22. **OVERSTATED for malformed input.** The validator rejects the tested missing title, fractional `max`, and out-of-session action. It also accepts `key: 'ok'`, an empty title, negative or above-40 integer bounds, and negative or non-finite idles.
   3. **Gate — CONFIRMED for the frozen plan.** `gate_v13` dispatches the seek through the private adapter. At `gate_v13.mjs:21` and `:107`, the commit-presence check applies to `action: 'key'`, while `seekTitle` forwards its supplied key. An accepted malformed seek with `key: 'ok'` and a mismatched title would deliver OK edges without that presence check.
   4. **Real adapter — CONFIRMED.** `real_v20` refuses the action outside a persistence session and uses the private key delivery, the shared page-title reader, and the specified waits.
   5. **Fake and validation — CONFIRMED for the retained records.** All five toy seeks record `{ title: "2.AF", presses: 0 }`. `seekMiss` runs the shared helper to exhaustion and fails at `pk2-sv-seek` before `cp1`. Both retained test runs record 115/115 passes. The seven fake launches report `ok:true`, `valid:false`, and zero failed relations. Identity records 1,116 operations and 3,182 relations. Persist records 827 operations and 1,848 relations. The real proof launcher refused the fake identity before starting the child.
   6. **Cascade — CONFIRMED.** The launcher selects `run_v23` and pins `plan_v12`. The parent checks require the current child modules, including `navtitle_v1`, and apply the expected adapter and predecessor exclusions. The diffs contain the seek, its result logging, tests, and version updates. Generator provenance is **SUPPORTED-NOT-INDEPENDENT**.
   7. **Run-7 brief — CONFIRMED.** Research brief §2 lists exactly seven `launch_v23` commands with `t15r7-*` tags and the verified freeze pin. All six reproduction commands bind `t15r7-identity`. Section 3 requests the seek results and save checkpoints. The workspace brief still carries the run-6 commands.

5. **Contradictions with established findings:** None. The T15g decision, “Adopted” and “Decision,” supersedes the fixed 20-Left instruction in design v5 §4. The run-6 record shows `7.MF` at `pao-sv-cp1`, and the T15g trial reached `2.AF` after 25 pairs and matched K2 through `cp4`.

6. **Alternative explanations** not excluded by the evidence. The screen reads can advance emulator time to a frame boundary, so the specified waits alone do not establish identical elapsed timing. The T15g trial delivered each edge as a separate gate operation. v23 delivers them inside one operation. The fresh 20-pair stop and the composed v23 path still need real-run confirmation. A later M comparison failure could reflect stock menu memory, as T15g notes. The comparison remains strict.

7. **Scope and safety:** The review used read-only file inspection and hashing. No tests, launcher, emulator, or Ghidra were run. The existing isolation audit reports zero violations. The v23 changes introduce no out-of-scope writes, unapproved OM-Emu changes, firmware image construction, or hardware recommendations.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   1. Restrict `seekTitle` to Left in both plan validation and gate dispatch, before any edge is delivered. Validate a nonempty title, an integer bound from 0 through 40, and finite nonnegative waits. Add a negative test showing that an OK seek is refused before delivery and cover the invalid numeric values. Regenerate the validation records and freeze, then bind the seven run-7 commands to the corrected pin.

   Optional improvements: None.