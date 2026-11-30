# T16b: the type-3 cursor widget's write set (static handler trace, emulator storage watch)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-11-30 · Workspace: `om-emu\` (pinned OM-Emu), `ref\` (research tree), `inputs\`, `projects\` (Ghidra)

## 0. Context and rules

**The question.** The AF-ON profile lives in the 13 unnamed words of `0x5b82`. Its record and CRC exclude the three
named words (indices 5, 12 and 13: UI ids 2017, 2031 and 2034, the Toy Photo, Vintage and Partial Color type-3 cursors),
so a stock write to a named word alone cannot change the profile. The risk is a stock cursor-editor path that writes an
**unnamed** word: a whole-key write, a span copy, a default, or a wrong index. T16 could not open the editors in OM-Emu
(touch cannot be enabled for E147; the Partial Color III surface is not composed). This task closes the write set
another way: by tracing the editor code statically, and by watching the key's whole storage on every screen that can
be reached.

Read these first:
- `ref\tasks\T16-art-cursor-editor-writes\decision.md`, both its reviews (`run-20261129-223508-review`,
  `run-20261130-002624-review`) and the corrected run `ref\tasks\T16-art-cursor-editor-writes\run-20261129-224822\`
  (`work\result.md`, `work\out\editors.md`, `work\out\static-scan-v1.txt`, and `work\scripts\`, which you may adapt);
- `ref\tasks\T2-cell-ownership\decision.md` and `ref\tasks\T2b-cell-ownership-gaps\decision.md` (the setters, the
  whole-key default, the replay queue `0x600630a3` and its three fillers);
- `ref\tasks\T15-afon-persistence-stage\run-20261129-113702\work\harness\codec_v3.mjs` and the run-11 identity
  `...\work\out\t15r11-identity\identity.json` (`pas-presave`).

**Rules.**
- **Emulator only.** No hardware. Do not modify OM-Emu, any harness file, or anything under `ref\`. Use only
  observation facilities OM-Emu already provides (lab observers, hooks, machine-level watches) without editing its files.
- **Ghidra is read-only** (`-readOnly -noanalysis`, via the launcher). Write scripts under `work\scripts\`.
- **At most eight emulator process starts in total**, counting every start, including failed imports and
  wrong-argument runs. Count session opens separately. List dry imports separately, each with its own capture.
  - Keep a ledger in `work\out\cmd\ledger.md`, with each attempt's files kept apart and never overwritten.
  - For each start save the command, stdout and stderr as separate raw files, with `LASTEXITCODE=` from the same shell.
    Do not reassemble or re-encode them.
  - Use `node26` by name.
- **Native inputs** for every navigation, and passthrough instrumentation, apart from question 4's one labelled seed
  write.
- **Labels.** Use only `OBSERVED-EMU`, `STATIC` (file and line, or address), and `INFERRED`.
- **Manifest.** Hash every compared source you used, and the brief you ran on.

## 1. Questions

1. **The `0x8003` cursor widget's handler** (`STATIC`).
   - Find the code that handles widget type `0x8003`: the type dispatch in the GUI widget engine (for example a compare
     or table on `0x8003`), the code that reads a binding's fields (the two 15s), and how the three bindings at
     `0x6144147c`, `0x61440780` and `0x61444104` (or the lists `0x60376ffc`, `0x60376fbc`, `0x60377140`) are reached.
   - From that handler, trace every call path that ends in a write to settings storage: the mapped setter `0x6041937f`,
     the indexed setter, the indexed commit `0x600634ee`, the replay queue `0x600630a3` (and its fillers `0x600634d9`,
     `0x60063668`, `0x6006397b`), the whole-key default `0x604193ca`/`0x60063962`/`0x6006398b`, and the span copies.
   - For each path give the key and index it can write (constant, or derived from what), the input that triggers it
     (move, confirm, cancel, reset), and whether it can reach any `0x5b82` index other than the widget's own.
   - Say plainly whether the trace is complete. If a call is indirect and its target cannot be bounded, name it.
2. **The storage address** (`STATIC` and `OBSERVED-EMU`). Find the RAM address of `0x5b82`'s 32-byte storage
   (registration `0x600e5874`, 16 × u16) in a booted session, and how M/E saves read it.
3. **The storage watch** (`OBSERVED-EMU`). Start from a session with no NVRAM file present (record that it was absent).
   Watch every write to the 32 storage bytes from the earliest point OM-Emu allows, with the writing instruction's
   address and its caller, and hook `0x600634ee` as well. If OM-Emu offers no range watch without editing it, say so,
   name what you used instead, and say what that leaves unwatched. Then, with native inputs only:
   - take each of Pin Hole III, Vintage III and Partial Color III to every reachable screen T16 found (Add Effects; the
     Partial Color Up surface and the Super Control Panel route), and on each press the arrow keys, turn both dials,
     press OK, and back out;
   - close the menu so that a save posts, and reopen in a second session.
   Report every write with its address, value, caller and step, and the 16 words after each step.
4. **With profile A present** (trial). Seed profile A's 13 unnamed words (`pas-presave`) with one labelled write, save,
   and reopen. Repeat question 3's full route, **including run 04's Partial Color Up and Super Control Panel route**,
   under the same watch. Report the unnamed words at every step and in a further session, and the `codec_v3` decode
   (read-only import).
5. **Conclusion.** From questions 1–4, say which stock cursor-editor paths are bounded and which remain open, and
   whether any can write an unnamed `0x5b82` word.

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\widget.md` (questions 1–2), `work\out\watch.md` (questions 3–4), `work\out\screens\` (a screenshot per
  navigation step) and `work\out\cmd\`.
- `work\evidence-manifest.json`.

## 3. Out of scope

Changing OM-Emu, the hook, the plan or the harness; enabling touch; any acceptance decision; hardware.
