# T15 run 6 decision (Opus)

**CLOSED-PARTIAL.** Run 6 (`run-20261128-163354`, Grok, v22, freeze `3956eec4…9659`, tags `t15r6-*`) stopped in the
identity process, in `p-a-open`, at `pao-sv-cp1`:
- **What failed.** The save sequence's first checkpoint expects the menu page `2.AF` and got `7.MF`. Texts:
  `7.`, `MF`, `MF Assist`, `Peaking Settings` and so on.
- **How far it got.** Of the log's 825 rows, 824 passed. The other six processes were not started.

**What passed** (`OBSERVED-EMU`):
- **Everything run 5 passed.**
- **The new reset checks.**
  - `pao-rs-yes` (`resetKept`): the profile cells and mirror were kept, and the C1 witness was restored to its
    fresh value by the reset.
  - `pao-rs-back`.
  - `pao-rs-af-down`: the AF-ON press after the reset gives profile A's target.
- **The owner's reset decision is confirmed on the emulator candidate.**

**The cause** (`STATIC` and `INFERRED`).
- **How the save navigates.** `saveOps` (`plan_v11.mjs`) opens the menu and presses Left 20 times without looking,
  then checks the title.
- **Where it worked.** In `p-k2-save`, `p-a-save` and the run-4 sessions, the menu had not been used before the save.
- **What is different in `p-a-open`.** The menu was last left on tab 6 (`Reset/Initialize Settings`), after the C1
  steps on Custom Mode. The fixed press count therefore lands on another page.
- **What is not known.** The retained records keep no per-press screens. So which pages the presses visit, and what a
  deterministic path to `2.AF` looks like, are not known. This is a defect of the plan's save path, not of the hook or
  of the reset.

**Decision.** Open **T15g**, a Grok emulator trace of the save path after the menu has been used, with the K2 and
`p-a-save` paths as controls, reviewed by Sol. v23 then gets a deterministic save path (Opus, code review) and run 7.
