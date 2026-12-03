# T37: where the Position Link chooser's title comes from (static, emulator)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-12-03 · Workspace: `om-emu\` (pinned OM-Emu), `ref\`, `inputs\`, `projects\` (Ghidra)

## 0. Context and rules

**Why this task exists.** The Position Link row (`ref\tasks\T30-v29-harness\v29\session_v6.mjs`, `opts.linkText`)
shows the owner's label and help through a `GetString` substitution (T36 decision). Its Off/On chooser still shows the
donor's title **"EVF Auto Switch" (string id `0x0cac`)**.

What is known:
- The row uses face key 0. The face hook at `0x611f7f42` swaps in a private face record (`LR.FACE`, `0x6032283c`)
  whose help pointer works.
- Rewriting that private record's +4 array, so that entry 0 names the private label id, did not change the title.
- T36 correction 2: the title comes from a separate kind-4 donor title record.
- The chooser `FUN_611f7f01` "walks the face table at `0x6037bedc`" by face key (T3h).

Read the T36 decision, `ref\tasks\T30-v29-harness\v29\check\out\t4\`, the T3 row design (`T3i-design.md`,
`T3i-help.md`), and T32's decision (binding fields, face key at +0x10).

**Rules.**
- **Emulator: at most four emulator process starts** (four raw files each, ledger, `node26` by name). You may copy the
  v29 modules and `check\qm_row_v2.mjs` into `work\scripts\` and add passthrough observers to the copies. Record every
  change.
- Do not modify OM-Emu, the harness, the v29 files or `ref\`.
- **Static.** Ghidra read-only. Scripts under `work\scripts\`.
- **Labels.** `OBSERVED-EMU`, `STATIC`, `INFERRED` only.
- **Manifest.** Hash every compared source, the brief, the resource blocks, and every output.

## 1. Questions

1. **The title path** (`STATIC`, `OBSERVED-EMU`).
   - In the chooser construction for the link row, where is `0x0cac` read from? Name the record, its address, and the
     function and instruction that read it.
   - How is that record found: by face key, by UI, by the descriptor, or by the binding?
   - Show the `GetString(0x0cac)` caller and the value chain back to the record.
2. **The face table** (`STATIC`).
   - The face table's base, entry size, count and search method; which code holds its base and count.
   - The face-key holes (Sol noted 48, 49 and 97 in T31).
   - Could a private face key with its own title record be added: by an unused slot, by a relocated table (as the
     page and action tables were relocated), or by a hook?
3. **Options** (`INFERRED`). For each way to make the chooser title read the owner's label, give its cost and risk:
   - a private face key;
   - a hook on the title read;
   - a different donor face key whose title can be redirected.
   Note any effect on the EVF Auto Switch row, which shares face key 0.
4. **Conclusion** (`INFERRED`). Take no decision.

## 2. Records

`work\result.md`; `work\out\title-path.md`, `work\out\face-table.md`, `work\out\options.md`, `work\out\cmd\`;
`work\evidence-manifest.json`.

## 3. Out of scope

Changing any file or image; acceptance; hardware.
