# T15 owner decision: the art non-vacuity rule (2026-11-29)

**Question** (`decision-run10.md`). Run 10 stopped only on the T10 art rule "the named cells change at least once in
the control trace". The stock art navigation never reaches the Toy Photo / Vintage / Partial Color type-3 cursor
editors, and no task has reached them in OM-Emu (T2, T2b BOUNDARY).

**Owner's answer:** option 1, "Lets go with the recommendation if you really think its safe".

**The safety assessment given to the owner before proceeding** (Opus, `STATIC`):
- The AF-ON record lives only in the 13 unnamed `0x5b82` cells, and codec v3's CRC covers only those bytes
  (`codec_v3.mjs` encode/decode). A stock write to a named cell cannot change or invalidate the record by
  construction.
- Every candidate store reads back and fails if a named cell changed (`afon_hooks_v14.mjs`, "T15 store changed named
  cell").
- What stays unproven is that the stock cursor editors write only their own cell. T2's ownership verdict rests on the
  direct mapped-setter call, not on the UI editor. That gap is a stated BOUNDARY and must be closed before any
  hardware use.
- Only the reporting of an emulator result changes; no hardware is involved.

**What changes (v28).**
- `judgeArt` records whether the named cells change in the control trace as a BOUNDARY observation (never a failure).
  The `p-art-session-checks` row lists it.
- Every other art relation stays: equal trace length, and equal named cells and frame hash at every step. v28 also
  requires a three-cell named array at every step of both traces, so a missing read cannot pass.
- Reaching a type-3 cursor editor in OM-Emu becomes a separate exploratory task (not scheduled).
