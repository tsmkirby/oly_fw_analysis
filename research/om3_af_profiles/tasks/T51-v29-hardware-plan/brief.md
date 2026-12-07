# T51: fact-check the v29 camera-stage plan (static, read-only)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-12-06 · Workspace: `ref\` (research tree), Ghidra (read-only)

## 0. Context and rules

Opus drafted `ref\tasks\T51-v29-hardware-plan\plan-draft.md`. It places the three cases that T50 left open (H1, H2,
H3) into the hardware phase plan.

**Rules.**
- Static and read-only. **No emulator. No camera, hardware or flashing.** Write only under `work\`.
- Every claim is labelled `STATIC` (with the address or file and line), `ARCHIVE` (a file in `ref\`, with its path) or
  `INFERRED`.

## 1. Questions

1. **Facts.** Check every factual statement in the draft against the archive:
   - the risk acceptance;
   - the one-body record;
   - the stage-1 statement;
   - the NO-GO;
   - the T22/T23 budget figures;
   - the 43-byte tail;
   - the T41 `0x2c` finding;
   - the R7 behaviour;
   - the CPU3 boundary.

   For each, say correct, wrong (with the correct value) or unsupported.
2. **H1, the user-facing setting behind `0x2c` and `0x3b69`.** Find the writers and readers of UI cells `0x2c` and
   `0x3b69` (`STATIC`), and any menu row, string or mode that sets them. Name the camera setting, or settings, a user
   would change to make the selector at `0x603f408f` bypass the portrait branches. If you cannot identify one, say so,
   and list the candidates with their evidence.
3. **H2, editor entry routes.** List the stock routes that open the AF target editor without arrows: the Super Control
   Panel, menu items, and assigned buttons. For each, say whether entry reads the working copy `0x8b54[1338]` or the
   committed point (`0x88b2[0]` / `0x5962[bank]`). Use the T42 and T43 records and `STATIC` evidence.
4. **H3.** Name the stock AF Button / Subject Detect settings the G4.3 steps need, with their exact menu strings as
   the archive records them.
5. **Gaps.** Is anything that the hardware phase plan or the stage-0 record requires missing from the draft?

## 2. Records

`work\result.md` (structure of `templates\result.md`), `work\evidence-manifest.json`.

## 3. Out of scope

Running anything; any decision; editing the draft.
