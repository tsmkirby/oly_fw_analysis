# T15b: which stock settings the AF-ON editor leaks into the saved store (emulator trace)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol
Brief version: 2026-11-25 · Workspace: `om-emu\` (pinned OM-Emu), `ref\` (research tree), `inputs\`

## 0. Context and rules

Read these first:
- `ref\tasks\T15-afon-persistence-stage\decision-run1.md`;
- the run record `ref\tasks\T15-afon-persistence-stage\run-20261125-142809\`;
- in particular `work\out\t15r1-identity\nvram-p-a-save.json`, `nvram-p-k2-save.json`, `log.jsonl` and
  `session-p-a-save.jsonl`.

**The harness** (v14) is in `ref\tasks\T15-afon-persistence-stage\run-20261125-142809\work\harness\`:
- `afon_hooks_v10.mjs`: the editor routing, `leave()` and `restoreLeaks`;
- `plan_v4.mjs`: the sessions `p-a-save` and `p-k2-save`;
- `real_v11.mjs` and `session_v4.mjs`.

**Rules.**
- **Emulator only.** No hardware. Do not modify OM-Emu, any harness file, or anything under `ref\`.
- **Analyse the retained records first.** Write your own scripts under `work\scripts\`, importing the harness modules
  read-only from the path above.
- **Observation processes.** At most five. Each runs `p-a-save` (or `p-k2-save`) with read-only instrumentation:
  memory-write watches, setter and getter entry observers, store-write observers, and return-address capture. Do not
  change what any hook answers, and use `passthrough` semantics only. Use `node26` by name, and record each command
  with its real exit code, stdout and stderr.
- **Labels.** Label every claim `OBSERVED-EMU`, `STATIC` (file and line, or address), or `INFERRED`.

## 1. Questions

1. **The keys.** Which settings keys and indexes are stored at M offsets 210188–210189 and 211428–211429? Find them
   from the store layout, or from the setter or store path that writes them, and give their live RAM addresses. Are
   they among the 63 slots the harness captures (`state_v1.mjs` `LIVE`)? If not, what are they (for example a
   per-mode copy, a home position, or a C1–C4 slot)?
2. **The writers.** In `p-a-save`, which operation and which instruction (PC, function, return chain) write the
   values 292 and 409 into those keys' live cells? Give the value written, and whether this happens while `MODE` is 1
   (the editor is open) or after the exit.
3. **The restores.** Why do the editor exit's restores (`restoreLeaks`: the global position, the shadow copies, the
   size record and the object position) not cover these cells?
4. **Offset 4.** What is M offset 4, and why is it 3 for the candidate and 2 for K2? Is it caused by the hook's
   settings writes (the 13 setter calls of the profile store), by the number of saves, or by something else?
5. **Fix options (description only, no code).** Describe the smallest change that would keep these keys at their
   stock values, as K2 has them, through the AF-ON editor. For example: route them to the mirror, restore them at exit,
   or block the write. Give the risk of each for the accepted sessions. For offset 4, say whether it should be treated
   as allowed, with evidence. Do not implement any of it.

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\leak-trace.md` and `work\out\offset4.md`.
- `work\out\cmd\`: each process's command, exit code, stdout and stderr.
- `work\evidence-manifest.json`.

## 3. Out of scope

Changing the hook or the harness; any acceptance decision; hardware.
