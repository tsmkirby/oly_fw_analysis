# T15b decision (Opus)

**CLOSED-PARTIAL.** Sol's review (`run-20261125-155544-review`) is REJECT on procedure: Grok started six observation
processes (one import failure, three runs with a wrong operation value, the faithful `p-a-save`, `p-k2-save`) against
the brief's cap of five. The deviation is disclosed. No correction round: the corrections Sol lists are wording, and
the findings themselves were independently checked by Sol from the retained records.

**Adopted** (Sol: CONFIRMED, from the records; the emulator behaviour is `OBSERVED-EMU` from the faithful trace
`run-20261125-145956/work/out/obs-p-a-save/` and `obs-p-k2-save/`):
1. **The keys.** M offsets 210188 and 211428 are the settings working copy `0x8b54` (2300 dwords at `0x62952724`),
   indexes 1338 (`0x62953c0c`, MODE_AF_FRAME_POS) and 1648 (`0x629540e4`, MODE_AF_FRAME_POS_CW). `0x8b54` is not in the
   harness's 63 `LIVE` slots and not a LAYOUT key.
2. **The writers.** While MODE is 1, the native setter `0x60063431` (stores at `0x60063519`/`0x6006351b`, called from
   `0x6041987e`) writes 292 into index 1338 during `pas-e-up-down` and 409 into index 1648 during `pas-p-up-down`. The
   values stay to the menu save. Index 1646 (EXIF 8) is written 409 then 526 (setter entries only; not watched).
3. **The restores.** `restoreLeaks` covers `0x8b54[1339]` (the 4-byte shadow at `0x62953c10`), the size record, the
   global position and the editor object record; none of them covers indexes 1338, 1646 or 1648.
4. **Offset 4.** The bank generation word (`0x62920704`, stored at `0x6006144f`). The candidate saves three times
   (boot, `pas-back-shoot-down` after the editor exit, the menu save), K2 twice. The extra save is `INFERRED` to be the
   flush of a bank dirtied by the editor session; the trace does not separate the profile-cell stores from the
   working-copy stores as the last dirtying write.

**Not adopted as written:** Grok's fix options (§11). Sol's corrections 2–3 apply to any fix: the new restore must run
only at the editor exit (`leave`), not in the `copy-while-flag` or `copy-after-leave` paths, must restore both address
aliases, and its effect on the accepted sessions is untested until a run shows it. The getter count in §10 is seven
(two at MODE 1), not ten.

**Next.**
- **Offset 4 is an acceptance-rule question** (T15 decision-run1 lists it as not allowed). It goes to the owner.
- **The fix** is a new hook version (v11) by Opus: snapshot `0x8b54[1338]`, `[1646]` and `[1648]` at editor entry and
  restore them (both aliases) only in `leave`, before the deferred profile store. Then code review, then a new T15 run.
