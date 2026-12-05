# T38: map the v29 acceptance plan onto the sealed harness (static, no emulator)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-12-05 · Workspace: `ref\` (research tree)

## 0. Context and rules

**Why this task exists.** Opus will build the v29 acceptance harness for quick move, the position link, the Position
Link row and codec v4. It extends the sealed T15 v28 harness (run 11). The plan is
`ref\tasks\T30-v29-harness\v29\PLAN.md` (R1–R14). The modules are in `ref\tasks\T30-v29-harness\v29\`:
`afon_hooks_v15.mjs`, `session_v6.mjs`, `codec_v4.mjs`, and the checks under `check\`. The design history is in the T29
and T31–T37 decisions and `ref\tasks\T30-v29-harness\README.md`.

Before the code is written, this task maps the plan onto the harness so gaps are found early.

The sealed harness is under `ref\tasks\T15-afon-persistence-stage\run-20261129-113702\work\harness\`. Its entry points
are `launch_v28.mjs`, `run_v28.mjs`, `real_v24.mjs`, `plan_v15.mjs`, `session_v5.mjs`, `gate_v15.mjs`,
`exitcheck_v28.mjs`, `make_freeze_v28.mjs` and `test_v29.mjs`. The accepted T15 code-review decisions are under
`ref\tasks\T15-afon-persistence-stage\` (for example `decision-code-v28.md`).

**Rules.**
- Static only: no emulator, no Ghidra.
- Do not modify anything under `ref\`. Write only under `work\`.
- **Labels.** `STATIC` (file and line) and `INFERRED`.
- **Manifest.** Hash every file read and every output.

## 1. Questions

1. **What the sealed harness can express** (`STATIC`). Summarise the plan vocabulary (`plan_v15` ops and actions), the
   delivery functions (`real_v24` `deliver`), the gate, the per-session records, the exit-check rules, the freeze and
   seal inputs, and how a persistence session carries NVRAM between opens. Cite file and line.
2. **R1–R14 mapping** (`STATIC`, `INFERRED`). For each requirement in `PLAN.md`, give:
   - the existing ops, deliveries and checks it can reuse;
   - what is missing, for example a new action (arrow hold, dial on the direct screen, pose under a held key, a menu
     walk to page 26 for the EVF Auto Switch regression), a new record field, a new exit-check rule, or new
     construction options (`link`, `testHooks`, `linkRow`, `linkText`, `bindAfon`);
   - whether the pass condition as written is measurable from the records the harness keeps;
   - its dependencies on other R items.
3. **Wiring** (`STATIC`). How `real_v24` and `session_v5` would take the v29 modules without module redirection:
   - the import sites;
   - the option paths to `installCombined` and `runZone`;
   - where `ctx.bindAfon` must be called;
   - which freeze inputs change.
   Name anything in `afon_hooks_v15` or `session_v6` that conflicts with a sealed assumption (for example the freeze
   list, the reread checks, or `hookGetter`).
4. **Risks** (`INFERRED`). The items most likely to need several review rounds, judged from the T15 code-review
   history (what Sol rejected before), and how the plan could pre-empt them.
5. **Conclusion** (`INFERRED`). A build order and the plan changes you recommend. Take no decision.

## 2. Records

`work\result.md` (structure of `templates\result.md`); `work\out\vocabulary.md` (1), `work\out\mapping.md` (2),
`work\out\wiring.md` (3), `work\out\risks.md` (4); `work\evidence-manifest.json`.

## 3. Out of scope

Writing harness code; running anything; acceptance; hardware.
