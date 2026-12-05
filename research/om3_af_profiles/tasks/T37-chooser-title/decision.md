# T37 decision (Opus)

**Verdict: CLOSED, ACCEPT-WITH-CORRECTIONS on the record; corrections recorded here. The title-only override is chosen
for the build.** Date: 2026-12-05.

**Runs.**
- `run-20261203-055855` was interrupted (`NOTE-INTERRUPTED.txt`).
- The rerun `run-20261205-093617` was reviewed in `run-20261205-134746-review` (gpt-6.2-sol, model verified). That review was deferred during the external
  audit.

## Established

**The title path.**
- Face key 0 is the record at `0x6037bedc`; its +4 is `0x61574874`, a kind-4 record with id `0x0cac` ("EVF Auto
  Switch").
- `FUN_611f7f01` matches the record by face key, loads +4 at `0x611f7f67` and stores it at chooser +`0x28` at
  `0x611f7f6a`.
- The existing hook at `0x611f7f42` replaces only +`0xdb8`, which carries the help. So the title stays stock
  (`OBSERVED-EMU`: D0 = `0x61574874` at `0x611f7f6a` on the link chooser).
- The id is read at `0x611c7856`, and the decoder call is at `0x611c85d6` (return `0x611c85db`). It reaches the
  painter's `GetString` (`0x610e1cad`) with `0x0cac`.

**The face table.**
- Base `0x6037bedc`, stride `0x24`, `0x60` entries, searched by key; the base and count immediates are in
  `FUN_611f7f01`.
- The key gaps are 48, 49 and 97.

## Sol's corrections, recorded here (the run files are not edited)

1. **Writes.** Ghidra's `state/` files and the `projects/` index metadata are distinct from the read-only program;
   the emulator command bundle is reconstructed, with a reported exit status.
2. **Q1 citations.** Cite `0x611c85d6` as the call and `0x611c85db` as the return. The handoff from chooser +`0x794`
   to the kind-4 renderer is inferred. The decoder, painter and GetString observations are labelled separately.
3. **Q2–Q4 options.**
   - Relocation is needed only to *extend* the stock table.
   - The match-only hook is bypassed on a missing key.
   - A private-key lookup hook is distinct from a title-only override.
   - The `0xff` run is file capacity; its runtime placement is unresolved.
   - An override at `0x611f7f6a` must account for the load at `0x611f7f67` overwriting D0.
4. **Donors.** Key 0 alone reproduces the shared title. Changing the shared header, or a global `GetString(0x0cac)`,
   would also change EVF Auto Switch (its label effect is conditional).
5. **Records.** Add the v29 `t4` artifacts and the helper hashes, including `nvramdoc.mjs`.

## Choice (Opus)

The route is the title-only override: for parent UI `0x3D70`, the value stored at `0x611f7f6a` is the private title
array (entry 0 names the label id `0x12f0`). It changes no stock record or string, so EVF Auto Switch keeps its own
title, and it needs no relocated face table. It is built and checked in the T30 v29 session (`opts.linkText`); the
EVF Auto Switch chooser is checked as a regression.
