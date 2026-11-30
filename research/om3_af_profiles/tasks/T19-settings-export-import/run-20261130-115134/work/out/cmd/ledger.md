# Emulator ledger

Brief version 2026-11-30. Cap: six emulator process starts.

| Kind | Count |
| --- | --- |
| Emulator process starts | 0 |
| Session opens | 0 |
| Dry imports | 0 |
| Failed imports | 0 |

No start was made, so there are no command, stdout, stderr, or exit files.

Reason: question 3 allows a trial only when a path can be driven in OM-Emu without modifying it. The card save/load menu is not in this firmware (`work\out\paths.md` section 1.1). The PTP/USB data path and OI.Share HTTP are not modelled (`om-emu\docs\hle-gaps.md` sections 4.10 and 4.11). The static answer is in `work\out\paths.md`. `node26` was not run.
