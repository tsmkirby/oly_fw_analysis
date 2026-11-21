# T13g: what resets the AF-ON size bytes on a half-press while AF-ON is held (emulator trace)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol
Brief version: 2026-11-21 · Workspace: `om-emu\` (pinned OM-Emu), `ref\` (research tree)

## 0. Context and rules

Read these first:
- `ref\tasks\T13f-seed-a-e9-target-diagnosis\decision.md`, which includes the owner's decision;
- T13f's result and trace under `ref\tasks\T13f-seed-a-e9-target-diagnosis\run-20261121-111205\work\`;
- `ref\tasks\T13d-display-proof\decision-run2.md`.

**The requirement (owner).** While the AF-ON profile owns the AF target (owner 2), the consumer record `0xa33ca384`
must keep the AF-ON profile's size bytes, byte 4 (vertical, `0x1dd1[0]`) and byte 6 (horizontal, `0x1dd1[1]`),
through a half-press (`s1 down`).

**What was seen.** In T13d run 2, edge `seed-a-e9` (`s1 down` with AF-ON held, after e8 `afon down`) changed bytes
4 and 6 from the profile's 3 to the live value 1. The drawn frame was unchanged.

**The harness.** The accepted harness is in
`ref\tasks\T13d-display-proof\run-20261121-104914\work\harness\`: `afon_hooks_v7.mjs`, `plan_v2.mjs` and the
`disp-seed-a` session.

**Rules.**
- **Emulator only.** No hardware. Do not modify OM-Emu or any harness file.
- **Your scripts.** Write your own observation scripts under `work\scripts\`, importing the harness modules
  read-only from the path above. Each one runs the `disp-seed-a` session up to e9 with read-only instrumentation.
- **Allowed instrumentation:** memory-write watches, read watches and observers on `0xa33ca384` to `0xa33ca38d`,
  getter-entry observers, and stack and return-address capture.
- **Not allowed:** do not change what the hook answers. Use `passthrough` semantics only.
- **Running.** Use `node26` by name. At most five observation processes in total; record each command and exit code.
- **Labels.** Label every claim `OBSERVED-EMU`, `STATIC` (file and line, or firmware address), or `INFERRED`.

## 1. Questions

1. **The store.** At e9, which instruction or instructions store to `0xa33ca388` and `0xa33ca38a`? Give the PC,
   the function entry and the return chain up to a known function (the stock writer `0x609b3c79`, the record copy
   `0x60903e55`, or others). Give the stored value, and the getter call that supplied it, with its key, index,
   return address and the hook's answer.
2. **Coverage.** Was that getter call, or that copy, inside any of the hook's substitution windows
   (`inWriterForAfon`, the display-size hook `0x6041a1fb`, the converter window)? If not, why not: which predicate
   was false, or which path was not hooked?
3. **The readers.** During e8 to e10, which firmware code reads bytes 4 and 6 of `0xa33ca384` (PC, function, return
   chain)? Is any of it AF control (AF area or zone set-up for focusing) rather than display? Say what the evidence
   supports, and label it `INFERRED` where it rests on names or structure.
4. **Fix options (description only, no code).** Give the smallest change to the hook's predicates or windows that
   would keep the profile's bytes 4 and 6 through e9. Name the file and function of each, and the risk it carries
   for the other edges (e10, e11, the K2 and K1 sessions, the core sessions). Do not implement it.

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\e9-store-trace.md`.
- `work\out\readers.md`.
- `work\out\cmd\`: each process's command, exit code, stdout and stderr.
- `work\evidence-manifest.json`.

## 3. Out of scope

Changing the hook or the harness; any acceptance decision; hardware.
