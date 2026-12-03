# 2. The write that leaves the word at 0x11

## What the candidate does

The dev edge sequence is `edgeBody` with `QM_EDGE=1`. q02 is the candidate with mode-word watches. q04 is the same sequence with the scratch watches added. The hook file is the unchanged T30 claim: at `0x61081e41` and `0x61081e59` a press is skipped when the owner byte is 2, the mode byte is not 1, and D0 is an arrow press code.

OBSERVED-EMU. Phase (c) of q04, after a real open and a stock close have already run:

- `right-down-11` is the claimed open-editor press. AF-ON is held, so the owner is 2. `FUN_610b43f9` still runs: scratch+`0x20` goes `1 → 0x9f` at `0x610b45d1`, scratch+`0x38` goes `1 → 0xaf` at `0x610b4657` (`04-stdout.txt` lines 123–126). `FUN_610ba097` copies both onto the key object (lines 166–167). The screen stays `0x0108` shooting. The AF-ON point moves 403 → 406. Live stays 529 (line 54, the sample after the matching up).
- `right-up-11` is the release of that press. The scratch store is `0x610ba00b` in `FUN_610b9fdb`, value `0x13` (line 127), not the pre-editor release writer `0x610850ca`. The argument word goes `0x9f → 0x13` and the second word goes `0xaf → 1` (lines 168–169).
- `afon-up-12` publishes `0x13 → 1` (line 170). The sample is shooting, word 1, live 529 (line 56).
- `c-free-right-down` is the next free Right. `FUN_610b9fdb` at `0x610ba00b` writes `0x11` to scratch+`0x20` (line 129). `FUN_610ba097` at `0x610ba1b2` copies it: the argument word goes `1 → 0x11` (line 171). The key-up then copies `0x13` (lines 131 and 172). The sample after both is shooting, word `0x13`, live still 529 (line 61). The `0x900a` move is ignored.

q02 recorded the same argument-word write without the scratch watch: `c-free-right-down` `0x1 → 0x11` at `0x610ba1b2` (`02-stdout.txt` line 100), screen staying shooting, point 406 (line 52).

The word is `0x11` at the moment the wrapper runs for that free Right down. It is not left at `0x11` from the claimed press itself. After the claimed press the word is `0x13`, then 1. The free Right's own publish is the write that puts `0x11` in it. The reason that publish chooses `0x11`, rather than `0x9f`, is that the claimed press already ran `FUN_610b43f9` and the release already took `FUN_610b9fdb`.

## What stock does with the same keys

OBSERVED-EMU. q01 is stock, same edge body.

- The held Right in phase (a), before any direct screen, publishes 1 and restores `0xb0` (`01-stdout.txt` lines 62–63). The screen stays shooting. Same word path as the candidate's phase (a).
- The free Right in phase (b) publishes `0x9f` / `0xaf` and the screen becomes direct (lines 27–28).
- AF-ON down over that open screen publishes `0x9f → 1 → 0xa0 → 1 → 0xb0` (lines 72–76) and the screen returns to shooting (lines 29–30). q03 names those scratch stores: `0xa0` from `FUN_610b4c00` at `0x610b4dd5`, then `0xb0` from `FUN_61091e4b` at `0x61091ef4`.
- After that close, stock's next free Right publishes `0x9f` again (`01-stdout.txt` lines 92–93) and the screen opens (lines 46–47).

q03 presses Right while the direct screen is still open, which the edge body never does. That press publishes `0x11` from the same `FUN_610b9fdb` store (`03-stdout.txt` lines 79 and 130), live advances 529 → 532, and the screen stays direct (line 22). AF-ON down then runs the `0xa0` / `0xb0` close (lines 83–86) and the following free Right is `0x9f` again (lines 111–112).

So the `0x11` index is stock's in-editor move. Stock reaches it only while the direct screen is up. Stock leaves it by the close: AF-ON down over the open direct screen, or OK (`03-stdout.txt` lines 103–108, sample back on shooting with `0xb0`). Either close republishes the shooting idle through `FUN_610ba097`, and the next free Right is the open-editor pair `0x9f` / `0xaf` from `FUN_610b43f9`.

## What the candidate skips

The claim skips `FUN_610c7fa9`, so the `0x9f` / `0xaf` publish never becomes the `0x9713` / `0x9749` send and the GUI stays on `0x0108`. `FUN_610b43f9` and `FUN_610ba097` have already run. The candidate's source log after that press has no store at `0x610b4dd5` and no store of `0xa0` (the q04 source lines end at 132; the close index is absent). The dispatcher stays on the in-editor table, so the next free Right copies `0x11` into the word the shooting screen ignores.
