# T15 review (Codex Sol, read-only)

1. **Verdict:** REJECT — **REJECT-DESIGN**. V4 resolves several earlier requirements, but its fixture and full-mirror assertions conflict with accepted behavior. Independent press expectations and regression inputs also remain incomplete.

2. **Baseline checked:** Read `TASK.md`, `review-brief.md`, `brief.md`, `work/result.md`, both designs, `audit/previous-review.md`, and the review template completely.

   Read all five named basis documents, including T13 design v2 §§0–9 and `PROJECT-STATE.md` §6; FEATURE-SPEC’s revised persistence requirement; all seven specified accepted harness modules; T10 `accept_t10h.mjs`; codec v2 and its tests; and OM-Emu’s host NVRAM and document-fold implementations. Also inspected factory slots, identity sealing, accepted run-4 states, and clock initialization.

   No harness, tests, emulator, or Ghidra process was run. Checks used read-only file inspection and hashing.

3. **Hash verification:** No T15 evidence manifest was supplied.

   - Accepted freeze: recomputed SHA-256 `28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb` — **MATCH**.
   - All 109 files in `work/harness/`: individually hashed against the retained accepted run-4 harness — **MATCH**, with equal file counts.
   - Run-4 `identity.json`: recomputed SHA-256 `3d82b5026600fd0443b0bf07b3782ff0db5b01d4076243b8bb6f649d217dc748` — **MATCH** against its seal and accepted review.
   - No other manifest entries were recomputed.

4. **Claim-by-claim:** `result.md` contains no numbered claims.

   - **CONFIRMED:** V4 exists and declares that it supersedes v3. The harness remains identical to the accepted source.
   - **SUPPORTED-NOT-INDEPENDENT:** Original copy provenance, absence of earlier T15 execution, and historical “no code was written” statements. The supplied tree is consistent with them.
   - **OVERSTATED:** V4 §10 claims all eight corrections are answered. Their dispositions are:

   1. **DONE — §§5, 5.2:** EXIF 8 now has an edit, store/reopen coverage, an independent stock reference, and a bank-2 discrimination assertion. The incompatible profile fixture still needs correction below.
   2. **WRONG — §§3, 5.1–5.3:** The specified T8d operations do not produce T10b `PROFILE_A`. Accepted run-4 `candidate-e-ok-up` has zones `2/2/2`, landscape position `292`, dimensions all `3`, and steps all `1`. After `candidate-p-menu-up`, EXIF 6 position is `409`. These contradict the proposed fixture’s zones `2/6/1`, positions `529/532/418`, and custom arrays. Additionally, B’s pre-save press has no independent expected record; comparing reopened B with that press can preserve a consistently wrong conversion. Release reference operation IDs are promised but not actually named. The independent `p-fresh` anchor is adequately specified.
   3. **DONE — §5.4:** The revised K2 control removes edits and requires live-state equality, unique key-image location, expected payload, nonempty difference, equal lengths, and identical E. This repairs the control’s structure; its payload expectation depends on fixing correction 2.
   4. **WRONG — §§1.1, 5.1:** The field offsets, aliases, and unset bookkeeping are specified correctly. However, canonical reconstruction does not preserve the accepted editor mirror. At accepted `candidate-p-menu-up`, unencoded `0x88b2[0]`, mirror offsets `0x22–0x23`, is `409`; the proposed canonical constructor restores factory value `526`. Full-mirror equality therefore rejects the accepted edit. Detecting this loss is useful, but does not resolve it.
   5. **DONE — §2:** Chained inherited documents, ordered folding, teardown capture, full-document hashing, and reproduction binding are specified. Fixed clock input belongs to the hashed plan and applies only to persistence sessions. This matches OM-Emu’s host persistence mechanism at design level.
   6. **NOT DONE — §5.6:** Input extension, observation matching, timing/refresh comparison, and permitted differences are described. However, the input list omits `identity.json`, which contains the full states. The seal contains only metadata; `log.jsonl` retains compact states. Decision-run4 and its review do not enumerate the promised individual hashes for all listed files. A concrete authenticated input chain remains necessary.
   7. **NOT DONE — §§4, 7:** Save order and fresh posted-M/status-zero witness match T10; exact reset selection and complete art traces improve the design. The C1 witness still needs distinct legal `v1/v2` values and verified readback after each write. Otherwise a failed second write plus skipped Recall can leave `v1` and pass. Per-key save witnesses are required generically but their expected checkpoints remain unspecified.
   8. **DONE — §§0, 1.3–1.4, 9–10:** Deferred editor-exit storage, changed-record reload while closed, getter/setter callback exclusion, and store→reload→writer ordering are explicit. Reload/writer collision fails closed. Getter counts are reconciled, and remaining FEATURE-SPEC decisions are explicitly deferred.

   - **CONFIRMED, design-level:** Explicit load arming, saved-bank mapping `0/4/2`, encode rejection, setter readback, named-cell protection, and corruption handling are sound choices. Implementation remains unreviewed.
   - **UNSUPPORTED:** Every proposed relation has an independent source and rejects wrong values; the B press and C1 counterexamples remain.

5. **Contradictions with established findings:**

   - V4 §§3/5 conflict with accepted T8d edit outcomes and codec v2’s actual `PROFILE_A`, as detailed above.
   - V4 §§1.1/5.1 conflict with the accepted editor’s change to unencoded mirror `0x88b2[0]`. T13 design v2 §4.2 preserves the editor-derived mirror.
   - V4 §5.6 cannot obtain full identity states from the listed inputs; T13 design v2 §4.1 and `seal_v1.mjs` place those states in `identity.json`.
   - No contradiction with Q7 authorization or the explicitly limited FEATURE-SPEC scope.

6. **Alternative explanations** not excluded by the evidence.

   B could produce the same incorrect target before and after reopening. C1 could pass without a successful second witness write or Recall. Compact run-4 logs could conceal changes to omitted state fields.

   The two-boot model establishes emulator reload semantics only; it does not establish physical power loss, flash durability, or hardware behavior.

7. **Scope and safety:** This review made no writes. `work/out/` contains no T15 execution artifacts. The inspected accepted session code constructs emulator overlays in memory and writes evidence under `work/`; no installable image or hardware recommendation appears in the result or design. A historical audit of all writes and OM-Emu changes was not performed.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections:

   1. Reconcile profile A with the actual editor operations. Freeze explicit expected profiles, mirrors, and encodings with valid provenance. The cited T10b unit-test stdout reports counts, not the proposed encoded byte fixture.
   2. Resolve unencoded mirror state before requiring full equality. Define how meaningful editor changes are preserved or independently reconstructed, including `0x88b2[0]`; demonstrate compatibility with accepted edits.
   3. Independently anchor B’s pre-save presses to stock reference operations or independently derived records. Name release reference operation IDs and freeze B’s exact values.
   4. Include run-4 `identity.json` and specify authentication of every regression input through pinned hashes or an authenticated manifest/launcher record. Consume those inputs through the extension.
   5. Complete operation witnesses: distinct legal C1 values, verified intervening readbacks, and explicit save checkpoints. Add negative cases for a failed second C1 write and skipped Recall.

   Optional improvements: Retain an armed-session half-press/display preservation check.

   Answers to v3 §8: **Q1** accept deferred editor-exit storage; **Q2** accept changed-record reload with the stated callback exclusion and collision guard; **Q3** retain explicit arming and complete the regression inputs; **Q4** retain the added EXIF 8 coverage; **Q5** accept the save side effect subject to demonstrated control equivalence and the strict M/E comparison.