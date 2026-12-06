# T43: assemble the v29 harness and run its non-emulator checks (for the Sol code review)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-12-06 · Workspace: `ref\` (research tree), OM-Emu (read-only; for `menu.mjs`)

## 0. Context and rules

**What exists.** Opus built the v29 acceptance harness. It extends the sealed T15 v28 harness and adds:
- quick move, the position link, the Position Link row and codec v4;
- the plan `ref\tasks\T30-v29-harness\v29\PLAN.md` (v2, amended) and the session design `SESSIONS.md`;
- the history of decisions T38–T42.

**Where the files are.**
- The build is under `ref\tasks\T30-v29-harness\v29\build\`:
  - the `.mjs` modules, with `SHA256SUMS`;
  - the generator scripts `mk_*.cjs`, which show each change against the sealed T15 files, in order.
- The sealed T15 harness is `ref\tasks\T15-afon-persistence-stage\run-20261129-113702\work\harness\`.
- Opus's development runs in the emulator are under `ref\tasks\T30-v29-harness\dev\v29-d*\`. They are not
  acceptance; their README files say what each covers.

**Rules.**
- No emulator sessions: do not run `dev_run`, `run_v29` in real mode, or `launch_v29`.
- No hardware.
- Do not modify anything under `ref\`. Write only under `work\`.
- **Labels.** `STATIC`, `OBSERVED-RUN` (a command you ran, with its output), `INFERRED`.
- **Manifest.** Hash every file read and every output.

## 1. Tasks

1. **Assemble** `work\harness\` as the harness the acceptance run would use:
   1. copy the sealed T15 harness directory;
   2. overlay every `.mjs` from `v29\build\`.

   Verify each build file against `v29\build\SHA256SUMS`. List every file whose content differs from the sealed copy
   and every new file. Set up `work\..\ref` and `work\..\om-emu` the way the sealed harness expects; report how you did
   it, or why you could not.
2. **Run** from the workspace root, reporting the commands and outputs:
   - `node work/harness/test_v30.mjs`, the v29 unit tests;
   - `node work/harness/codec_v4.test.mjs`, if present;
   - the fake-mode identity plan through `exec_v23` and `fake_v19`, as `ref\tasks\T30-v29-harness\dev\fake_smoke.mjs`
     does (copy it into `work\`).
3. **Static checks** (`STATIC`):
   - Does every module the real chain loads (`run_v29` → `exec_v23`, `plan_v16`, `gate_v17`, `real_v25`, `session_v6`,
     `afon_hooks_v15`, `relations_t29_v1`, `relations_v29_v1`, `grid_v29`, `codec_v4`) import only relative or
     `ref`-mounted paths, with no machine-absolute paths?
   - Does `exitcheck_v29` require exactly that set?
   - Does `plan_v16` `validatePlans()` return no problems?
4. **Reproduce the generators** (`OBSERVED-RUN`). Apply the `mk_*.cjs` steps in order to a fresh copy of the sealed
   files, with their paths adjusted to your copy, and compare the result with the build files. Report any file the
   generators do not reproduce byte for byte, and the step order you used.
5. **Conclusion** (`INFERRED`). List what would block an acceptance run: anything missing, any failing check, any
   irreproducible file. Take no decision.

## 2. Records

`work\result.md` (structure of `templates\result.md`); `work\out\` (command outputs, file lists, diffs);
`work\evidence-manifest.json`.

## 3. Out of scope

Emulator runs; acceptance; hardware.
