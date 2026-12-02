# T31 decision (Opus)

**Verdict: CLOSED, ACCEPT-WITH-CORRECTIONS on the record; corrections recorded here and carried into the T30 build.**
Date: 2026-12-02.

**Runs.**
- `run-20261202-060356` was interrupted: the session ended mid-run and there is no exit status. See
  `NOTE-INTERRUPTED.txt`. Its work is kept as `work-unaudited/`, not as evidence.
- The rerun `run-20261202-172509` (one emulator start; Ghidra not started) was reviewed in
  `run-20261202-175836-review` (gpt-6.2-sol, model verified; isolation clean).

## Established (Sol: CONFIRMED)

- **The T8 overlay's AF Target Mode row** (`STATIC`) has these structural pieces, all verified against the CSV:

  | Piece | Address | Size |
  |---|---|---|
  | Relocated list and two stock rows | `0x6031E928` | 80 bytes |
  | Kind-4 row: id `0x3D6F`, label `0x0DD2`, options `0x6158BA1C`, count 10 | `0x6031E978` | 36 bytes |
  | UI-238 clone | `0x6031E9A0` | 20 bytes |
  | Action table (third record editor `0x1E6`) | `0x6031EA00` | 72 bytes |
  | Face record | `0x6031EA48` | 36 bytes |
  | Help list | `0x6031EA6C` | 120 bytes |

  The six pieces total 364 bytes. With the four-byte profile head at `0x6031E920`, whose first byte is the row's
  initial value through the getter, the full recipe is 368 bytes (T3i).

  English strings: `0x0DD2` is `@A040@AF Target Mode`, `0x01A8` is `Choose the AF target area.`
- **Runtime routing.** `session_v5.mjs:349–378` redirects the page and source (eight-byte buffers, two zero bytes after
  the count), the action and binding pointers, prepends the `0x3D6F` hash node, and adds four `0x3D6F` value branches.
  `afon_hooks_v14` stores codec v3 in the unnamed `0x5B82` cells.
- **Page 27 with the overlay** (`OBSERVED-EMU`) has three rows: Priority, Priority (AF-ON), AF Target Mode (All glyph).
  - `STATIC`: 66 page entries; stock page 27 has count 2; page 41 has count 24 on the same viewer.
  - `FUN_61203696` bounds the page lookup, not the rows.
  - The relocated row array has 4 spare bytes, so a fourth row requires relocating it.
- **Two-choice donor** (`STATIC`): stock UI `0x50` (page 26) is a kind-4 count-2 row, descriptor `0x6061ABD0`, values
  `00 01`, face key 0 (On `0x00C6`, Off `0x05B4`), with eye-sensor help.
- **The new UI id** (`STATIC`, bounded to the inspected maps and fields): `0x3D70` is outside the mapped and index
  getter ranges and absent from the descriptor, binding, page-row, backup and My Menu fields checked. Editor `0x20A` is
  absent from the 416-record binding array.
- **Space and the link bit.** A 328-byte layout fits in the `FF` run after the 418-record binding copy, at
  `0x60322730`. The link bit is codec v4 bit 180, byte 22 bit 4.

## Sol's corrections, carried into the T30 build

1. **Recipe size.** The full recipe is 368 bytes with the profile head; record the eight-byte page and source writes.
2. **Navigation evidence and layout.**
   - The wrap after the third row, fourth-row navigation and long-page behaviour stay at their demonstrated level
     (inferred; the two Priority rows share a label). The build will record the selected row id on each Down.
   - Moving the source list is a layout choice: it already has room for four halfwords. 328 bytes is for the listed
     layout. The face-key holes are 48, 49 and 97.
3. **Value routing.**
   - A mapped return of zero for `0x3D70` is a hypothesis: T3a found that a mapped key of zero made the editor treat
     the row as unset, and T3i's working row returns `0xA70F`.
   - The build must decode and validate codec v4, give valid v3 records the Off default, and keep `link` through every
     later load and store. That means a shared profile path, not only the encoder; `profileOf` must carry the boolean.
   - The setter's D1 input and success return must be specified.
4. **Scope of the predictions.** Backup and reset retention hold only within T19's inspected writers and T21's tested
   route; a v4 record and the new row were not exercised through reset. The `0100` image used by `patchedFirmware`
   belongs in the manifest.

## Still open (owner text choice, not blocking)

The row's label and help sentence. 0101 has no "Position Link" string. Reusing face key 0 without a private help
pointer would show the eye-sensor sentences, so private help text is needed, as for the AF Target Mode row.
