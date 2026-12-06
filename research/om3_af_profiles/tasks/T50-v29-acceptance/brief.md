# T50: the v29 acceptance run (emulator, real mode)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-12-06 · Workspace: `ref\` (research tree), OM-Emu (read-only)

## 0. Context and rules

**What is accepted.** The v29 harness code was accepted in T49 (`ref\tasks\T49-v29-code-seventh\decision.md`).

**Where things are.**
- **The build:** `ref\tasks\T30-v29-harness\v29\build\`. `BUILD.md` gives the replay command first.
- **The plan:** `ref\tasks\T30-v29-harness\v29\PLAN.md`; its "Acceptance conditions" section is the pass condition of
  this task.
- **The session design:** `ref\tasks\T30-v29-harness\v29\SESSIONS.md`.

This run is the evidence the plan requires. It is **EMULATOR-ONLY**.

**Rules.**
- Emulator only. **No physical camera, no hardware, no flashing.**
- Do not modify anything under `ref\` or the OM-Emu checkout. Write only under `work\`.
- Use only the published build: assemble it with the replay. Do not edit any harness file. If a run fails, record the
  failure and its evidence and stop that step; do not patch and retry.
- **Labels.** `OBSERVED-RUN` (with the command and its output files) and `INFERRED`.
- **Manifest.** Hash every input, every executed dependency, the Node runtime, and every output.

## 1. Steps

1. **Replay and assemble.**
   - Run `replay_v29.mjs` into `work\replay` and expect 17/17 MATCH.
   - Assemble `work\harness\` from the sealed T15 harness and the 17 modules.
   - Provide real directories, not links, for `om-emu` and `inputs`, as T45–T49 did.
2. **`node work/harness/test_v30.mjs`.** Expect 21/21.
3. **The freeze.** Run `make_freeze_v29.mjs` with a capture prefix, and record the freeze SHA-256.
4. **Real identity.**
   - Run `launch_v29.mjs identity <tag> --freeze-sha <sha>` in real mode.
   - Record the exit record, `complete.json`, and the identity seal.
   - The run-4 regression is part of this step, and `exitcheck_v29` requires it.
5. **The 15 reproductions.** Run each in real mode with `--identity <tag>` against the same freeze, and record each exit
   record and completion:
   - proof, display-a, display-b, display-k2, display-k1, persist;
   - v29-holds, v29-edges, v29-steps, v29-pose, v29-link, v29-persist, v29-row, v29-caf, v29-reg.
6. **Boundaries.** Confirm that every completion running a v29 session lists `V29_BOUNDARIES` exactly, in order.
7. **Conclusion** (`INFERRED`). For each acceptance condition in `PLAN.md`, say whether this run meets it, and cite the
   records. Take no acceptance decision.

## 2. Records

`work\result.md` (structure of `templates\result.md`); `work\out\` (the launcher outputs for every plan, with exit
records, completions, logs, qmrec files and NVRAM documents); `work\evidence-manifest.json`.

## 3. Out of scope

Harness changes; hardware; any decision.
