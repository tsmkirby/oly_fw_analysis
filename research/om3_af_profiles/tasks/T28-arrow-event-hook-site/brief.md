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

## 4. Correction round (Opus, after Sol's review `run-20261202-020426-review`: REJECT)

Read Sol's review `ref/tasks/T28-arrow-event-hook-site/run-20261202-020426-review/review.md` first. Keep run 1's
records; write new records under `work/out/r2/` and do not overwrite earlier files. The §0 rules hold, with **at most
four further emulator process starts** in this round (ledger continued, four raw files each, every script revision
kept).

Make Sol's required corrections (review §8, with §6's alternatives):
1. **Q1, the free-Right chain.** Account for both calls out of the UI_IN forwarder, including `0x601785a4` passing the
   full key code to `0x600460ff` at `0x601785c9`. Identify the application handoff and its queue or event, and link the
   GUI dispatch to the shooting-state handler and the actuator. Where success at `0x6002551e` was not verified, call it
   an observed entry.
2. **Q2, the held press.** For all four directions, in stock and in the candidate:
   - find the last stage that receives the held press, and the condition (address and value) that diverts it;
   - cover both the press and the hold state in the observations;
   - trace from the full-code forwarding (`0x600460ff`) and the `sendEvent` wrapper `0x610c7fa9`, including its early
     returns (`*A1 == 1`, `[A0+0x44] == 0`), and any substitute handler (the `0xb0`/`0xf001` traffic).
   Withdraw the `0x6108166e` attribution unless the evidence supports it. State the watch addresses, observed functions
   and time windows behind every absence claim.
3. **Q3, the hook sites.** Use the correct transfer encodings (`facts.mjs:15`: `0xdd` seven-byte `call`; `fc ff`
   six-byte REL32 `calls`; a five-byte `jmp` as T23 used). Give the complete displaced span for each site, not only the
   first instruction. Account for the earlier full-code forwarding at the table and module sites. Keep the button
   lookup as an observed site unless its caller is shown to consume a press on a particular return. Update the
   conclusion to the verified sites and the remaining gaps.
4. **Q4.** Correct the S1 screenshot label (captured after S1 up). Cite the consumer's down-window store at
   `0x60903e5f` beside the staging store. Keep the K1e description explicit: the overlay, the inherited H
   construction, and no `afon_hooks_v14`.
5. **Records.** Count the dry import in the ledger and manifest. Complete the source hashes and the write inventory
   (inherited pose-injection buffer writes and candidate publication writes). Replace `DATA` with `STATIC`. Make the
   PASS and deviation entries reflect what is still unresolved.

Update `work/result.md` and the manifest for the corrected claims, citing the r2 records.
