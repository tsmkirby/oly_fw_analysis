# T16b decision (Opus)

**Verdict: ACCEPTED-WITH-CORRECTIONS. The cursor-editor BOUNDARY is narrowed, not closed.** Date: 2026-11-30.
Run `run-20261130-004025` was reviewed in `run-20261130-024634-review` (gpt-6.2-sol, model
verified): ACCEPT-WITH-CORRECTIONS, all 439 manifest entries matching.

## Established (confirmed by Sol)

- `STATIC`: widget class `0x8003` is built by `FUN_6111caee` from the binding's class halfword, through thunk
  `0x6111cc78` and constructor `0x610da490` (vtable `0x6135993c`). The two 15s are style fields copied to the object at
  `+0x98`/`+0x9c`; their effect on the cursor's limits is unresolved. The builder path is shown for one of the three
  bindings (`0x60377060`).
- `STATIC`, scoped: in the sampled `calls.tsv` graph (256 vtable entries, 353 reached functions), none of the mapped
  setter, indexed setter, commit `0x600634ee`, replay `0x600630a3`, its fillers, the whole-key default or the span copies
  is reached. Several indirect calls are unbounded (parent `+0x114`, `+0x128`, `+0x1d8`, `+0x1dc`, the singleton at
  `DAT_60371440`, and the builder's parent call at `0x6116e7d3`).
- `OBSERVED-EMU`: `0x5b82`'s 32 bytes live at `0x62920CA6` (alias `0xA2920CA6`), M-image offset `0x5a6`.
- `OBSERVED-EMU`: with a CPU range watch on both addresses and a hook on `0x600634ee`, the full route (Pin Hole III,
  Vintage III, Partial Color III, both Add Effects pages, the Partial Color Up surface and the Super Control Panel route)
  made no write to the 32 bytes. A settings-menu OK committed indices 5, 12 and 13 only, with their existing value 3200.
- `OBSERVED-EMU`: from an absent NVRAM file, profile A's seeded 13 words survived the full route, including the Partial
  Color route, and two reopens. The saved M image holds them at `+0x5a6`; the decode is profile A (CRC `0xa237`).

## Sol's corrections, recorded here (the run files are not edited)

1. Claims 3, 4 and 10 hold only for the sampled graph. The byte-scan claim is unsupported. Two of the three
   list-to-builder traces are open. The additional indirect edges above are open. Replay types 1, 2 and 4 can write an
   index, a span and a whole key. Editor move, confirm, cancel and reset stay unresolved.
2. The save chronology: `q3b` and the seeded route ended with no new post from the final menu close (`posted: 6`,
   `before: 6`). The seed save did post, and both reopens are supported. The final menu-close post requested by the
   brief was not met for the complete routes. The firmware instruction that copies the bytes into the save buffer is
   open.
3. The probe covers CPU writes to the two fixed addresses while armed. Boot and restore, teardown, host-side writes and
   writes through another alias or a relocated pointer are outside it. Some arrow presses moved focus to Picture Mode or
   Add Effects, so not every input reached the same widget.
4. The manifest omits `om-emu/emu/checks/lib/env.mjs`, `om-emu/emu/src/core/mem.mjs` and `tools/bin/run-ghidra.cmd`.
   The first dry import has no raw capture.

## What this settles for the profile (`INFERRED`, Opus)

- **Narrowed.** Two tasks found no stock art-screen path that writes `0x5b82` at all, and the cursor widget's sampled
  code reaches no settings writer. What remains is the editors themselves (touch-entered on E147, or the uncomposed
  Partial Color surface) and the unbounded indirect calls.
- **The failure mode is safe by construction.** If a stock path ever wrote an unnamed word, the CRC-16 in codec v3
  would fail and the record would decode as "no profile". T15 showed this case: the AF-ON button falls back to All,
  as stock. The risk is losing the stored profile, not wrong AF behaviour. This is the residual risk the owner accepted
  for Q7 (a) on 19 Nov ("the CRC protects against misreading").
- **Closing it fully needs one of:** touch input modelled for E147 in OM-Emu (development work on the pinned emulator),
  or a check on the camera. Both belong to the pre-hardware stage. Neither blocks the remaining emulator work.

## Next

The cursor-editor item stays on the pre-hardware list in PROJECT-STATE, with the safe-failure note. Research moves to
the next open item: `0x5871` and the custom zones outside the profile.
