# T33 decision (Opus)

**Verdict: CLOSED, ACCEPT-WITH-CORRECTIONS on the record; corrections recorded here. Option 1 is built in T30 dev and
fixes the desync in the emulator.** Date: 2026-12-02.

Run `run-20261202-220838` (four emulator starts; Ghidra read-only) was reviewed in `run-20261202-225309-review`
(gpt-6.2-sol, model verified; isolation clean).

## Established

- **The words and their writer.** The wrapper's argument words (`0x6246593c`, `0x62465954`) are written only by
  `FUN_610ba097` (`0x610ba1b2`, `0x610ba1f4`). It copies a scratch (source `0x62458510`, +`0x20`/+`0x38`) and is called
  in `FUN_6108166e` (`0x61081af1`, `0x61081c73`) and `FUN_61082377`. The wrapper `FUN_610c7fa9` runs later
  (`0x61081e41`, `0x61081e59`).
- **The mode values.**
  - **Open editor, `0x9f` / `0xaf`:** written by `FUN_610b43f9` (`0x610b45d1`, and `0x610b4657` under a further
    condition). It logs `CheckModeDirectSubAppStateShooting` and commits the state that sends the next key through the
    in-editor table.
  - **In editor, `0x11` / `0x13`:** written by `FUN_610b9fdb` (`0x610ba00b`) from the key table (`0x01000016` →
    `0x11`).
  - **Drop, `1`:** the scratch default, from `FUN_610b9eb7`.
  - **`0xb0`:** written by `FUN_6109fec4` / `FUN_61091e4b`; that writer list is not exhaustive.
- **Stock close** (q01, q04 phase b). AF-ON down over the open direct screen publishes `0xa0` (`FUN_610b4c00`,
  `0x610b4dd5`), then `0xb0`, and the GUI returns to `0x0108`. The next free Right is back in open-editor mode.
- **The desync** (q02, q04).
  - A claimed open-editor-mode press still runs `FUN_610b43f9`. The screen stays on shooting, and the close path never
    runs.
  - The next free Right is put into `0x11` mode by `FUN_610b9fdb` and sent as `0x900a` to the shooting screen, which
    ignores it.

## Sol's corrections, recorded here (the run files are not edited)

1. q03 used a non-passthrough test body and is supplemental, not part of the compliant evidence. The stock open and
   reset findings rest on q01 and on q04 phase (b); the desync rests on q02 and q04.
2. Absence claims for writers and the close path are bounded to the recorded watch windows. The alternate `0xaf`
   condition must be stated, and the `0xb0` writer list is non-exhaustive. The first Right after an AF-ON close is
   distinct from the final free Right after OK.
3. **Options (Q3).**
   - Interception at `FUN_610b43f9` was exploratory; its other calls and state writes need accounting.
   - The pre-press argument values are the observed `0xb0`/`1` pair; whether restoring them is safe, and its effect on
     the dispatcher, are unresolved.
   - The close is a recorded sequence of sends and GUI transitions; whether a single replay suffices is unresolved.
4. **Records.** The manifest should add the T30 edge outputs and the candidate overlay, identify the q01/q02 driver
   revision, and record the instruction walk behind `sites.txt`.

## Option 1, built (`OBSERVED-EMU`, Opus T30 dev, 2026-12-02; `tasks/T30-v29-harness/dev/edge/`)

**Change.** `FUN_610b43f9` is called for the shooting-screen arrow press from `0x610a2553` (return `0x610a255a`, mode
id `0x3b`; q51 probes). The free Right's in-editor press does not call it. The QM hook:
- observes the UI_IN full key at `0x600460ff`;
- **skips the call at `0x610a2553`** when the owner byte is 2, MODE is not 1, and the key is an arrow press
  (`0x02000005`–`0x02000008`).

The press then stays in drop mode (`*A1 = 1`), is claimed at the wrapper as in the ordinary held case, and no
open-editor state is committed.

**Results.**
- Edge sequence (`q52`): after AF-ON over the open direct screen, the held Right moves the AF-ON point 403 → 406. The
  following free Right opens the direct screen and moves the standard point 529 → 532. Before this, it was ignored.
- The unlinked and linked regressions, including standard-All, are identical to T29 r1 (`q53` = `q06`, `q54` =
  `q05`).

**Carried into acceptance (Sol correction 3).**
- `FUN_610b43f9`'s other 11 call sites are untouched. Only the `0x610a2553` site is gated, and only for arrow presses
  while AF-ON is held.
- The function's other state writes on that path (`_DAT_62b7f9b8`, `FUN_61086a44`) are skipped with it. Their effect
  needs an acceptance session, for example with Subject Detect and C-AF active.
