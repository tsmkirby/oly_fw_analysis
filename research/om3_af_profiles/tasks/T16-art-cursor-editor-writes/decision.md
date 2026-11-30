# T16 decision (Opus)

**Verdict: ACCEPTED-WITH-CORRECTIONS; the cursor-editor question stays a BOUNDARY, continued as T16b.** Date: 2026-11-30.

## Runs

| Run | Grok claim | Sol review |
|---|---|---|
| `run-20261129-202545` | Static map; selector routes; editors not reached (touch off, Partial Color surface uncomposed); no `0x5b82` write observed; seeded profile A kept | `run-20261129-223508-review`: **REJECT** (coverage and safety wording overstated; records) |
| `run-20261129-224822` (report correction) | The same findings, scoped as Sol required | `run-20261130-002624-review`: **ACCEPT-WITH-CORRECTIONS** (three record corrections, below) |

## Established (confirmed by Sol, `OBSERVED-EMU` unless marked)

- `STATIC`: UI ids 2017, 2031 and 2034 map to `0x5b82` indices 5, 12 and 13. They are absent from the descriptor table
  `0x6061912c` and the link table `0x605b49d4`. Each has one `0x8003` widget binding with two fields equal to 15. No
  literal reference to the widget-group bases was found, so the dispatch and the editor callers are unresolved.
- A fresh boot reads 3200 in the three named cells and 0 in the unnamed cells.
- Creative dial position 3 opens the ART page on Pop Art I. Main-dial detents 10, 24 and 27 give Pin Hole III (the
  internal Toy Photo, UI 2017), Vintage III and Partial Color III.
- Up on Pin Hole III and Vintage III opens Add Effects. Up, or the Super Control Panel's OK, on Partial Color III opens a
  surface that OM-Emu's compositor cannot draw (`PLANC_UNOBSERVED`, channel 2, offset `0x0624`). Whether it is the
  cursor editor is unresolved.
- **Touch cannot be enabled for E147 in the pinned OM-Emu.** The model sets `touch: false` (the touch controller's I2C
  completion is not modelled), and `play.mjs` gates `touch_on` on model support. A command-line setting is not enough.
- Across runs 01–04 the hooked entries (indexed setter, mapped setter, whole-key default, span copies) recorded no
  `0x5b82` write, and all 342 stock samples kept the fresh pattern.
- With profile A's 13 unnamed words seeded and saved, every one of 159 later samples kept them, and the record
  decoded to profile A (CRC `0xa237`) after two reopens.

## Limits (why this is not yet closed)

- No cursor editor was entered, so move, confirm, cancel, reset and their writes are unobserved.
- The hooks started after `open_session` and did not cover the indexed commit routine `0x600634ee` (also reached from
  the replay `0x600630a3`). No storage-range write trace was taken. A transient or same-value write could be missed.
- The seeded trial did not repeat run 04's Partial Color Up and Super Control Panel route.
- The first trial reads do not exclude a pre-existing NVRAM file holding the fresh pattern.

## Sol's round-2 corrections, recorded here (the run files are not edited)

1. The manifest's `brief.md` hash is the original execution brief (`0bb17341…e8d`). The correction round ran on the
   brief with §4, `d9ef7dc0f2f7793bd1c4e4ce1a7e1b319c87db9c13dbcab6a42dbb0f24e6abad`. Claim 11's Pin Hole correction is
   `ref/tasks/T15-afon-persistence-stage/run-20261129-112457-review/review.md` §5.
2. The process count: five emulator-bearing launches, eight session opens, and two dry imports, the earlier one
   uncaptured. The brief's cap of eight starts was met by either count.
3. In `editors.md` §3, `writes.mapped` counts UI ids, and `writes.otherKeys` counts indexed-setter calls by firmware key.
   Neither bucket attributes a call to cursor-editor code.

## Next: T16b

Close the editor write set without touch: a static trace of the `0x8003` cursor widget's handler to every write it
can make, and an emulator trace on the reachable screens with a watch on all 32 storage bytes of `0x5b82` from boot,
including `0x600634ee`.
