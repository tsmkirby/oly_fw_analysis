# T15 design decision (Opus)

**Design round CLOSED: REJECT after the correction round.**

| Round | Review | Verdict |
|---|---|---|
| design v3 | `run-20261124-202001-review` | ACCEPT-DESIGN-WITH-CHANGES (8 corrections) |
| design v4 | `run-20261124-202803-review` | REJECT-DESIGN (5 corrections) |

**Accepted by Sol and kept for the next design:**
- the store at editor exit, deferred to the settle wrapper;
- the changed-record reload while the editor is closed, outside callbacks, with the callback-depth guard and the
  collision guard;
- the order store, then reload, then writer;
- arming by the `load` operation;
- the saved-bank mapping 0/4/2;
- fail-closed encode and readback, and protected named cells;
- the EXIF 8 coverage;
- the K2 control without edits, with live-settings equality and a strict M/E comparison;
- the chained seed document with the fixed clock and teardown capture;
- the explicit scope (Â§0, Â§9).

**Why it was rejected** (`OBSERVED-EMU` from the accepted run 4, through Sol):
1. **The fixture.** The T8d editor steps do not produce T10b `PROFILE_A`. At `candidate-e-ok-up` the zones are
   2/2/2, the landscape position is 292, the dimensions are all 3 and the steps are all 1. After
   `candidate-p-menu-up` the EXIF 6 position is 409.
2. **Unencoded mirror state.** After the accepted EXIF 6 edit, mirror `0x88b2[0]` (offset `0x22`, not in codec
   v2) is 409, where the factory value is 526. Full-mirror equality after a reload would reject an accepted edit.
   Whether such bytes matter depends on which mirror bytes the AF-ON reader, the writer window and the display
   consume. That is not established.
3. **Smaller items, for the next design:**
   - B's presses need an independent anchor, and the release op ids must be named;
   - the run-4 `identity.json` and authenticated input hashes are needed;
   - C1 needs distinct legal witness values with readbacks;
   - the save checkpoints must be made explicit.

**Different approach: T15a.** A Grok audit of the 71 mirror bytes, reviewed by Sol. For each byte it establishes
whether the editor changes it, whether the AF-ON paths consume it, and whether codec v2 encodes it. If a byte is
changed and consumed but not encoded, codec v2 is incomplete for the product, and a codec decision follows. Design v5
comes after T15a.
