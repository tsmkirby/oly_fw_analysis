# T15d: what C1 Assign and Recall save and restore (emulator trace)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol
Brief version: 2026-11-27 · Workspace: `om-emu\` (pinned OM-Emu), `ref\` (research tree), `inputs\`

## 0. Context and rules

Read these first:
- `ref\tasks\T15-afon-persistence-stage\decision-run3.md`;
- the run record `ref\tasks\T15-afon-persistence-stage\run-20261127-101437\`, in particular
  `work\out\t15r3-identity\log.jsonl` (the `pao-c1-*` rows) and `session-p-a-open.jsonl`;
- the harness in that record's `work\harness\`: `plan_v7.mjs` (`c1Ops`, `C1_WITNESS`, `p-a-open`),
  `afon_hooks_v13.mjs` and `real_v14.mjs` (`setKey` and the `walk`, `seek` and `switch` actions);
- the design: `ref\tasks\T15-afon-persistence-stage\decision-design-v5.md` (the C1 requirement and its amendments);
- the earlier traces `ref\tasks\T15b-afon-editor-store-leak\run-20261125-145956\work\` and
  `ref\tasks\T15c-afon-editor-cursor-cells\run-20261125-175153\work\`, including their scripts. You may adapt them.

**Rules.**
- **Emulator only.** No hardware. Do not modify OM-Emu, any harness file, or anything under `ref\`.
- **Analyse the retained records first.** Write your own scripts under `work\scripts\`, importing the harness modules
  read-only.
- **At most five process starts in total**, counting every start, including failed imports and wrong-argument runs.
  - A dry import that starts no emulator session does not count. Keep its capture.
  - Keep a start ledger in `work\out\cmd\ledger.md`: one line per start, with the command and the exit code.
  - Each start runs one session with read-only instrumentation: memory watches, getter and setter entry observers,
    return-address capture. Do not change any hook answer, and use passthrough semantics only.
  - Use `node26` by name, and record each command's real exit code, stdout and stderr in separate files.
- **Labels.** Label every claim `OBSERVED-EMU`, `STATIC` (file and line, or address), or `INFERRED`.

## 1. Questions

1. **The witness writes.** In `p-a-open`, at `pao-c1-v1` and `pao-c1-v2`, what do the direct setter calls of
   `0x99a1[0]` write? Give the live cell, and whether `0x8b54[163]` (or any other working-copy index) changes.
2. **Assign.** During `pao-c1-assign-ok`, which memory does the firmware read to build the C1 slot (the working copy
   `0x8b54`, the live keys, or something else)? Where is the C1 slot stored, and what value of the witness does it
   hold afterwards?
3. **Recall.** During `pao-c1-recall-ok`, what does the firmware write into the live key `0x99a1[0]` and into
   `0x8b54[163]`, and from where?
4. **The stock control.** Run the same C1 sequence (`c1Ops`) in a session without the AF-ON hook:
   - a K2-like stock session (`hooks: false`), on a fresh boot;
   - your own plan object, built in your script from the harness's operation builders.

   Is the recalled value 2 there as well? If it is, the C1 relation as written is not a valid witness on the stock
   firmware, and the AF-ON hook is not the cause.
5. **A valid witness (description only).** Describe a witness the stock firmware does save into C1 and restore on
   Recall, for example a setting changed through the stock menu, or a different key. Show from questions 1–4 that it
   is saved and restored in the stock control. Also say whether the AF-ON relation's intent (Assign and Recall change
   neither the profile cells nor the mirror) is unaffected by the witness problem. Do not implement any of it.

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\c1-trace.md` (questions 1–3) and `work\out\stock-control.md` (question 4).
- `work\out\cmd\`: the ledger, and each start's command, exit code, stdout and stderr.
- `work\evidence-manifest.json`.

## 3. Out of scope

Changing the hook, the plan or the harness; any acceptance decision; hardware.

## 4. Correction round (2026-11-27, after Sol's review `run-20261127-114118-review`, REJECT)

Read `work\result.md` (your round-1 report) and the review (copied to `audit\previous-review.md`). This is the only
correction round. You may start **at most two more emulator sessions**. Add them to the same ledger, numbered after
your round-1 starts.

1. **The stock witness (required; Sol correction 1).** Start one stock session: stock image, no AF-ON hook, no
   candidate overlay, as in your session 04. Run these steps:
   1. write the working-copy witness `0x8b54[163]` to a value A through the setter with key `0x8b54` (not the live
      key), and read it back;
   2. Assign C1;
   3. write a different value B into the same cell, and read it back;
   4. Recall C1;
   5. read `0x8b54[163]` and the live `0x99a1[0]`.

   Use A and B different from each other and from the stock 2, and inside the setting's domain (for example A = 5,
   B = 10). Report whether A is restored in the working copy, what the live key holds, and the full call and watch
   record of steps 3–5.
2. **The loaded profile (optional, recommended).** One hooked session with a stored AF-ON profile loaded, as in
   `p-a-open`. It may come from a seed built by your script from the retained `nvram-p-a-save.json`. Run the C1
   sequence with the working-copy witness. Report the `0x5b82` cells and the 71-byte mirror before Assign, after
   Assign and after Recall.
3. **Corrections 2–5.**
   - Limit the round-1 profile and mirror claims to the sampled fresh, unset state.
   - Correct the §2 unpacked-resource hash statement.
   - Base the §6.7 bank stride on the scan spacing.
   - Distinguish the exit codes your script writes from process exit statuses that are captured externally. Capture
     the latter for the new starts (for example by recording `$LASTEXITCODE` or `$?` in the shell that started the
     process).
   - Apply the claim labels consistently.
   - Update the result, the PASS and BOUNDARY wording, and the manifest.

Records: as in §2, with the new sessions added. Keep the round-1 outputs.
