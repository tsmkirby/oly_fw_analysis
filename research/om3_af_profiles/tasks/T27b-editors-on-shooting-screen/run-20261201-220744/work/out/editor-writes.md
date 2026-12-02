# Writes for the candidate steps

Key `0x5b82` is 16 words, 32 bytes. Indices 5, 12, and 13 are UI 2017, 2031, and 2034. The watch is a 32-byte range at the RAM base found for slot B, plus the commit at `0x600634ee` and the indexed setter at `0x60063431`. The UI getter `FUN_6041931e` is hooked at its entry and at its return `0x60419360` (bytes `df e0 14`). A change of UI 2017, 2031, or 2034 would be a new D0 at that return. The windows below run from the arm after `open_session` to that session's final drain, except the drag sessions, which stop at the fault and have no drain.

## The only writes are the labelled seed

Session `seed` in `work/out/seed.jsonl` calls the indexed setter thirteen times, once for each unnamed index, and commits thirteen times. Indices 5, 12, and 13 are not in that list. The reason on each call is "T16b profile A unnamed word, pas-presave".

The first setter row, index 0, is `d0` 23426 (`0x5b82`), `d1` 0, `a0` 0, `a1` 42767, caller `mdr` `0xA2100007` (the host call). The matching commit row is `d0` 23426, `a1` 42767, caller `mdr` `0x600634EB`, which is the return site in the indexed setter immediately before the commit at `0x600634EE`. The step `seed-profile-a` holds all thirteen setter rows and all thirteen commit rows. The words, in index order 0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 14, 15, are 42767, 8707, 16386, 52370, 18488, 17476, 17476, 18724, 8738, 518, 7172, 14084, 162. The CRC after the seed is 41527 (`0xA237`). The unnamed words match the profile. The named words stay 3200, the value already in those cells before the seed.

The seed window is arm 2754665300 ns to drain 6892004660 ns. The getter ran 20938 times, with stack mismatch 0, and ids 2017, 2031, and 2034 were called 0 times. The reopen window drains at 4289484740 ns, 16014 getter calls, mismatch 0, the same three ids called 0 times, CRC 41527, named cells 3200, 3200, 3200.

## Later sessions

These processes load `work/out/nvram/profile-a.json`. Each one's log has 0 commits of key `0x5b82`, 0 indexed setter calls for that key, 0 range hits on the 32 bytes, 0 mapped-setter calls whose id is 2017, 2031, or 2034, and 0 fresh getter values for those ids.

| Log | Key commits | Range hits | Getter values for 2017, 2031, 2034 |
| --- | --- | --- | --- |
| `work/out/confirm.jsonl` | 0 | 0 | 0 |
| `work/out/effects.jsonl` | 0 | 0 | 0 |
| `work/out/adjust.jsonl` | 0 | 0 | 0 |
| `work/out/adjust2.jsonl` | 0 | 0 | 0 |
| `work/out/clean.jsonl` | 0 | 0 | 0 |
| `work/out/keys.jsonl` | 0 | 0 | 0 |

Every reopen check in those logs reports CRC 41527, `unnamedOk` true, and named cells 3200, 3200, 3200. The seed survives the confirms, the Add Effects taps, the dial and key matrix, the black frames, and the following reopens.

The six drag sessions fault before their drain, so a write that occurred inside the faulting touch would not have been read back. The base frame of each drag, taken after the filter was confirmed and before the touch, already shows the three named cells at 3200 and CRC 41527. No commit row was logged on the way to that base.

## What the candidate steps wrote

The steps that changed pixels inside a stored rectangle, or that changed GUI, are listed in `adjust-route.md` and `add-effects.md`. For every one of them the named cells stayed 3200, 3200, 3200. Index 5 did not change on its own, and neither did index 12 or 13. There is no own-index write to report, because there is no write to those indices after the fresh value 3200.
