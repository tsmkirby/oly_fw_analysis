# T20: Q7 option (b), a dedicated settings key for the AF-ON profile: feasibility (static, optional emulator trial)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-11-30 · Workspace: `om-emu\` (pinned OM-Emu), `ref\` (research tree), `inputs\`, `projects\` (Ghidra)

## 0. Context and rules

**Why this task exists.** The owner chose Q7 option (a) on 19 Nov: the AF-ON profile lives in the 13 unnamed u16 words
of `0x5b82`, guarded by codec v3's CRC. The owner asked for option (b), **a new registered key or another owned
area**, to be researched later, and the codec was kept independent of its location for that reason. The ownership of
`0x5b82`'s unnamed words was never proven (T2, T2b: four rejections of a static proof), and the cursor-editor
BOUNDARY (T16, T16b) remains a pre-hardware gate. A dedicated key would remove both questions, if the settings
system can take one safely. This task finds out whether it can, and at what cost. It is research only: nothing is
chosen or built.

Read these first:
- `ref\PROJECT-STATE.md` §6 Q7 and `ref\analysis\button-af\FEATURE-SPEC.md` item 3;
- `ref\tasks\T2-cell-ownership\decision.md`, `ref\tasks\T2b-cell-ownership-gaps\decision.md` (registrations, setters,
  whole-key default, replay queue, span copies, the factory and debug paths);
- `ref\tasks\T10-afon-profile-storage-5b82\decision.md` (the leftover-reader audit; registration `0x600e5874`);
- `ref\tasks\T15e-reset-5b82-trace\decision.md`, `ref\tasks\T15f-reset-effect-control\decision.md` (reset; M/E saves);
- `ref\tasks\T16b-cursor-widget-write-set\decision.md` (live storage `0x62920CA6`, M-image offset `+0x5a6`);
- `ref\tasks\T19-settings-export-import\decision.md` (backups carry UI ids only);
- `ref\tasks\T4-afon-packaging\` and `ref\tasks\T4b-afon-boot-order\` decisions, and
  `ref\analysis\button-af\readiness\t4-afon-packaging\README.md` (section-7 edit vs runtime installer, byte budget,
  descriptor registration);
- `ref\analysis\button-af\readiness\bank7-boot1\` if it bears on the bank layout.

**Rules.**
- **Static first.** Ghidra is read-only (`-readOnly -noanalysis`, via the launcher). Write scripts under
  `work\scripts\`. Do not modify OM-Emu, any harness file, or anything under `ref\`.
- **Optional emulator trial (question 5): at most four emulator process starts**, counted as in earlier tasks
  (every start, including failed imports; session opens and dry imports counted separately; `work\out\cmd\ledger.md`;
  four raw files per start: command, stdout, stderr, same-shell exit status; check the exit file is well formed;
  `node26` by name; keep every script revision used). In-memory changes to the emulated firmware are trial writes:
  label each with its address, bytes and reason. Do not wrap the shared `h.finish`.
- **Labels.** Use only `OBSERVED-EMU`, `STATIC` (file and line, or address), and `INFERRED`.
- **Manifest.** Hash every compared source you used, and the brief you ran on.

## 1. Questions

1. **The registration mechanism** (`STATIC`). Describe the key registration records (as at `0x600e5874`): fields
   (key, count, width, default pointer, bank, flags), where the tables are, how many records each bank has, and the
   code that walks them at boot. How are the live RAM storage and the M/E save image laid out from them: fixed offsets
   in ROM, or computed at boot from table order and sizes? Give the sizes of each bank's live area and save image, and
   any slack (unused bytes) at the end.
2. **Loading a saved image after the table changes** (`STATIC`). When NVRAM was saved by a firmware whose tables
   differ (an added key, or a different bank size), what does boot do: a version or layout check, a checksum, a
   default-all, a per-key default, or a raw copy that would shift every later key? Cite the load code. Does any key
   carry a version or model number that the load compares?
3. **The options** (`STATIC` and `INFERRED`). For each, say what it takes and what can go wrong:
   - (b1) a **new key appended** to an existing bank (which bank, which id, whether it shifts any existing offset);
   - (b2) a **registered key that nothing uses** (find candidates: registered, no UI id, no reader or writer outside
     boot, save and default code; give the evidence per candidate, and its size);
   - (b3) **slack bytes** in a save image or live area that no key covers, if any exist, and whether save and load
     carry them;
   - (b4) any other owned area you find (for example a file on the card or a separate NVRAM region), with its
     lifecycle.
   For each: is it saved and restored across power-off? Is it reset by Initialize All Settings, Custom Mode, the
   myset restore (T19), or the factory paths? Would an older or newer firmware that lacks the change preserve,
   default or misread it?
4. **Packaging cost** (`STATIC`, `INFERRED`). For the most viable option(s), what would the firmware change be (table
   edit in place, a runtime-installed record, a hook on the walk), its byte budget against T4's, and what the boot
   order (T4b) requires. How would the hook and codec v3 address the new location (codec unchanged; the hook's load
   and store path)?
5. **Optional trial** (`OBSERVED-EMU`). If static work identifies a candidate (b2 or b3) that can be tested without
   editing OM-Emu, store profile A's codec v3 record there in a session by one labelled write, save, reopen in a
   second session, and report whether the bytes survive; and run Initialize All Settings and report again. Skip if
   no candidate is testable, and say why.
6. **Conclusion.** Rank the options by risk against option (a), with the evidence. Say which questions only hardware
   can answer. Take no decision.

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\registry.md` (questions 1–2), `work\out\options.md` (questions 3–4, 6), `work\out\trial.md` (question 5,
  if run), `work\out\cmd\`.
- `work\evidence-manifest.json`.

## 3. Out of scope

Changing the hook, codec, plan, harness or OM-Emu; building the change; any acceptance decision or design choice;
hardware.
