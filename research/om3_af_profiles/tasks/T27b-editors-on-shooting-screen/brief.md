# T27b: the cursor editors on the shooting screen and in Add Effects (emulator)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-12-01 · Workspace: `om-emu\` (pinned), `om-emu-touch\` (E147 touch variant, r2), `ref\`, `inputs\`

## 0. Context and rules

T27 delivered touch on E147 (`touchSession` 7/7; key route identical with touch on and off). After Sol's part-A
correction the touch tree is r2 (pin `1b2a2dea…65e1`), and the test also checks the icon rect (8/8). T27 did not
enter the type-3 cursor editors for UI 2017 (Pin Hole III, index 5), 2031 (Vintage III, index 12) and 2034 (Partial
Color III, index 13). Every T27 tap was made from the ART selection page (`SS_MENU_LV/ID_ST_DIRECT_PICTUREMODE_ART`)
or Add Effects. Taps at (865, 478), (450, 477) and (739, 172) left for `SS_COMMON/ID_ST_CA_REQ_DISP`, which is the
shooting GUI (state `0x0108`), not an editor.

**Hypothesis to test (`INFERRED`, Opus).** On the stock bodies the filter's own adjustment (Partial Color's colour
ring, and the like) is drawn on the shooting screen after the filter is confirmed, and is changed with a dial, a key
or a touch there. T24's stored rectangles (x 586, w 306 or 8, h 62, at y 141, 461 and 525) sit on the right half of
the 900×600 TFT, consistent with a live-view overlay rather than the selection page. A second candidate is the Add
Effects option tiles T27 saw but did not tap.

Read first: `ref\tasks\T27-e147-touch-gate\decision.md`, its run `run-20261201-200054` (`work\out\editor-route.md`,
`editor-writes.md`, and `work\scripts\gate_v1.mjs`, whose watch, seed and route helpers may be copied into
`work\scripts\` and adapted).

**Rules.** As T27:
- do not modify either OM-Emu tree, any harness file, or `ref\`;
- **at most eight emulator process starts**, with the four raw files each and the ledger; count session opens and dry
  imports separately; invoke `node26` by name; keep every script revision;
- `OM_EMU_MODEL=E147`; passthrough instrumentation; the profile A seed only as in T27, labelled;
- the watch armed **before** each entry attempt; report the window as arm-to-final-drain per session;
- labels `OBSERVED-EMU`, `STATIC`, `INFERRED`; a manifest of every source and output, including the `0101` resource
  block the checkouts load.

## 1. Questions

1. **Confirming a filter.** For each of Pin Hole III, Vintage III and Partial Color III: select it on the ART page and
   confirm (OK; separately a tap on the selected tile; separately a half-press). Which GUI and screen follow, and is a
   filter-specific overlay drawn? Screenshots and texts.
2. **Add Effects tiles.** On Pin Hole III and Vintage III, Up opens Add Effects; T27's screenshots show option tiles
   below the title that were not tapped. Tap each tile, and use Left/Right/OK on them. Record as in question 3.
3. **Reaching the adjustment on the shooting screen** with the filter active:
   - front and rear dial turns; Up/Down/Left/Right; INFO; OK; Fn keys as stock;
   - taps inside each T24 rectangle on the shooting screen, and a drag along the long rectangles;
   - for Partial Color, whether `PLANC_UNOBSERVED` still blocks the frame there.
   Record gesture, GUI state and name, texts and a screenshot per input. Report a draw change in the rectangles, or a
   change of UI 2017, 2031 or 2034 through the mapped getter, as a candidate editor.
4. **Writes**, for every candidate editor: every write to the 32 bytes of `0x5b82`, every commit `0x600634ee` and
   setter call with caller and values; seeded profile A's survival after each action and a reopen; whether only index
   5, 12 or 13 changed.
5. **Conclusion** (`INFERRED`): per editor, entered or not, and own-index-only or not, with evidence; what stays open.

## 2. Records

`work\result.md`; `work\out\confirm.md` (1), `work\out\add-effects.md` (2), `work\out\adjust-route.md` (3),
`work\out\editor-writes.md` (4), `work\out\screens\`, `work\out\cmd\`; `work\evidence-manifest.json`.

## 3. Out of scope

Changing either OM-Emu tree; AF-ON design; acceptance; hardware.
