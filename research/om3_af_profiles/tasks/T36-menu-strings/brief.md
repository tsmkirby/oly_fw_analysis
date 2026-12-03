# T36: how to show the owner's text for the Position Link row (static, emulator)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-12-03 · Workspace: `om-emu\` (pinned OM-Emu), `ref\`, `inputs\`, `projects\` (Ghidra)

## 0. Context and rules

**Why this task exists.** The owner chose the Position Link row's text (`ref\tasks\OWNER-2026-12-03\decision-owner.md`):
- label **"AF-ON Position Link"**;
- help **"Use the AF target position for AF-ON. AF-ON keeps its own target mode."**

The row (`ref\tasks\T30-v29-harness\v29\session_v6.mjs`, `opts.linkLabel` and `opts.linkHelp`) takes a label string id
and help records that name string ids. T31 found that the `0101` resource has no such strings, so the row shows
placeholders today (label `0x122b`, the eye-sensor help).

Read first:
- T31's decision and its run `work\out\strings-verified.txt` and `static-scan.txt` (string table reads);
- the T3 row design (`T3i-help.md`) for how the AF Target Mode row's label `0x0DD2` and help `0x01A8` resolve;
- the firmware-container notes in `ref\` (`firmware-container.md` in OM-Emu docs; the T26 decision on the container
  sum).

**Rules.**
- **Emulator: at most four emulator process starts** (four raw files each, ledger, `node26` by name). Copy the v29
  modules and the row driver `ref\tasks\T30-v29-harness\v29\check\qm_row_v2.mjs` into `work\scripts\` if used.
  Passthrough observers only.
- Do not modify OM-Emu, the harness, the v29 files or `ref\`.
- **Static.** Ghidra read-only. Scripts under `work\scripts\`.
- **Labels.** `OBSERVED-EMU`, `STATIC`, `INFERRED` only.
- **Manifest.** Hash every compared source, the brief, both resource blocks, and every output.

## 1. Questions

1. **String lookup** (`STATIC`, `OBSERVED-EMU`). Which function turns a string id into text for a menu row label, a
   chooser title and a help record?
   - Which table and block does it read (`0101` vs `0106`; language selection)?
   - What is the record format (offset table, encoding, length or terminator)?
   - Observe the AF Target Mode row resolving `0x0DD2` and `0x01A8`.
2. **Adding strings to the resource.**
   - Is there free space, or a count field, that would let two new strings be appended to the string table without
     moving others?
   - What checksum or container sum covers the resource block (T26's container sum, or a per-block check)?
   - Are the strings per language, and how many languages would need entries?
3. **Runtime substitution.** Could native code supply the text instead, for example by answering the lookup for two
   private ids from a buffer in the image tail?
   - Where would it hook?
   - What encoding does the renderer expect?
   Show it in the emulator with a passthrough-free trial only if it can be done as a labelled observer-side
   substitution; otherwise answer statically.
4. **Existing strings** (`STATIC`). Is there any existing string, or combination of existing strings, that renders
   the owner's text exactly? (Unlikely; record the search.)
5. **Conclusion** (`INFERRED`). The routes, with cost, risk and what is unknown. Take no decision.

## 2. Records

`work\result.md`; `work\out\lookup.md`, `work\out\resource.md`, `work\out\substitution.md`, `work\out\cmd\`;
`work\evidence-manifest.json`.

## 3. Out of scope

Changing any file or image; acceptance; hardware.
