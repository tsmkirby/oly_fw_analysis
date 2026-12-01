# T24: scope an E147 touch-panel model for OM-Emu (static, optional emulator observation)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-12-01 · Workspace: `om-emu\` (pinned OM-Emu, read only), `ref\` (research tree), `inputs\`, `projects\` (Ghidra)

## 0. Context and rules

**Why this task exists.** The last gate before hardware is the cursor-editor BOUNDARY (T15 close, T16, T16b): whether
the stock type-3 cursor editors for `0x5b82`'s named cells (UI ids 2017, 2031, 2034) write only their own cell.

On E147 these editors are entered by touch, and the pinned OM-Emu sets `touch: false` for E147
(`emu/src/fw/models.mjs`). The OM-3 entry says: "the touch init starts the touch task itself and both wait for the
controller's I2C completion (X): not modelled". `play.mjs` gates `touch_on` on model support.

**The owner approved (2026-12-01) adding E147 touch input to OM-Emu** to close the gate before hardware
(`ref\tasks\OWNER-2026-12-01\decision-owner.md`). Opus will implement the model. This task produces the
specification: what E147's touch path needs, by analogy with the bodies OM-Emu already runs with touch (E143, the E144
family, and the E118 family since `docs/model-survey.md` findings 84–89 and 114).

Read these first:
- `om-emu\emu\docs\model-survey.md` findings 84–89 and 114, and every other passage that mentions E147 and touch.
- In `om-emu\emu\src\fw\facts.mjs`: `touchI2c`, `touchRegList`, `touchIntWait`, `touchOpen`, the `touch_args` and
  `touch_api` facts, and the rule placement (`rulePlaces`).
- The touch lab and HLE code:
  - `om-emu\emu\src\lab\touchpanel.mjs`;
  - `display.mjs`'s S-TPREGLIST and `tp_i2c_write`/`tp_i2c_read`;
  - H-TPINIT and H-TPSTART, wherever they are defined;
  - `play.mjs`'s `touch_on` gate;
  - `om-emu\emu\test\test_touch.mjs`.
- `om-emu\emu\src\fw\models.mjs`: the OM-3 (E147), OM-1 II (E146) and E143 entries.
- `ref\tasks\T16-art-cursor-editor-writes\decision.md` and `ref\tasks\T16b-cursor-widget-write-set\decision.md`: the
  art-filter routes, the `0x8003` cursor widget, and Partial Color's uncomposed surface.

**Rules.**
- **Do not modify OM-Emu**, any harness file, or anything under `ref\`. Write scripts under `work\scripts\`. Ghidra is
  read-only (`-readOnly -noanalysis`, via the launcher).
- **Optional emulator observation: at most four emulator process starts** with the pinned OM-Emu unchanged (E147,
  touch off as the model sets it). Count them as in earlier tasks:
  - count every start, including failed imports; count session opens and dry imports separately;
  - keep `work\out\cmd\ledger.md`;
  - save four raw files per start (command, stdout, stderr, same-shell exit status), and check the exit file is well
    formed;
  - invoke `node26` by name, and keep every script revision.
  Instrumentation is passthrough only. Use starts only to observe where E147's touch init and task stop or wait.
- **Labels.** Use only `OBSERVED-EMU`, `STATIC` (file and line, or address), and `INFERRED`.
- **Manifest.** Hash every compared source (including the OM-Emu files you read and the launcher), and the brief.

## 1. Questions

1. **What OM-Emu does for touch today** (`STATIC`, OM-Emu source). Summarise the pieces a body needs to run touch, and
   say which of them are per-body facts and which are shared:
   - the facts read from the image (I2C write and read, register list, INT waits, open, gesture mask, API);
   - the lab models (`touchpanel.mjs`: controller address, version register, report format);
   - the HLE steps (H-TPINIT, H-TPSTART);
   - the touch-message index (S-TOUCHMAP, `0x9100`);
   - the `play.mjs` gate.
2. **E147's touch path** (`STATIC`, the decoded E147 image; `OBSERVED-EMU` where a start shows it). For each piece in
   question 1, find E147's equivalent, with addresses:
   - the controller's I2C slave address and bus;
   - the register list and version read;
   - the INT wait form;
   - the open and gesture-mask calls;
   - the touch task entry and what it waits on: the "I2C completion" the model note names (which flag or event, and
     what sets it on real hardware);
   - the sendEvent index for the touch message.

   Compare each with E143 and E146 (the same board family, per the model entries). Where E147 differs, say how, with
   addresses.
3. **What the facts code would do on E147 today** (`STATIC`). For each fact function: would it find E147's sites as
   written, fail (and at which `throw`), or find the wrong site? Do not run a modified OM-Emu; reason from the patterns
   and the image bytes.
4. **The cursor-editor entry** (`STATIC`, with T16/T16b).
   - For UI ids 2017, 2031 and 2034: which screens open them, and which touch input enters each (screen, element,
     approximate panel coordinate on the 900×600 TFT composite, gesture).
   - Is any of them reachable without touch (key, dial, SCP)?
   - Is Partial Color's surface (`PLANC_UNOBSERVED`) a separate blocker for 2017, 2031 or 2034, and which editor sits
     behind it?
5. **The specification** (`INFERRED`). A numbered list of the changes OM-Emu needs for E147 touch:
   - model-entry fields;
   - facts placements, with addresses;
   - lab-model differences;
   - HLE ordering (finding 88's init-before-open lesson);
   - tests: a tap on a known E147 control with a frame and GUI check, as `test_touch.mjs` does.

   Mark each item established, likely or unknown, and list what can only be learned by implementing and running it.
   Estimate the size of the change (files, functions). Take no implementation decision.

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\omemu-touch.md` (question 1), `work\out\e147-touch.md` (questions 2–3), `work\out\editor-entry.md`
  (question 4), `work\out\spec.md` (question 5), and `work\out\cmd\` if any start is used.
- `work\evidence-manifest.json`.

## 3. Out of scope

Modifying OM-Emu (Opus implements after this task); entering the cursor editors; any acceptance decision; hardware.
