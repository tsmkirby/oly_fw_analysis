# T43 review brief (Codex Sol, read-only): the v29 harness code review

This is the code review before the v29 acceptance run. It is held to the bar the T15 code reviews used.

**A. The v29 code** (`ref/tasks/T30-v29-harness/v29/build/`, with `PLAN.md` v2 as amended, `SESSIONS.md`, and the
T38–T42 decisions):
1. Does each R1–R14 requirement have a session whose checks establish its pass condition without vacuity? Pay attention
   to:
   - expected values: none may be taken from the code under test;
   - event identity and count;
   - setup readbacks;
   - matched controls.

   Name any requirement still weaker than PLAN v2 (as amended), and any amendment you do not accept: the R5 drop
   BOUNDARY, the R12 Subject Detect Human BOUNDARY with C-AF in acceptance, the R13 split between genuine stock and the
   K2 control for S1, the R4 `0x2c` OPEN, the R10 stores without a legacy change.
2. Are the `v29Check` kinds (`relations_v29_v1.mjs`) correct and non-vacuous? Are `test_v30`'s negative cases
   sufficient?
3. The construction:
   - real-only v29 sessions in fake and capture mode;
   - the v4 cascade in `relations_t29_v1` and `fake_v19`;
   - the chain `run_v29` / `launch_v29` / `exitcheck_v29` / `make_freeze_v29`;
   - the observation probes in `real_v25`, including the chooser probe moved off the T37 hook address;
   - the confirm budget (a pinned `step_storm`).

   Do these keep the T15 sessions' rows and the authenticated run-4 comparison intact, and is anything a sealed
   assumption would refuse?
4. Is the record reproducible from the generators?

**B. Grok's check** (`work/result.md`, `work/out/*`): the assembly, the runs and the static findings follow from the
outputs.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT, for A and for B.
