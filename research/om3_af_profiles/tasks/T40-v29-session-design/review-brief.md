# T40 review brief (Codex Sol, read-only)

Two parts, judged separately.

**A. The v29 session design** (`ref/tasks/T30-v29-harness/v29/SESSIONS.md`, against `PLAN.md` v2, the build in
`v29/build/`, and the T15 acceptance bar in the T15 decisions):
1. Does it implement every R1–R14 pass condition in PLAN v2? Name any requirement weakened or dropped.
2. Is each `v29Check` kind specific, non-vacuous, and free of expected values taken from the code under test?
3. Are the stock controls matched (same setup and operations) wherever a comparison with stock is claimed?
4. Are the decided points (§5.1 the link only through the row; §5.2 the one-settle case as a unit test plus BOUNDARY)
   acceptable at the T15 bar?
5. Do the build changes so far keep the T15 sessions' rows and the run-4 comparison intact?

**B. Grok's check** (`work/result.md`, `work/out/*`): its findings follow from the cited lines; the gaps are real;
nothing expressible is called inexpressible or the reverse.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT, for A and for B.
