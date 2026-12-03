# T32: a free chooser editor id for the Position Link row (static, emulator)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-12-02 · Workspace: `om-emu\` (pinned OM-Emu), `ref\`, `inputs\`, `projects\` (Ghidra)

## 0. Context and rules

**Why this task exists.** Opus built the Position Link row (UI `0x3D70`) in the emulator from T31's layout
(`ref\tasks\T30-v29-harness\dev\row\`). The row draws on page 27, shows Off through its getter, and the cursor reaches
it. Pressing OK opens a screen chosen by the action record's **editor id**, and every id tried so far opens another
screen:

| Editor id | Screen opened |
|---|---|
| `0x20A` | "Assign Folder to Copy to" (`row/out/r01`) |
| `0x1E5` | "AF Area Pointer" |
| `0x1E7` | "Subject Detection" |
| `0x1E8` | "Eye Detection Frame" |
| `0x1E6` | AF Target Mode's zone chooser: the binding lookup returns its record first (`row/out/e1e6`) |

T8's AF Target Mode row works with `0x1E6`, which has no stock binding record. The screen an editor id opens therefore
comes from a dispatch separate from the 416 binding records. The binding record then supplies the UI and the chooser
parameters (T31 Q1; `session_v5.mjs` lines 349–378; T3i).

Read first:
- `ref\tasks\T31-link-menu-row\decision.md` and its run's `work\out\link-row.md`;
- `ref\analysis\button-af\readiness\t3-afon-zone-row\` (README, `design\T3i-design.md`, `t3j\result.md`);
- `ref\analysis\button-af\AFON-MENU-RESEARCH.md` §8;
- `ref\tasks\T30-v29-harness\dev\row\session_v6dev.mjs` and `qm_row_v1.mjs`.

**Rules.**
- **Emulator: at most four emulator process starts.**
  - Four raw files per start; keep the ledger.
  - `node26` by name.
  - The row driver may be copied into `work\scripts\` and run with `QM_LINKEDITOR=<hex>` (its existing switch).
    Record which ids were tried.
  - Do not modify OM-Emu, the run-11 harness, the T30 dev files or `ref\`.
- **Static.** Ghidra read-only (`-readOnly -noanalysis`, via the launcher). Scripts under `work\scripts\`.
- **Labels.** `OBSERVED-EMU`, `STATIC` (file and line, or address), `INFERRED` only.
- **Manifest.** Hash every compared source, the brief, the `0101` resource block, and every output.

## 1. Questions

1. **The dispatch** (`STATIC`). From the page-27 OK press to the opened screen:
   - which function maps the action record's editor id to a screen or handler, and through which table (address,
     entry size, count);
   - what `0x1E6`'s entry is, and why it opens the generic chooser that reads the binding record.
2. **Candidate ids** (`STATIC`). List every editor id whose dispatch entry is the same generic chooser handler as
   `0x1E6` and which has no record among the 416 stock bindings. Exclude ids that any stock action table, row or code
   path uses. For each, give the dispatch entry and the evidence that it is unused.
3. **Test** (`OBSERVED-EMU`). With the row driver, try the best one or two candidates. For each, report:
   - the screen opened;
   - whether it shows the row's two faces (Off/On);
   - whether Down then OK calls the setter for `0x3D70`: the driver's `linkLog`, `link` and the `ROW` line;
   - whether a store follows and the stored record decodes as codec v4 with `link` true.
   Include screenshots.
4. **Alternative if no id is free** (`INFERRED`). Can the binding lookup be made to select by UI rather than by editor
   id for this row? For example: where the lookup takes its key, and whether a row-specific hook could pass `0x3D70`'s
   record. State the cost.
5. **Conclusion** (`INFERRED`). The usable id or route, with what stays open. Take no design decision.

## 2. Records

`work\result.md`; `work\out\dispatch.md` (1), `work\out\candidates.md` (2), `work\out\test.md` (3),
`work\out\alternative.md` (4), `work\out\screens\`, `work\out\cmd\`; `work\evidence-manifest.json`.

## 3. Out of scope

Changing OM-Emu, the harness or the T30 dev files; the label and help text; acceptance; hardware.
