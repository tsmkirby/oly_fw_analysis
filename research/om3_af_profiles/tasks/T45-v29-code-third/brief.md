# T45: re-check the v29 harness after W6-W8 (non-emulator), for the third Sol code review

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-12-06 · Workspace: `ref\` (research tree), OM-Emu (read-only)

## 0. Context and rules

**Why.** The T43 and T44 code reviews rejected the v29 harness. Opus answered them with W1–W5 (T43 decision) and W6–W8
(`ref\tasks\T43-v29-code-check\decision.md`).

**What changed.**
- The build is in `ref\tasks\T30-v29-harness\v29\build\`. Its contents:
  - 17 modules with `SHA256SUMS`;
  - `diffs\` against the sealed T15 parents;
  - `sources\`, the new modules;
  - `replay_v29.mjs`, which rebuilds all 17 from those inputs;
  - `BUILD.md`;
  - the generator history `mk_*.cjs`.
- The plan amendments are in `ref\tasks\T30-v29-harness\v29\PLAN.md` (R4, R5, R7, R12).
- Opus's development runs are in `ref\tasks\T30-v29-harness\dev\` (`v29-d*`, `w1-launch`). They are not acceptance; the
  README in each folder says what it shows.

**Rules.**
- No emulator sessions and no hardware.
- Do not modify anything under `ref\`. Write only under `work\`.
- **Labels.** `STATIC`, `OBSERVED-RUN`, `INFERRED`.
- **Manifest.** Hash every file read, every executed dependency, and the Node runtime (its path and SHA-256).

## 1. Tasks

1. **Replay.** Run `node ref/tasks/T30-v29-harness/v29/build/replay_v29.mjs <sealed T15 harness> <build dir> work/replay`
   from the workspace root. Report each MATCH or DIFFER line.
2. **Assemble** `work\harness\` from the sealed harness and the 17 replayed modules. Report the files added, changed and
   removed against the sealed copy.
3. **Run** from the workspace root, reporting the commands and outputs:
   - `node work/harness/test_v30.mjs`;
   - `make_freeze_v29.mjs` with a capture prefix;
   - `launch_v29.mjs` in fake mode for identity, persist and proof against that freeze;
   - the real-only refusals: `v29-row --fake` and `v29-caf --capture` must exit 2.

   The freeze refuses linked paths, including `om-emu` and `inputs/`. If your workspace cannot provide real copies,
   report exactly which check refused and stop that step.
4. **Static checks** (`STATIC`).
   - **W1.** Do the runner, launcher, exit check and freeze maker take sessions and operations from
     `plan_v16.sessionsFor`/`expectedOpsFor`?
   - **W3.**
     - Is every `v29Check` in `plan_v16` validated against `relations_v29_v1.V29_SCHEMA`?
     - Are refs ordered?
     - Do the kinds assert exact event counts?
   - **Completions.** Do completions list `V29_BOUNDARIES`, and does the exit check require them?
5. **Conclusion** (`INFERRED`). List anything that would still block an acceptance run. Take no decision.

## 2. Records

`work\result.md` (structure of `templates\result.md`); `work\out\`; `work\evidence-manifest.json`.

## 3. Out of scope

Emulator runs; acceptance; hardware.
