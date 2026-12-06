# T40: check the v29 session design against the build (static, no emulator)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-12-05 · Workspace: `ref\` (research tree)

## 0. Context and rules

**What exists.**
- Opus wrote the v29 session design: `ref\tasks\T30-v29-harness\v29\SESSIONS.md`. It implements the acceptance plan
  `ref\tasks\T30-v29-harness\v29\PLAN.md` (v2; R1–R14).
- The build so far is in `ref\tasks\T30-v29-harness\v29\build\`:
  - `plan_v16`, `gate_v17`, `exec_v23`, `real_v25`, `relations_t29_v1`, `afon_hooks_v15`;
  - the generator scripts `mk_*.cjs`, which show each change against the sealed T15 files.
- The sealed T15 harness is `ref\tasks\T15-afon-persistence-stage\run-20261129-113702\work\harness\`.
- The relevant decisions are T29, T31–T39 (`ref\tasks\T3*\decision.md`, `ref\tasks\T29*\decision.md`).
- OM-Emu is read-only at `ref\tooling\om-emu\`.

**Rules.**
- Static only: no emulator, no Ghidra.
- Do not modify anything under `ref\`. Write only under `work\`.
- **Labels.** `STATIC` (file and line) and `INFERRED`.
- **Manifest.** Hash every file read and every output.

## 1. Questions

1. **Expressibility** (`STATIC`). For each session in `SESSIONS.md` §3, can each op be written with the `plan_v16`
   vocabulary and delivered by `gate_v17`/`real_v25`? Name anything missing. Examples:
   - setting the standard zone and point (which keys, through `set`);
   - setting `0x2c`/`0x3b69`;
   - a pose with no op between it and the hold;
   - `screenText` on the chooser;
   - reading `0x0cac`'s value.
2. **Checks** (`STATIC`, `INFERRED`). For each `v29Check` kind in §1:
   - is each input it needs available to `exec_v23` (the op's `before`/`after` state, the qmrec row, earlier recorded
     states)?
   - can it pass vacuously?
   - does any expected value come from the code under test?

   Check the `move` arithmetic against `afon_hooks_v15.mjs` `applyQuickMoves` (grid, stop, ring), and say where the
   design's description differs from the code.
3. **References** (`STATIC`). Does every `ref:` name an earlier session in the §4 order, and an op that records the
   needed field?
4. **The one-settle claim** (`STATIC`). Verify §5.2 against `ref\tooling\om-emu\emu\src\lab\play.mjs` and `nav.mjs`:
   does every key edge settle? Is there any delivery in `real_v25` that posts input without a settle?
5. **Run-4 safety** (`STATIC`). Do the build changes keep the nine run-4 sessions' rows identical, as the T38 decision
   requires? Consider:
   - `exec_v23` (qmrec written separately, sdcaf relations only on v29 ops);
   - `real_v25` (qmRec and the extra reads only for `spec.v29`, `bindAfon` only for `spec.v29`);
   - `relations_t29_v1` (codec v4 judgements on existing persist checks).

   Name any change to a T15 session's rows or relations.
6. **Conclusion** (`INFERRED`). A list of the design changes you recommend, most important first. Take no decision.

## 2. Records

- `work\result.md` (structure of `templates\result.md`);
- `work\out\expressibility.md` (1), `work\out\checks.md` (2), `work\out\refs.md` (3), `work\out\settle.md` (4),
  `work\out\run4.md` (5);
- `work\evidence-manifest.json`.

## 3. Out of scope

Writing harness code; running anything; acceptance; hardware.
