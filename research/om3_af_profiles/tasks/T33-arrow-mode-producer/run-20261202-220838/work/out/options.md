# 3. Ways to stay in step

No option is chosen. Each one is for a claimed open-editor-mode press, the press on which `FUN_610b43f9` writes `0x9f` / `0xaf` and the claim skips `FUN_610c7fa9`.

The current claim sites are `0x61081e41` and `0x61081e59`, both calls of `FUN_610c7fa9` inside `FUN_6108166e`. Both are after `FUN_610ba097` (`0x61081af1`, `0x61081c73`). By the time the claim runs, the scratch has been written, the argument words have been copied, and the next key already takes `FUN_610b9fdb`.

## Claim earlier, before FUN_610b43f9

STATIC. `FUN_610b43f9` is the function that stores `0x9f` at `0x610b45d1` and `0xaf` at `0x610b4657`, sets `_DAT_62b7f9b8`, and calls `FUN_61086a44` before those stores (`610b43f9.c` lines 183 and 214–247). The publisher calls that then copy the scratch are `0x61081af1` and `0x61081c73` in `FUN_6108166e`, and `0x610826a8` and `0x61082795` in `FUN_61082377`.

INFERRED. A claim that skips `FUN_610b43f9` on this press leaves the scratch at the `FUN_610b9eb7` default 1, so `FUN_610ba097` publishes the drop value, and the in-editor table is never selected. The next free Right then stays on `FUN_610b43f9` and publishes `0x9f`, which is what stock does after a real close.

Cost. The hook's predicate (owner byte 2, mode byte not 1, D0 an arrow press code) is known at the wrapper call, where D0 still holds the key code. `FUN_610b43f9` takes a mode id in its first argument and reads the key from the scratch. The predicate does not drop in unchanged. Skipping `FUN_610b43f9` on a real free press, owner not 2, would stop the direct screen opening. The gate has to keep that press on the stock path. Stock function: `FUN_610b43f9`.

## Restore the word after the claim

OBSERVED-EMU. After the claimed down the argument words are `0x9f` and `0xaf` (`04-stdout.txt` lines 166–167). The release then republishes `0x13` from `FUN_610b9fdb`, and the next down republishes `0x11`. `FUN_610ba097` is the only writer of `0x6246593c` and `0x62465954`.

INFERRED. Writing the pre-press values `0xb0` and 1 back into those two words, or writing 1 into the scratch the way `FUN_610b9eb7` does, lasts only until the next key. That key fills the scratch from the in-editor table and `FUN_610ba097` copies it. Restoring the two words does not put the dispatcher back on `FUN_610b43f9`.

The state that has to be undone is the state `FUN_610b43f9` commits, the same state the stock close clears. Stock's close does it by running `FUN_610b4c00` (scratch `0xa0` at `0x610b4dd5`) and `FUN_61091e4b` (scratch `0xb0` at `0x61091ef4`) and returning the GUI to `0x0108`. Whether storing `_DAT_62b7f9b8` alone is enough, or safe, was not run. One emulator start was left and was not spent on a restore trial.

Stock functions: `FUN_610ba097` for the argument words, `FUN_610b9eb7` for the scratch default, `FUN_610b4c00` and `FUN_61091e4b` for the close that actually makes the next Right publish `0x9f`.

## Send the event stock sends when the direct screen closes

OBSERVED-EMU. Stock's close is an AF-ON down while the screen is direct, or OK. AF-ON down publishes `0xa0` then `0xb0` and the GUI returns to `0x0108` (`01-stdout.txt` lines 29–30 and 72–76; `03-stdout.txt` lines 83–86). The next free Right publishes `0x9f` (`03-stdout.txt` lines 111–112). OK publishes `0x14` then `0x16`, then `0xb0` (`03-stdout.txt` lines 103–108).

There is no single close index. `0x9713` and `0x9749` are the messages the skipped wrapper would have sent for `0x9f` and `0xaf`; sending them opens the screen the claim is avoiding. On the candidate, the AF-ON up after the claim publishes 1 (`04-stdout.txt` line 170). The `0xa0` store at `0x610b4dd5` does not run, because the direct screen never opened and `FUN_610b4c00` is not entered.

INFERRED. Replaying the close means running the stock AF-ON-down path that reaches `FUN_610b4c00` and `FUN_61091e4b`, which on stock runs because the screen is direct. Calling `FUN_610c7fa9` with `0xa0` or `0xb0` is a different action from that path, and it was not observed.

Stock functions: `FUN_610b4c00`, `FUN_61091e4b`, and the publisher `FUN_610ba097`. The call the claim skips is `FUN_610c7fa9`.
