# T15c: how the AF-ON editor initializes from the working-copy cells (emulator trace)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol
Brief version: 2026-11-25 · Workspace: `om-emu\` (pinned OM-Emu), `ref\` (research tree), `inputs\`

## 0. Context and rules

Read these first:
- `ref\tasks\T15b-afon-editor-store-leak\decision.md`, which identifies the leaked working-copy cells;
- `ref\tasks\T15-afon-persistence-stage\decision-run1.md` and `decision-run2.md`;
- the two run records:
  - `ref\tasks\T15-afon-persistence-stage\run-20261125-142809\` (v14, hook v10, the accepted behaviour);
  - `ref\tasks\T15-afon-persistence-stage\run-20261125-172132\` (v15, hook v11 with the restore at exit). In
    particular `work\out\t15r2-identity\session-zcand.jsonl` (the `work-restore` rows) and `log.jsonl`.
- your T15b trace `ref\tasks\T15b-afon-editor-store-leak\run-20261125-145956\work\`, including its scripts. You may
  adapt them.

**The harnesses** are in each run record's `work\harness\`. Use v14 (`afon_hooks_v10`) for the accepted behaviour.
Use v15 (`afon_hooks_v11`) only for question 3.

**Rules.**
- **Emulator only.** No hardware. Do not modify OM-Emu, any harness file, or anything under `ref\`.
- **Analyse the retained records first.** Write your own scripts under `work\scripts\`, importing the harness modules
  read-only.
- **At most five process starts in total**, counting every start: a failed import or a wrong-argument run counts.
  T15b exceeded its cap; this cap is strict.
  - Before your first emulator start, check your script with a dry import that starts no emulator session. That
    check does not count, if it starts no emulator.
  - Each start runs one plan session (`zcand`, `candidate` or `p-a-save`) with read-only instrumentation: memory
    watches, getter and setter entry observers, return-address capture. Do not change any hook answer; use
    passthrough semantics only.
  - Use `node26` by name, and record each command with its real exit code, stdout and stderr, in separate files.
- **Labels.** Label every claim `OBSERVED-EMU`, `STATIC` (file and line, or address), or `INFERRED`.

## 1. Questions

1. **The cells at entry (v14).** At each AF-ON editor entry in `zcand` and `candidate`, and the entries of
   `p-a-save`, give:
   - the values of `0x8b54[1338]`, `[1646]`, `[1648]`, `[163]` and `[240]`;
   - the AF-ON mirror's position and zone for the bank being edited (`bank()`).

   Is each cell equal to the mirror value for its bank? In the first entry of a session, is it the stock value?
2. **The readers.** While MODE is 1, which firmware reads of those cells initialize the editor's cursor position or
   zone? Give the getter calls and other reads with their return addresses and operations, and say which pose
   (landscape, EXIF 6, EXIF 8) uses which index.
3. **The divergence (v15).** In `zcand`, find the first operation whose editor state differs from v14 because of the
   restore. Confirm or refute the mechanism in `decision-run2.md`.
4. **Indexes 163 and 240.**
   - Their UI names: use the firmware registration walk from T15b.
   - Who writes them, and while MODE is 1 or 0.
   - Whether they are persisted in M.
   - Why run 1's store comparison did not see them. For example, `p-a-save` may not change them, or they may end
     equal to K2's.
5. **Fix options (description only, no code).** Describe the smallest change that keeps every stock cell at the K2
   value after the editor exit, and gives the AF-ON editor the same cursor behaviour as the accepted sessions. For
   example:
   - seed the cells from the mirror at entry, and restore the stock values at exit;
   - route the getter and setter of these indexes to the mirror while MODE is 1.

   For each option, state the risk to the nine accepted sessions, label it `INFERRED` unless observed, and say what
   evidence would test it. Do not implement any of it.

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\entry-cells.md` (question 1) and `work\out\readers.md` (question 2).
- `work\out\cmd\`: each start's command, exit code, stdout and stderr.
- `work\evidence-manifest.json`.

## 3. Out of scope

Changing the hook or the harness; any acceptance decision; hardware.
