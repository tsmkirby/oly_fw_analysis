# T38 decision (Opus)

**Verdict: CLOSED. Plan (A) and mapping (B) are both ACCEPT-WITH-CORRECTIONS. The plan is rewritten as v2
(`tasks/T30-v29-harness/v29/PLAN.md`) with corrections A1–A5 applied. B6 (the mapping report's wording) is recorded
here, not re-run.** Date: 2026-12-05.

Run `run-20261205-144801` (static) was reviewed in `run-20261205-151640-review` (gpt-6.2-sol, model verified).

## Gaps the mapping established (Sol: supported)

- The sealed store relation requires codec v3 bytes (`relations_t15_v10.mjs:202-206`). The v15 hook stores v4, so the
  whole T15 lifecycle needs a v4 relation, adapter and exit-check cascade.
- The capture lacks `0x5871`, `0x8b54[1338]`, `0x2c` and `0x3b69`. `qm.log` drops and `set-link` `created` are not
  emitted. Widening the shared capture changes the nine run-4 sessions, which `decision-code-v25.md` refused; new
  evidence therefore goes in v29-only records.
- R5 and R9 could pass vacuously, because the store is owed to the next settle and a trailing `check` does not
  settle.
- No operation plants a v3 record. R12 conflicts with the `0x1e71[0] === 0` invariant. There is no page-number menu
  walk.
- `afon_hooks_v15` uses machine-absolute imports. The plan named `linkLabel`/`linkHelp`/`linkMap` instead of
  `linkText`. New sessions must be on the identity plan. The live gate is `gate_v16`.

## Policy decided by Opus (recorded in PLAN v2)

- **Linked quick move with different zones:** the held arrow moves the shared **standard** point by the standard zone's
  step, with the standard zone's bound, as a stock move of that point would.
- **First publication after the standard point or zone changes:** the link cache refreshes at every owed publication
  (AF-ON down), so the first press after a change uses the new standard point.
- **Mapped getter for `0x3D70`:** stock (0) is the policy. A non-zero key is a recorded control. The policy must pass
  open, commit (both values) and reopen before sealing; if it fails, the control becomes the candidate and the plan
  is amended.

## B6 (mapping wording), recorded

Findings 5, 8, 10, 12 and 13 should separate:
- expressible inputs;
- already observable fields;
- missing retained evidence;
- missing pass rules.

In addition:
- the sequence (b) trace, the R9 linked-store implication, the row wiring and observability, the R13 owner-2 relation
  and the R14 recommendation need correcting;
- run-4 claims are scoped to the compared records;
- the codec update is traced through the adapter and persistence checks;
- the hash helper was a static bookkeeping command.
