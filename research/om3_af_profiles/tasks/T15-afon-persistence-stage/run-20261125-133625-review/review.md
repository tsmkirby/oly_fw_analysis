# T15 review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS — **ACCEPT-DESIGN-WITH-CHANGES**.

   V5’s codec extension and persistence architecture are sound at design level. Three corrections remain: inconsistent expectations for A’s `current`, B’s missing store trigger, and B’s omitted fixture prerequisites.

2. **Baseline checked:** Read `TASK.md`, `review-brief.md`, `brief.md`, `work/result.md`, designs v3–v5, all four requested audit documents, and `templates/review.md` completely.

   Read the five named basis documents, FEATURE-SPEC’s revised persistence requirement, the seven specified accepted harness modules, T10’s complete `accept_t10h.mjs`, codec v2 and its tests, and OM-Emu’s host NVRAM and document-fold implementations. Also inspected factory slots, accepted run-4 fixture states, the run-4 manifest/seal, and T15a’s corrected findings and changed-offset summary.

   No task script, test, emulator, or Ghidra process was run. Verification used read-only inspection, hashing, and retained-data calculations.

3. **Hash verification:** No T15 evidence manifest was supplied.

   Recomputed these run-4 manifest entries, checking SHA-256 and byte length; each **MATCH**:

   - `inputs`: `work/freeze/freeze_v1.json`.
   - `outputs`, under `work/out/t13d4-identity/`: `identity.json`, `identity.seal.json`, and `log.jsonl`.
   - The nine `session-*.jsonl` files: `candidate`, `disp-k1`, `disp-k2`, `disp-seed-a`, `disp-seed-b`, `k1e`, `k2`, `zcand`, and `zk1e`.
   - The four `refresh-*.jsonl` files: `disp-k1`, `disp-k2`, `disp-seed-a`, and `disp-seed-b`.

   The identity hash also **MATCHES** its seal: `3d82b5026600fd0443b0bf07b3782ff0db5b01d4076243b8bb6f649d217dc748`.

   All 109 current harness files individually **MATCH** the archived run-4 harness; file counts agree.

   The run-4 manifest’s recomputed SHA-256 is `ef77b09b48b04c4bf0db6a2a942ded21cbe86f0eedb784a68bdb3e870b5276e7`. V5 describes a future coordinator pin; no current `references.json` pin exists to compare. Other manifest entries were not recomputed.

4. **Claim-by-claim:** `result.md` contains no numbered claims.

   - **CONFIRMED:** V5 exists, supersedes v4, and follows the supplied T15a and owner decisions. The accepted harness remains unchanged.
   - **SUPPORTED-NOT-INDEPENDENT:** Historical copying provenance and absence of earlier T15 execution. The supplied tree is consistent with these statements.

   Disposition of the five v4 corrections:

   1. **NOT DONE — v5 §§3, 5.1, 9.1.** Fixture provenance is repaired: A’s stated values match the accepted `candidate-p-menu-down` mirror. However, §5.1 compares the projected profile with that fixture except only for EXIF 8 position, thereby still requiring `current = 409`. Its next assertion explicitly permits `current` to follow the last edited bank. These expectations must be reconciled and independently anchored.
   2. **DONE — §§1–2, 5.1, 9.2.** Codec v3 carries all twelve changed offsets reported by T15a, including the five previously unencoded bytes. Canonical reconstruction can therefore preserve both accepted fixture mirrors. Full-mirror equality remains appropriate.
   3. **NOT DONE — §§3, 5, 5.2, 9.3.** B now has an independent behavioral anchor: `zk1e`’s custom press/release records. Its fixture provenance and reopened release IDs are specified. But the proposed fresh-session custom segment neither reproduces all fixture prerequisites nor triggers the proposed store, as detailed below.
   4. **DONE — §§5.6, 9.4.** Full states come from `identity.json`; a pinned manifest authenticates every admitted regression file through the launcher’s input extension. Before/after verification, missing-row rejection, and permitted differences are explicit.
   5. **DONE — §§4, 7, 9.5.** C1 uses distinct legal values 5 and 10 with intervening readbacks and Recall verification. Negative cases cover the previous false-positive path. Save checkpoints now have stock-control comparisons and a fresh posted-M/status-zero witness.

   Additional checks:

   - **CONFIRMED, design-level:** Codec arithmetic: 156 payload bits, 180 field bits, four padding bits, 16 CRC bits, 25 used bytes, and one zero spare byte. The specified v2 domains and ordering remain intact; rejecting v2 records under version 3 follows the owner decision. Implementation and tests remain prospective.
   - **CONFIRMED, design-level:** Deferred editor-exit storage, explicit load arming, bank mapping `0/4/2`, callback-depth exclusion, store→reload→writer ordering, collision rejection, fail-closed encoding/readback, and named-cell protection remain sound.
   - **CONFIRMED, design-level:** Chained document folding, teardown capture, and seed/final-document hash binding match OM-Emu’s persistence interface. Fixed clocks remain confined to persistence sessions.
   - **WRONG — B’s procedure, §5:** Accepted `custom-flag-clear` is an `action: 'mode'` operation (`plan_v2.mjs:185`). Delivery calls `writeMode` directly (`real_v9.mjs:267`), bypassing `leave()`. Under the inherited store rule, this segment schedules no profile store.
   - **WRONG — B’s fixture compatibility, §§3/5.1:** The accepted B mirror has `aux90d1 = 1`, already present at `zcand-enter-custom` after the preceding zone sequence. Fresh initialization gives 2, and the custom segment’s `PAIRS` never writes `0x90d1`. Copying only that segment cannot reproduce the required full fixture.
   - **SUPPORTED-NOT-INDEPENDENT:** Every eventual relation rejects every wrong value. V5 supplies stronger anchors, but implementation review and negative tests are still required.

