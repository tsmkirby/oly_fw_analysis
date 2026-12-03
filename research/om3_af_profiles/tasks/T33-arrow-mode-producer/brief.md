# T33: who sets the arrow wrapper's mode word (static, emulator)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-12-02 · Workspace: `om-emu\` (pinned OM-Emu), `ref\`, `inputs\`, `projects\` (Ghidra)

## 0. Context and rules

**Why this task exists.** Quick move claims a held arrow at the two CALL sites of the `sendEvent` wrapper
(`0x61081e41`, `0x61081e59`; T28, T29). The wrapper's argument word `*A1` behaves as a mode set upstream:

| `*A1` | Mode | Stock result |
|---|---|---|
| `1` | held | dropped |
| `0x9f` / `0xaf` | open editor | sends `0x9713` / `0x9749`; the direct screen opens |
| `0x11` | in editor | sends `0x900a`, the direct-screen move |

Read `ref\tasks\T30-v29-harness\dev\edge\README.md` and its outputs first. The problem:
- When the press arrives in open-editor mode (standard zone All, or after AF-ON is pressed over the open direct
  screen), quick move must claim it.
- After such a claim, the next free arrow arrives with `*A1 = 0x11` and is sent as `0x900a` to the shooting screen,
  which ignores it. The producer of the word evidently believes the direct screen opened.
- Ordinary held presses (`*A1 = 1`) are unaffected.

Also read: the T28 decision ("the producer of the two argument words is unidentified"), T25, T29, and the dev hook
`ref\tasks\T30-v29-harness\dev\edge\afon_hooks_qm.mjs` with its driver `qm_v1.mjs` (`QM_EDGE=1`).

**Rules.**
- **Emulator: at most five emulator process starts.**
  - Four raw files per start; keep the ledger.
  - `node26` by name.
  - The dev driver and hook may be copied into `work\scripts\` and run unchanged, or with passthrough observers added
    to the copy. Record every change to the copies.
  - Do not modify OM-Emu, the run-11 harness, the T30 dev files or `ref\`.
- **Static.** Ghidra read-only (`-readOnly -noanalysis`, via the launcher). Scripts under `work\scripts\`.
- **Labels.** `OBSERVED-EMU`, `STATIC` (file and line, or address), `INFERRED` only.
- **Manifest.** Hash every compared source, the brief, the `0101` resource block, and every output.

## 1. Questions

1. **The producer** (`STATIC`, `OBSERVED-EMU`).
   - Where are the two argument words (A1 at `0x6246593c` and `0x62465954` in T28's records) written?
   - By which functions, on which events?
   - What state does each value encode, and what transition sets `0x9f`/`0xaf`, `0x11` and `1`?
   Use write watchpoints on the two words across a free Right, a held Right, AF-ON down and up, and the direct
   screen's open and close.
2. **The desync** (`OBSERVED-EMU`). In the dev edge sequence, which write leaves the word at `0x11` after a claimed
   open-editor-mode press? What would stock have done next (the `0x9713`/`0x9749` path and the direct screen's close)
   that resets it?
3. **Ways to stay in step** (`STATIC`, `INFERRED`). For a claimed open-editor-mode press, list the options with their
   cost and evidence. For example:
   - claim earlier, before the producer updates the word (which site?);
   - restore the word after the claim (which value, written where, and is it safe?);
   - send the event that stock sends when the direct screen closes.
   Name the stock function each option relies on.
4. **Conclusion** (`INFERRED`). The producer, the state, and the options. Take no design decision.

## 2. Records

`work\result.md`; `work\out\producer.md` (1), `work\out\desync.md` (2), `work\out\options.md` (3), `work\out\cmd\`;
`work\evidence-manifest.json`.

## 3. Out of scope

Changing OM-Emu, the harness or the T30 dev files; acceptance; hardware.
