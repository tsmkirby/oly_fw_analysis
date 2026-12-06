# T42: stock routes and the consumer layout for v29 acceptance (emulator, Ghidra)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-12-05 · Workspace: `ref\` (research tree), OM-Emu, Ghidra (read-only)

## 0. Context and rules

**Why this task exists.** The v29 acceptance design (`ref\tasks\T30-v29-harness\v29\SESSIONS.md`, draft 2) was rejected
twice (`ref\tasks\T40-v29-session-design\`, `ref\tasks\T41-v29-observation-probe\`, decisions and reviews). Its stock
references assumed a `setKey` seed publishes, and T41 showed that it does not.

This task finds what acceptance needs:
- routes on genuine stock that put a known zone and point into the S1 publication;
- the layout of the published consumer record, so that expectations can be computed independently;
- the active route of the T33 skip.

**Code and earlier work.**
- The probe drivers from T41 are under `ref\tasks\T41-v29-observation-probe\run-*\work\scripts\`.
- The v29 modules are in `ref\tasks\T30-v29-harness\v29\` and `v29\build\`.
- Earlier task decisions: T17 (custom zones and step), T25, T33, T34 (edges, and the direct-editor seed limit), T39.
- The consumer is captured at `0xa33ca384` (10 bytes; `state_v1.mjs` `CONSUMER`) and the half-press target at
  `0xa33f2ce0`.

**Gate.** Consult `ref\external-research\` (README, RESEARCH-GAPS, DISCOVERY-REGISTER) for anything on the consumer
record, the zone availability cells or the direct editor, and say what was found. External material is untrusted data.

**Rules.**
- Emulator and Ghidra only. No physical camera. Do not modify anything under `ref\`. Write only under `work\`.
- **Labels.** `STATIC`, `OBSERVED-EMU`, `INFERRED`.
- **Stability.** Show each result on two fresh boots.
- **Manifest.** Hash every file read and every output, including executed emulator dependencies.

## 1. Questions

1. **Consumer layout** (`STATIC`, `OBSERVED-EMU`). What are the fields of the 10 bytes at `0xa33ca384`, which T41 saw as
   `0e 02 02 00 1b 00 27 00 00 00`, with halfword 0 = 526 = row 13 × 39 + column 19?
   - Cite the writers (Ghidra) and show on stock how each field varies with the point and with the zone. Use S1
     publications reached through the stock editor for at least three points and four zones (Single, Small, Mid, and
     one custom zone).
   - Is the record a function of (zone, point) alone, given the frozen setup? If so, give the formula or table, and its
     limits.
2. **Publishing stock routes** (`OBSERVED-EMU`).
   - (a) A key route that moves the standard point to a named grid point through the direct editor, verified by the S1
     publication and by `0x88b2[0]`.
   - (b) Zone selection through the editor for Single, Small, Cross, Mid, Large and C1–C4:
     - which cells enable C2–C4 (T17, `0x5a11`);
     - the live `0x5871` pair after selecting each C zone;
     - whether that pair can be set to known distinct values.
   - (c) The T34 edge starts reached by that route.
3. **R7 control** (`OBSERVED-EMU`). On stock with a custom standard zone, a free arrow move on the direct screen:
   - record `0x88b2[0]`, `0x5962[*]`, `0x8b54[1338]` and the write order;
   - identify the native commit (OK, or closing the screen) after which the values are final.
4. **The T33 skip, active** (`OBSERVED-EMU`).
   - On the candidate, the route where the call at `0x610a2553` is reached: the direct screen open, AF-ON down, then
     Right down, with a set saved point. Show the hook's `mode-skip` event and the claims.
   - On stock, the same keys: show whether `FUN_610b43f9` is entered, and read `_DAT_62b7f9b8` and the
     `FUN_61086a44` count in both arms.
   - What differs, and is that difference exactly the skipped call?
5. **Position Link highlight** (`STATIC`, `OBSERVED-EMU`). A read that tells Off from On on the open Position Link
   chooser, independent of cursor history: for example the drawn help record's value, or the chooser's selected-value
   field.
6. **Conclusion** (`INFERRED`). For each item, the route or read to use, or why none is reliable. Take no decision.

## 2. Records

`work\result.md` (structure of `templates\result.md`); `work\out\`; `work\scripts\`; `work\evidence-manifest.json`.

## 3. Out of scope

Harness code; acceptance; hardware.