5. **Contradictions with established findings**:

   - V5 §5.1 gives incompatible treatment to `current`, contrary to the edited-bank behavior established by T15a review §6.6 and acknowledged in v5 itself.
   - V5’s shortened B procedure omits the prior state visible in accepted run-4 `zcand-enter-custom` and uses a direct mode clear rather than the inherited `leave()` store trigger.
   - No contradiction with the owner’s codec decision, Q7 authorization, or the explicitly limited FEATURE-SPEC scope.

6. **Alternative explanations** not excluded by the evidence.

   B could exercise correct custom-target behavior entirely from RAM without storing B. Its full-mirror assertion could fail because prerequisite state was omitted, rather than because persistence lost data. A could fail solely because its two expected projections disagree.

   The seed model establishes emulator restart semantics, not physical power-loss behavior or flash durability. C2–C4, settings save/load, external backups, and unresolved storage readers remain explicitly open.

7. **Scope and safety:** This review made no writes. `work/out/` and `work/scripts/` are empty; no T15 implementation or execution artifacts were supplied. Inspected accepted code constructs emulator overlays in memory and writes evidence under `work/`. No installable image or hardware recommendation appears in the result or designs. Historical writes and OM-Emu changes were not independently audited.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections:

   1. Define one expected A profile after the EXIF 8 edit. Independently anchor both EXIF 8 position and `current` to the stock-reference edit result; use that same profile for projection, mirror exceptions, stored payload, and reopen checks.
   2. Give B an explicit `leave()`-based exit that schedules storage. Require a completed B store and fixture-encoding cell equality before menu save; “after each store” must not pass vacuously when no store occurred.
   3. Reproduce B’s prerequisite state, including `aux90d1 = 1`, or specify separately labeled setup with independent provenance. Demonstrate that the revised sequence yields the frozen full mirror while retaining the independent custom press/release anchors.

   Optional improvements: Add explicit negative cases for missing B storage and omitted B prerequisites. Ensure the `persist` plan consumes authenticated zone-reference rows and fails if they are absent.

   Answers to v3 §8: **Q1** accept deferred editor-exit storage; **Q2** accept changed-record reload with callback exclusion and collision rejection; **Q3** retain explicit arming and authenticated regression comparison; **Q4** retain EXIF 8 edit/reopen coverage; **Q5** accept the save side effect subject to live-setting equivalence and the strict M/E comparison.