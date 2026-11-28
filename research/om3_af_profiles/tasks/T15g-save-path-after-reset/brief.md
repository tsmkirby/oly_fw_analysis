# T15g: the menu save path after the menu has been used (emulator trace)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-11-28 · Workspace: `om-emu\` (pinned OM-Emu), `ref\` (research tree), `inputs\`

## 0. Context and rules

Read these first:
- `ref\tasks\T15-afon-persistence-stage\decision-run6.md`;
- the run record `ref\tasks\T15-afon-persistence-stage\run-20261128-163354\`, in particular
  `work\out\t15r6-identity\log.jsonl` (the `pao-sv-*`, `pas-sv-*` and `pk2-sv-*` rows), the session files, and the
  seed `nvram-p-a-save.json`;
- that record's harness `work\harness\`: `plan_v11.mjs` (`saveOps`, `c1Ops`, `resetOps`, `p-a-open`, `p-k2-save`,
  `p-a-save`), `real_v19.mjs` (`seek`, `walk`, `home` and the key delivery), and `relations_t15_v8.mjs`
  (`saveTitle`, `saveRow`, `saveScreen`, `saved`);
- your T15e trace (`ref\tasks\T15e-reset-5b82-trace\run-20261128-113402\work\scripts\trace.mjs`), which you may
  adapt.

**Rules.**
- **Emulator only.** No hardware. Do not modify OM-Emu, any harness file, or anything under `ref\`.
- **Analyse the retained records first.** Write your own scripts under `work\scripts\`, importing the harness modules
  read-only.
- **At most five emulator process starts in total**, counting every start, including failed imports and
  wrong-argument runs. A dry import that starts no session does not count.
  - Keep a ledger in `work\out\cmd\ledger.md` listing every start and dry import, counted or not.
  - For each start, save the launching shell's own transcript as `work\out\cmd\<nn>-shell.txt` (the command line
    and the printed `$LASTEXITCODE`), and the command, stdout and stderr in separate files.
  - Use `node26` by name.
  - Use passthrough instrumentation only, and change no hook answer.
- **Labels.** Label every claim `OBSERVED-EMU`, `STATIC` (file and line, or address), or `INFERRED`.

## 1. Questions

1. **The failing path.** Replay `p-a-open` (hooked, seeded from the retained `nvram-p-a-save.json`) through
   `pao-rs-af-up`. Then run its `saveOps` press by press. After the menu opens and after every press, report:
   - the page title (`pageTitle` of the texts), the highlight and the texts;
   - whether the cursor is in the tab column or on a page row.

   Continue past `pao-sv-cp1` without judging, up to `pao-sv-cp4`.
2. **The controls.** Record the same per-press screens for the save sequence of `p-k2-save` (stock) and of
   `p-a-save` (hooked). They pass in run 6. Together with question 1, that shows how the 20 Left presses reach `2.AF`
   when the menu is fresh, and where the `p-a-open` path diverges.
3. **The menu's memory.** From questions 1–2 and the code, say what decides the page and row the menu opens on: the
   last page used, a stored cursor, or the reset. Say whether that position is held in the settings stores M or E that
   the store comparison checks (`INFERRED` unless observed).
4. **A deterministic path (description only).** Give the minimal change to `saveOps` that reaches `2.AF` and the
   `AF Target Mode` row from every observed start, and still produces the same screens as K2 at `cp2`–`cp4`. For
   example, a bounded `seek` on the page title, or a fixed preamble. Show from your records that it would reach the
   same `cp1`–`cp4` screens as K2 in all three sessions. If your trace allows it within the cap, try the change in one
   session and report it as `OBSERVED-EMU`. Do not edit the harness.

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\save-path.md` (questions 1–4) and `work\out\cmd\` (the ledger and each start's records).
- `work\evidence-manifest.json`.

## 3. Out of scope

Changing the hook, the plan or the harness; any acceptance decision; hardware.
