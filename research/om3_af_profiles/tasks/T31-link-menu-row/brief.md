# T31: design inputs for an AF-ON "position link" menu row (static, emulator)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-12-02 · Workspace: `om-emu\` (pinned OM-Emu), `ref\`, `inputs\`, `projects\` (Ghidra)

## 0. Context and rules

**Why this task exists.** The owner's position link (item 6) needs an Off/On setting. Codec v4
(`ref\tasks\T30-v29-harness\dev\codec_v4.mjs`) stores it as one CRC-covered bit. Opus will add the setting to the
AF-ON editor page (Menu › AF › 2. AF › AF Button, page 27), next to the existing "AF Target Mode" row (`0x3D6F`).

The row recipe already exists:
- `ref\analysis\button-af\readiness\t3-afon-zone-row\` (README, `design\T3i-design.md`, `T3i-help.md`, `t3j\result.md`);
- `ref\analysis\button-af\AFON-MENU-RESEARCH.md` §8 (the private record for `0x3D6F`, the cloned hash-registered
  editor descriptor, value routing, faces `0x6158ba1c`);
- the T8 overlay `ref\tasks\T8-afon-integrated-acceptance\run-20261119-132229\work\out\overlay-combined-t8.csv` and
  the run-11 harness (`afon_hooks_v14.mjs`, `plan_v15.mjs`), which build and route the row.

This task maps that recipe onto a second row with two choices. It builds and chooses nothing.

**Rules.**
- **Emulator: at most three emulator process starts.**
  - Four raw files per start; keep the ledger.
  - `node26` by name.
  - Candidate sessions use the run-11 harness and the T8 overlay unchanged; stock sessions use the pinned image.
  - Passthrough instrumentation only; label every trial write.
- **Static.** Ghidra read-only (`-readOnly -noanalysis`, via the launcher). Scripts under `work\scripts\`. Do not
  modify OM-Emu, any harness file, the overlay, or `ref\`.
- **Labels.** `OBSERVED-EMU`, `STATIC` (file and line, or address), `INFERRED` only.
- **Manifest.** Hash every compared source, the brief, the `0101` resource block, and every output.

## 1. Questions

1. **The existing row, exactly** (`STATIC`, from the overlay CSV and the design docs). List every overlay change that
   makes the "AF Target Mode" row: the page entry or row list, the record and its relocated array, the editor
   descriptor and its hash registration, faces, help text, the UI ID, and the harness-side value routing in
   `afon_hooks_v14`. Give each change's address, size and role.
2. **Room on page 27** (`OBSERVED-EMU` and `STATIC`). How many rows does page 27 have with the candidate overlay? Is
   there a row limit, or scrolling? Could a further row be added, and where (after "AF Target Mode")? Take one
   screenshot of the candidate page.
3. **A two-choice row.** Which stock row shows Off/On (or similar two-face) choices through the same widget type, and
   with which faces, record shape and count? Name a stock donor descriptor and faces for an Off/On chooser.
4. **The changes a second row needs** (`INFERRED`). Produce a table, in the form of question 1, for a "Position Link"
   row:
   - a UI ID outside every UI-map range (check that the candidate, for example `0x3D70`, is unused, as `0x3D6F` was);
   - the record and array growth (is there room in the relocated array?);
   - the cloned descriptor and hash slot;
   - faces and help text;
   - the overlay bytes it would add (count), and where they could go;
   - the value routing the harness needs (getter and setter answers for the new UI ID, mapped to the codec v4 link
     bit).
5. **Risks** (`INFERRED`). What could a second row disturb: menu cursor order, the page's row count elsewhere, the
   hash table, the backup ID list (T19), or Initialize All Settings (T21)?

## 2. Records

`work\result.md`; `work\out\row-recipe.md` (1), `work\out\page27.md` (2), `work\out\two-choice.md` (3),
`work\out\link-row.md` (4–5), `work\out\screens\`, `work\out\cmd\`; `work\evidence-manifest.json`.

## 3. Out of scope

Building the row or changing the overlay; the harness; acceptance; hardware.
