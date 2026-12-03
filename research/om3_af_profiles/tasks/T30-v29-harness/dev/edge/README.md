# T30 dev: quick-move hold-boundary cases (Opus, 2026-12-02; EMULATOR-ONLY, scratch runs)

Sequence (`edgeBody` in `qm_v1.mjs`, `QM_EDGE=1`):
- (a) AF-ON down, Right down, AF-ON up, Right up;
- (b) Right down free (opens the direct screen), AF-ON down, Right up, AF-ON up;
- (c) a held Right, AF-ON up, then a free Right.

## Results

- **(a) is harmless.** An unpaired release reaching stock leaves the shooting screen and the live point unchanged (all runs).
- **(b): stock (`q45-stock`).** AF-ON down over the open direct screen returns to shooting. Afterwards stock's held Right
  acts as a free press: it opens direct and moves the live point 529 → 532. Stock's held-arrow drop is state-dependent.
- **(c): candidate.** The held Right in that state carries `*A1 = 0x9f`/`0xaf` (`q42-cand/claims.txt`), and the hook
  claims it, moving the AF-ON point. After AF-ON up, **the next free Right does nothing**: live stays 529, the screen
  stays on shooting.
  - The trace (`q50-cand/hits.json`) shows that free press reaching the wrapper with `*A1 = 0x11`. It sends index
    `0x11` (message `0x900a`, the direct-screen move), which the shooting GUI ignores.
- **Tried and not sufficient:**
  - pairing releases with claimed presses (`q42`);
  - passing every release to stock (`q46`);
  - returning 0 from the skipped call (`q49`).

  The behaviour is the same in each.
- **Reading (`INFERRED`).**
  - The wrapper's argument word is a mode set upstream: `1` held/drop, `0x9f`/`0xaf` open-editor, `0x11` in-editor
    move.
  - Suppressing an open-editor-mode press leaves that producer believing the direct screen opened, so it desyncs from
    the GUI.
  - The ordinary held case (`*A1 = 1`) is unaffected: the unlinked and linked regressions stay identical (`q47`, `q48`).
  - The affected cases are standard zone All and states like (b).
- **Next:** T33 identifies the producer of the argument word and how a claimed open-editor-mode press can leave it in
  step.
- **Hook state.** Releases now always pass to stock, and a skipped call returns 0.

## Fix (T33 option 1), 2026-12-02 (`fix/`)

The QM hook skips `FUN_610b43f9` at its arrow call site `0x610a2553` when the owner byte is 2, MODE is not 1, and the
UI_IN full key (observed at `0x600460ff`) is an arrow press.

| Run | Result |
|---|---|
| `q52` edge | Held Right 403 → 406; the next free Right opens direct and moves 529 → 532 (previously ignored). |
| `q53` regression, unlinked | Identical to `q06`. |
| `q54` regression, linked | Identical to `q05`. |

See the T33 decision.
