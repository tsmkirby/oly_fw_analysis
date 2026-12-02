# T28: where an arrow press can be claimed while AF-ON is held (static + emulator)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-12-02 · Workspace: `om-emu\` (pinned OM-Emu), `ref\`, `inputs\`, `projects\` (Ghidra)

## 0. Context and rules

**Why this task exists.** Owner item 7 (quick move): while AF-ON is held, the arrows move the AF-ON point; released,
they move the standard target as stock. T25 (`ref\tasks\T25-quick-move-and-link-mechanisms\decision.md`) found:
- a free Right is message `0x900A`, and it reaches the actuator, wrapper, commit and three setter writes;
- while AF-ON is held, in stock and in the candidate, no arrow reaches any instrumented movement function;
- the candidate's owner byte `0xa031ed04` is 2 while AF-ON is held, and is a candidate hold signal.

Where the held press goes was not identified. Opus will build quick move in the emulator harness. This task finds the
upstream path and the candidate hook sites. It builds and chooses nothing.

Read first:
- T25's decision and its runs' `work\out\r2\arrow-path.md`;
- `ref\tasks\T24-e147-touch-scope\decision.md` (the event map at runtime `0x6150088c`, sendEvent indices);
- OM-Emu's key input path: `om-emu\emu\src\lab\playui.mjs` (the arrow event indices and messages), and
  `om-emu\docs\om1-input-spec.md` §§5–6;
- the run-11 harness `afon_hooks_v14.mjs` (the owner byte and publication), imported read-only.

**Rules.**
- **Emulator: at most six emulator process starts**, counted as before:
  - count session opens and dry imports separately;
  - keep the ledger;
  - four raw files per start;
  - `node26` by name;
  - every script revision kept.
  Stock sessions use the pinned image (stills, mode dial P after the open, as T27 found). Candidate sessions use
  `afon_hooks_v14` unchanged. Passthrough instrumentation only; label every trial write.
- **Static.** Ghidra read-only (`-readOnly -noanalysis`, via the launcher). Scripts under `work\scripts\`. Do not modify
  OM-Emu, any harness file, or `ref\`.
- **Labels.** Only `OBSERVED-EMU`, `STATIC` (file and line, or address), and `INFERRED`.
- **Manifest.** Hash every compared source, the brief, and every output. The emulator's resource block is `0101`.

## 1. Questions

1. **The key-to-message path** (`STATIC`, `OBSERVED-EMU`). From the arrow key's input (UI_IN group and bit, as OM-Emu
   delivers it) to the posted GUI message (`0x900A` for Right, and the other three):
   - the functions that translate and post it, with addresses;
   - the queue or event it is posted to;
   - the GUI handler that receives it on the shooting screen.
   Observe one free Right in a stock session with a trace at each stage.
2. **The same press while AF-ON is held** (`OBSERVED-EMU`), in stock and candidate, all four directions. At which stage
   does the press stop?
   - not translated;
   - translated but not posted;
   - posted but dropped by the GUI;
   - handled by another handler.
   Name the function and the condition (flag, state byte or GUI state, with address) that makes the difference. Record
   the AF-ON down state at that moment (GUI state and name, any AF state byte).
3. **Candidate hook sites** (`STATIC`). For each stage that sees the held press, give a site where native code could
   claim an arrow while the owner byte is 2:
   - the address and the displaced instruction bytes;
   - the registers carrying the direction;
   - what the stock code would do if the press were consumed there;
   - the REL32 reach to the section-10 tail candidate (`0x61aa4800`, T26).
4. **S1 publication from the shooting screen** (`OBSERVED-EMU`). In a stock K1e reference session (T8c's overlay-backed,
   hook-free reference, via run 11's `zoneK1eSession` without the candidate hook), start on the shooting screen (not
   the direct editor). Move the point with a free arrow, return to shooting, then half-press. Capture:
   - writer entry at `0x609b3c79`;
   - staging `0xa33f2ce0`;
   - the consumer `0xa33ca384` at S1-down.
   Does the new point publish?
5. **Conclusion** (`INFERRED`). The path, where the held press stops, and the candidate sites with their costs. Take no
   design decision.

## 2. Records

- `work\result.md`;
- `work\out\key-path.md` (1), `work\out\held.md` (2), `work\out\sites.md` (3), `work\out\s1-publish.md` (4);
- `work\out\screens\`, `work\out\cmd\`;
- `work\evidence-manifest.json`.

## 3. Out of scope

Designing or implementing quick move; changing OM-Emu, the hook or the harness; acceptance; hardware.
