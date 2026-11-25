# T15a: which AF-ON mirror bytes the editor changes, the AF-ON paths consume, and codec v2 stores

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol
Brief version: 2026-11-24 · Workspace: `om-emu\` (pinned OM-Emu), `ref\` (research tree), `inputs\`

## 0. Context and rules

Read these first:
- `ref\tasks\T15-afon-persistence-stage\decision-design.md`;
- Sol's review `ref\tasks\T15-afon-persistence-stage\run-20261124-202803-review\review.md`;
- design v4, `ref\tasks\T15-afon-persistence-stage\run-20261124-202617-opus-design2\design_v4.md` (§1.1, the field
  table).

**The sources:**
- **The accepted run 4** (T13d, `ref\tasks\T13d-display-proof\run-20261124-192825\work\`):
  - `out\t13d4-identity\identity.json` (full states per operation, including the 71-byte mirror), `log.jsonl`
    and the session files;
  - `harness\afon_hooks_v9.mjs` (the reader, the writer window, the display hooks, `LAYOUT`, `FACTORY`).
- **The codec:** `ref\analysis\button-af\readiness\t10b-afon-profile-codec\scripts\codec_v2.mjs` and its tests.
- **The mirror layout:** T3l `profile-layout.md` and T3b/T3m, under `ref\analysis\button-af\readiness\` or their
  task folders.

**Rules.**
- **Emulator only.** No hardware. Do not modify OM-Emu, any harness file or anything under `ref\`.
- **Analyse the retained records first.** Write your scripts under `work\scripts\`.
- **Observation processes.** At most three, only where the records and the source cannot answer. They run the
  accepted harness modules read-only, with passthrough observers on the getter and the hook's mirror reads only.
  Record each command and exit code.
- **Labels.** Label every claim `OBSERVED-EMU`, `STATIC` (file and line, or address), or `INFERRED`.

## 1. Questions

1. **The byte table.** For each of the 71 mirror bytes (`0xa031eeb0` + 0..70), give:
   - its key and index (`LAYOUT`) and its factory value (`FACTORY`);
   - **changed:** does any operation of the accepted candidate and zone-candidate sessions change it, compared with
     its value after the first editor entry? List the op ids and values.
   - **consumed:** which hook path reads it (the reader's `back` cases, the writer window's `slotAddr` answers, the
     display hooks, `bank()`), with source lines.
   - **encoded:** whether codec v2 stores it, and as which field.
2. **The gap.** List every byte that is changed and consumed but not encoded. For `0x88b2[0]` (offset `0x22`) in
   particular, say whether any hook path ever reads that offset, given that the writer window answers `0x88b2[0]`
   from the bank cell `0x5962[bank()]`.
   - For each gap byte, show whether its value is derivable from encoded fields (for example, equal to the edited
     bank's position), with evidence from the records.
3. **The actual edit outcomes.** From `identity.json`, give the profile projection (codec v2 fields) of the candidate
   mirror after each editor exit in the T8d candidate and zone-candidate sessions:
   - zones, size and positions per bank 0, 4 and 2;
   - the dimensions and steps.

   Give the 26-byte `encode` of each one, computed with codec v2 by your script, or the RangeError if it is out of
   domain.
4. **Consequence (description only).** If the gap is not empty, describe the smallest codec change (a codec v3 field,
   and the bit budget against the 40 spare bits) or the smallest reconstruction rule that would make a reload preserve
   everything consumed. Do not implement either.

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\mirror-bytes.csv` (the byte table) and `work\out\gap.md`.
- `work\out\edit-projections.json`.
- `work\out\cmd\`: each process's command, exit code, stdout and stderr.
- `work\evidence-manifest.json`.

## 3. Out of scope

Changing the codec, the hook or the harness; any acceptance decision; hardware.

## Correction round (Sol review `run-20261124-211033-review`, REJECT)

Read the review in `ref\tasks\T15a-afon-mirror-field-audit\run-20261124-211033-review\review.md`. Make its five required corrections in `work\` only. Do not run an emulator process; a script process for the analysis is allowed.

1. **The consumption table.** Add separate columns for:
   - "hook can answer": the writer window's generic `slotAddr` branch, `afon_hooks_v9.mjs` lines 261–265, covers every valid `LAYOUT` cell;
   - "native call site established": the writer, converter and display listings;
   - "observed in a retained trace".

   Keep the `0x88b2[0]` substitution exception. Name the editor-only reads (`MODE === 1`, lines 303–328, and `initMirror`) as their own column.
2. **The gap list and reload conclusions.** Update both under the "hook can answer" meaning; this includes `0x24` (`0x90d1[0]`). Give the raw bit budget for each set (native-call, hook-can-answer, editor-visible) against the 40 spare bits.
3. **Reconstruction claims.** Limit them to the nine demonstrated exits. Do not claim general codec completeness.
4. **Command records.** Label the existing command records as reconstructed. From now on, capture real stdout, stderr and exit codes for every process you run in this round.
5. **The manifest.** Correct the manifest's self-listing statement, and refresh all affected hashes.
