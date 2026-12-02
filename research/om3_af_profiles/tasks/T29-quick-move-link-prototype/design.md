# T29: quick move and the position link — emulator prototype (Opus)

**Status: PROTOTYPE (Opus development, EMULATOR-ONLY). Not an acceptance run; not reviewed yet.** Date: 2026-12-02.

Owner items 6 and 7 (`tasks/OWNER-2026-12-01/decision-owner.md`; FEATURE-SPEC, requirement addition of
1 December 2026). Built on the T25 and T28 findings.

## What was built

`prototype/afon_hooks_qm.mjs` is `afon_hooks_v14.mjs` (T15 run 11, sha256 `7584442a…`) plus two blocks. The full diff
is `prototype/afon_hooks_qm.diff`. The patch scripts that produced it are kept beside it. Its imports point at the
run-11 harness files, which are unchanged.

**1. Quick move (item 7).**
- Hooks are placed on the two CALL sites of the `sendEvent` wrapper, `0x61081e41` and `0x61081e59` (T28).
- While the owner byte `0xa031ed04` is 2 and MODE is not 1, the hook skips the call for any arrow code, press or
  release:
  - `0x100000a` up, `0x100000e` down, `0x1000012` left, `0x1000016` right;
  - each release is the press code + 1.
- It records the press once, at the first site.
- In the settle wrapper, outside emulator callbacks, the AF-ON point of `bank()` moves by the live step
  (`0x5871[0..1]`) on the 39 × 27 grid. Like stock, it stops where the next step would leave the grid.
- Then the mirror is written, and the existing `applyWriter` republishes the AF-ON record.
- Why skip rather than observe: in a point zone stock drops the held arrow at the wrapper (`*A1 == 1`, T28). With the
  standard zone **All**, stock instead sends it (`*A1 = 0x9f`/`0xaf`) and opens the direct editor (observed here). The
  claim makes both cases behave as item 7 asks.

**2. Position link (item 6).**
- The link flag is set by `QM_LINK=1` for this prototype; its storage and menu are not built.
- When an AF-ON publication is owed, the standard kind `0x84d1[0]` and position `0x88b2[0]` are cached through the
  getter, in the settle path.
- **Linked and the standard zone is not All:** the AF-ON point is the standard position, used with AF-ON's own zone
  type (writer-time `0x88b2[0]` answer and display hook). A held arrow moves the shared standard point, writing
  `0x88b2[0]` and `0x5962[bank]` as the stock move does.
- **Standard zone All (kind 2), or not linked:** AF-ON uses its own saved point, and quick move moves that point.

## Results (`OBSERVED-EMU`, scratch runs `q05` linked and `q06` unlinked; `prototype/out/`)

**Unlinked (`q06`).**
- AF-ON down publishes the seeded point, 400.
- Held Right, Right, Down, Up give 403, 406, 523, 406.
- Seven held Lefts give 403, 400, 397, 394, 391, then stay at 391 (column 1, the edge stop).
- The standard live point stays 526 throughout, and the screen stays on shooting.
- AF-ON up restores 526. AF-ON down again publishes 391 (kept).
- A free Right then moves the standard 526 → 529 and opens the direct screen, as in stock.

**Linked (`q05`).**
- Standard Small at 526, AF-ON down: publishes 526 with AF-ON's Single zone (`14,2,0,0,255,0,255,0`, against stock
  Small `17,2,3,0,3,0,3,0`).
- Held Right: the shared point moves to 529, and live follows.
- AF-ON up: the stock record at 529.
- Standard set to All (four main-dial detents on the direct screen), AF-ON down: publishes AF-ON's own point, 400.
- Held Left: own point 397; the standard stays 532; the screen stays on shooting.

**Display.** The AF-ON frame follows the published point. In this emulator a higher column is drawn further left, for
the stock frame and the AF-ON frame alike (stock Right 526 → 529 draws left of centre). Quick move therefore moves on
screen the same way stock does.

## Behaviour choices taken for the prototype (recommended defaults; the owner may override)

1. **Linked + point zone:** a held arrow moves the shared standard point. That is what "linked" means; the alternative
   is to disable quick move while linked.
2. **Standard All + held arrow:** quick move moves AF-ON's own point, and stock's direct-editor opening is suppressed
   while AF-ON is held. Stock opens the editor; item 7 asks for quick move.
3. **Persistence of a quick-moved point:** the moved own point is kept in the mirror for the next press. Saving it to
   the stored profile is wired (`storeOwed`) but not exercised: persistence was not armed in these sessions.

## Open before acceptance

- **Link flag storage and menu.** Codec v3's spare byte 25 is outside the CRC, and a set bit currently triggers the
  "no profile" fallback (T25). The decoder must accept it, or move to v4. A menu row is needed (the AF-ON editor page
  is the natural home).
- **Portrait banks.** Bank selection with Orientation Linked, and the selector bypass via UI `0x2c`/`0x3b69` that T25
  corrected.
- **Persistence.** The save point for a quick-moved point, and the store when the editor is not opened.
- **Integration.** A harness version (v29) with acceptance sessions:
  - each direction;
  - edges per zone size;
  - C1–C4 steps;
  - linked and unlinked, through All and back;
  - S1 together with AF-ON;
  - persistence across a reopen.
  Then Sol code review and Grok runs, under the T15 bar.
- **Native size.** The native size of the two blocks must be added to the T22 estimate, for the section-10 tail
  (T26).
