# T13f: why `seed-a-e9` lost the seeded target bytes (read-only diagnosis)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol
Brief version: 2026-11-21 · Workspace: `om-emu\` (pinned OM-Emu, read-only), `ref\` (research tree)

## 0. Context and rules

Read `ref\tasks\T13d-display-proof\decision-run2.md` first.

**Inputs.**
- **The run.** The T13d harness run 2 records are archived in
  `ref\tasks\T13d-display-proof\run-20261121-104914\work\`. They are `out\t13d2-identity\` and
  `out\t13d2-identity.launch\`, and Grok's own run report is `result.md` there.
- **The harness.** The accepted harness files are in that folder's `harness\`. The hook is `afon_hooks_v7.mjs`,
  the plan `plan_v2.mjs` and the relations `relations_v2.mjs`.
- **The T9d references.** These are under
  `ref\tasks\T9d-afon-display-size-inputs\run-20261119-202459\work\`: `EDGES`, `OWNERS`, `ALL`, `SINGLE`
  and `STOCK` in `scripts\lib_valid_t9d.mjs`, plus `result.md` and `out\`. Their decision is
  `ref\tasks\T9d-afon-display-size-inputs\decision.md`.

**Rules.**
- **Read-only.** Read files only. Do not run OM-Emu, the harness, Ghidra or Java. You may run a small Node or
  PowerShell script that only reads the JSON/JSONL inputs, under `work\scripts\`.
- **Labels.** Every claim cites file and line (or a log row id) and is labelled `OBSERVED-EMU` (from the run
  records), `STATIC` (read in source), `DATA` (from the T9d reference records), or `INFERRED`.
- **What happened.**
  - e8 is `afon down`, and it passed with target `WRITER_A` `[17,2,3,0,3,0,3,0,0,0]`.
  - e9 is `s1 down` with AF-ON still held. Owner 2 stayed, the frame was unchanged, and the target read
    `[17,2,3,0,1,0,1,0,0,0]`.
  - Earlier, e5 (`afon down` after `s1 down`) and e2 passed with `WRITER_A`.

## 1. Questions

1. **Who wrote bytes 4 and 6 at e9?**
   - From the run records (session log, refresh record, getter records), which firmware path or which harness write
     changed target bytes 4 and 6 between the e8 after-state and the e9 after-state?
   - Was the hook's getter substitution active for each getter call in that interval, and what did it answer?
   - Is there a getter call or a direct target-record write that the hook does not cover?
2. **What did the reference expect, and from what evidence?**
   - Which T9d records produce `WRITER_A` for owner 2 at edge 9 (`s1 down` while AF-ON is held)?
   - Was that edge observed in T9d (`DATA`), or derived?
   - Does the T9d data show the target bytes at e9 directly, or only the frame?
3. **Frame versus target.** The e9 frame equals e8's. Is the frame determined by bytes 0–2 only, so that the change to
   bytes 4 and 6 has no drawn effect? What do bytes 4 and 6 mean, by name, in the target record?
4. **Classification.** Exactly one of:
   - (a) **harness defect:** name the code and line, and what it does wrong;
   - (b) **reference defect:** the T9d expectation for e9 is not supported, so state what the evidence supports;
   - (c) **real candidate behaviour:** half-press while AF-ON is held rewrites bytes 4 and 6, so state whether
     this changes the AF-ON profile seen by the user, and what evidence would settle it;
   - (d) **undecidable from these records:** state what is missing.

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\e8-e9-trace.md`: the ordered events between the e8 and e9 after-states, with their row ids.
- `work\evidence-manifest.json`: the SHA-256 of every file read.

## 3. Out of scope

Running anything; editing any file outside `work\`; any acceptance decision; hardware.
