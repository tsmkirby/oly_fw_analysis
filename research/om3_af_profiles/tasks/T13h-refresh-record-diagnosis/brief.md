# T13h: the display session's refresh record (diagnosis; emulator observation allowed)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol
Brief version: 2026-11-24 · Workspace: `om-emu\` (pinned OM-Emu), `ref\` (research tree), `inputs\` (decoded firmware)

## 0. Context and rules

Read these first:
- `ref\tasks\T13d-display-proof\decision-run3.md`;
- Grok's run-3 report `ref\tasks\T13d-display-proof\run-20261124-161518\work\result.md`;
- `ref\tasks\T13c-display-sample-audit\decision.md`, finding 3 (the getter discriminator).

**The retained run** is under `ref\tasks\T13d-display-proof\run-20261124-161518\work\`:
- `out\t13d3-identity\`: `refresh-disp-seed-a.jsonl`, `log.jsonl` and `session-disp-seed-a.jsonl`;
- `harness\`: `refresh_v4.mjs` (the recorder and its `problems()` rules), `afon_hooks_v7.mjs` (its getter handler
  calls `opts.onGetter` and installs the one-shot return hooks), `real_v7.mjs` (`installInstrumentation`, the
  sentinel filters and the `hook_rt` firmware-range guard), `exec_v5.mjs` (the refresh check) and `plan_v2.mjs`
  (the `disp-seed-a` session).

**Rules.**
- **Emulator only.** No hardware. Do not modify OM-Emu, any harness file or anything under `ref\`.
- **Analyse the retained records first.** Write your own scripts under `work\scripts\`, reading the records and
  importing harness modules read-only from the path above.
- **Observation processes.** At most four, only where the retained records cannot answer a question. Each one runs
  the `disp-seed-a` session with read-only instrumentation: observers, return-address capture, and memory reads.
  Do not change what any hook answers, and use `passthrough` semantics only. Use `node26` by name, and record each
  command and exit code.
- **Static reads.** You may read the decoded firmware in `inputs\` as bytes (for example, the instruction before a
  return site). Do not run Ghidra.
- **Labels.** Label every claim `OBSERVED-EMU`, `STATIC` (file and line, or firmware address), or `INFERRED`.

## 1. Questions

1. **The orphans.** Classify the 63,967 orphan records by return site (`back`), key, index and time. Place each time
   against the session's operations, its refresh windows and the harness's setup steps.
   - Are they firmware calls of the getter `0x60063380`? Check whether the instruction before each distinct return
     site is a call that reaches `0x60063380`.
   - Are any of them harness-caused (inside an advancing harness step, T13c finding 4) and so deserve a declared
     category?
   - Is any of them display-relevant (keys `0x1dd1`, `0x1e01`, `0x1e71`, or the sites the refresh windows also use)?
2. **The null returns.** For each class of call with `ret` null (inside windows, outside, orphan), give the cause. The
   candidates are:
   - **(a)** The return site was already in `l.hooks`, so no return hook was installed. Say what held it: a pending
     one-shot return hook from an earlier call, or another hook.
   - **(b)** The guard in `real_v7` refused the hook (`refusedReturns` is empty in the record; confirm).
   - **(c)** A return hook was installed but never fired.
   - **(d)** Something else.

   Give the counts per cause. For the in-window nulls in particular (for example `r0`: 46 of 55), name the sites
   and keys.
3. **The windows.** Do all 33 windows close and carry a sample (no `unclosed` or `unstamped` problems)? Which getter
   calls inside the windows carry the AF-ON hook's substitutions (`substituted: true`), and are their returns present?
4. **Rule options (description only, no code).** Describe recorder rules that keep the intent of `refresh_v4`:
   - every getter call inside a refresh window is recorded with its return value;
   - harness getters are separated;
   - substitutions are recorded;
   - firmware calls are kept (T13c).

   Live firmware must be able to meet them. For each option, say exactly what it would no longer catch, and its risk
   for the display acceptance. Also give the smallest fix to the null-return mechanism itself if cause (a) or (c)
   applies. Do not implement any of it.

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\orphans.md`, `work\out\nulls.md` and `work\out\options.md`.
- `work\out\cmd\`: each process's command, exit code, stdout and stderr.
- `work\evidence-manifest.json`.

## 3. Out of scope

Changing the recorder, the hook or the harness; any acceptance decision; hardware.
