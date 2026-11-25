# T15 review brief (Codex Sol, read-only): design review

Read `TASK.md`, `brief.md`, `work/result.md` and `work/design_v3.md` completely, plus the basis named in the brief.
Also read the accepted harness in `work/harness/` (v12: `afon_hooks_v9`, `real_v9`, `session_v2`, `plan_v2`,
`exec_v6`, `relations_v4`, `exitcheck_v12`), T10's `accept_t10h.mjs` (the source of the ported operations),
codec v2, and OM-Emu's `host/nvram.mjs` and `src/lab/nvramdoc.mjs`.

Check:
1. **Coverage.** The design covers every persistence item T10 deferred, and FEATURE-SPEC's persistence requirement.
   Name anything missing.
2. **The behaviour change.** It is sound:
   - store and load points;
   - no firmware call inside a callback;
   - arming by the `load` operation;
   - the bank mapping 0, 4 and 2;
   - fail-closed encode and readback;
   - named cells protected.
3. **The two-boot model.** `nvramFrom` with the `nvramdoc` fold is a faithful power cycle in OM-Emu, and the seed is
   bound into reproduction.
4. **The relations.** Each one has a non-circular, independent source, and none can pass on a wrong value. That
   includes the store comparison against K2 and the run-4 cross-check.
5. **The ported operations.** They match T10's accepted procedures (save, reset, C1, art, flip).
6. **The design questions in §8.** Give an answer or a recommendation for each.

Rules: read-only; do not run anything. Verdict: ACCEPT-DESIGN, ACCEPT-DESIGN-WITH-CHANGES (numbered), or
REJECT-DESIGN.

## Round 2: design v4

Your round-1 review is `audit/previous-review.md`. Read `work/design_v4.md` completely. For each of your eight required corrections, say DONE, NOT DONE or WRONG, with the design section. Then check that v4 introduces no new defect, in particular:
- the canonical mirror and the full-mirror relation;
- the callback-depth guard and the store, reload and writer order;
- the run-4 comparison through the input extension;
- the C1 witness;
- the fixed clock for persistence sessions only.

Verdict: ACCEPT-DESIGN, ACCEPT-DESIGN-WITH-CHANGES (numbered), or REJECT-DESIGN.

## Round 3: design v5

A new design round, opened after the different approach (T15a) and the owner's codec decision. Read `audit/t15-decision-design.md`, `audit/t15a-decision.md`, `audit/t15a-decision-owner.md`, your v4 review `audit/previous-review.md`, and `work/design_v5.md` completely.

For each of the five v4 corrections, say DONE, NOT DONE or WRONG. Then check:
1. **Codec v3** (§1). The bit budget, the version handling, the raw-field domains, and that the v2 behaviour is preserved.
2. **The extended field table and the full-mirror relation** (§2, §5.1). In particular: the two named exceptions at `p-a-save`, and the claim that every editor-changed offset T15a found is now encoded.
3. **The fixtures' provenance** (§3) and the independence of every anchor (§5.2), including B through the zone relations.
4. **The run-4 authentication chain** (§5.6).

Verdict: ACCEPT-DESIGN, ACCEPT-DESIGN-WITH-CHANGES (numbered), or REJECT-DESIGN.