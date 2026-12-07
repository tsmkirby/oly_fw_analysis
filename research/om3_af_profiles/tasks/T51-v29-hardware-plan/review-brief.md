# T51 review brief (Codex Sol, read-only): the v29 camera-stage plan

Review Opus's draft `ref/tasks/T51-v29-hardware-plan/plan-draft.md` and Grok's fact-check (`work/result.md`) against:
- `HARDWARE-PHASE-PLAN.md`;
- `HARDWARE-STAGE0-RECORD.md`;
- `HARDWARE-STAGE1-2-LOG.md`;
- the T50 decision;
- `PLAN.md` R4 and R7.

1. **Safety.**
   - Does any step of the plan exceed the owner's recorded risk acceptance (stages 1–3), or need an approval the plan
     does not name?
   - Is Part A stock-only?
   - Are the stop and recovery rules complete?
2. **Decidability.** Would Parts A and C, as written, decide H1, H2 and H3? Are the pass rules observable by the owner
   without instrumentation?
3. **Facts.** Are the draft's factual statements correct, as Grok's check and the archive show? Grok's answers to the
   `0x2c` setting and the editor-entry routes should be checked for support.
4. **Gaps.** Anything missing from Part B relative to the stage-0 exit criteria.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT, for the plan and for Grok's check.
