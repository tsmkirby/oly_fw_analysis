# T15: persistence stage of the AF-ON acceptance harness

Agent: Opus 5.5 (harness author) · Runner: Grok 4.7 High (later, run-only) · Reviewer: Codex Sol
Brief version: 2026-11-24 · EMULATOR-ONLY

**Stage 1 (this round): design review.** Opus wrote `work/design_v3.md`, which extends the accepted T13d harness
(v12, copied unchanged into `work/harness/`). No Grok run and no emulator process belong to this stage.

**Basis:**
- `ref/tasks/T13d-display-proof/decision-run4.md` (display stage accepted on the emulator);
- `ref/tasks/T10-afon-profile-storage-5b82/decision.md` (its deferred persistence items);
- `ref/tasks/T10b-afon-profile-codec-domain/decision.md` (codec v2);
- `ref/tasks/T13-afon-harness-opus/run-20261120-225658/work/design_v2.md` (the harness design this one extends);
- owner decision Q7 = (a), `PROJECT-STATE.md` §6.

**Later stages:** implementation by Opus, then Sol code review, then a Grok run-only stage of seven processes.
