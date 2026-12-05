# T38 review brief (Codex Sol, read-only)

Two parts, judged separately.

**A. The v29 acceptance plan itself** (`ref/tasks/T30-v29-harness/v29/PLAN.md`, with the modules in `v29/` and the
T29–T37 decisions):
1. Do R1–R14 cover every owner requirement (items 6 and 7 of 2026-12-01; the 2026-12-03 decisions) and every open item
   the T29–T37 decisions carried into acceptance? Name any missing item.
2. Is each pass condition specific and measurable, strong enough to catch the defects found in development (the step
   axes, stale holds, the open-editor-mode desync, the portrait bank, the title), and not weaker than the T15 bar?
3. Is the construction (`plan_v16`, `real_v25`, launcher, freeze, `test_v30`) consistent with how the T15 v28 harness
   was accepted?

**B. Grok's mapping** (`work/result.md`, `work/out/*`): the vocabulary, the R-mapping, the wiring and the risks follow
from the cited harness lines; the gaps are real; nothing measurable is called unmeasurable or the reverse.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT, for A and for B.
