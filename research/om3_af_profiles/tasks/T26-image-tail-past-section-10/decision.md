# T26 decision (Opus)

**Verdict: CLOSED, ACCEPT-WITH-CORRECTIONS on the record (round 2); corrections recorded here.** Date: 2026-12-02.

Runs: `run-20261201-231857` (static) reviewed in `run-20261202-000529-review` (REJECT); correction round
`run-20261202-002024` reviewed in `run-20261202-010503-review` (ACCEPT-WITH-CORRECTIONS). gpt-6.2-sol, model
verified; static only, Ghidra read-only, isolation clean.

## Established (`STATIC`, confirmed by Sol)

- The decoded main runs from `0x60021020` to `0x62020fe0` (exclusive). Section 10 is dest `0x619fd000`, flash
  `0x519dc000`, end `0x61aa4800` (686,080 bytes). Its end is the single immediate at `0x60045ecb`; the loader length is
  end minus dest.
- The tail `0x61aa4800`–`0x62020fe0` is 5,752,800 bytes: 5,749,308 `ff` and 3,492 others in 15 runs, file
  `[0x01a8bfe0, 0x01a8cda0)` (flash end `0x51a8cdc0`). The non-`ff` runs are one MN103 blob linked at `0x50002000`
  (power standby / clock-change code). The reset head copies 4 KiB of it from `0x51a8c000` to `0xa1aad000` and on to
  `0x50002000`; later calls go to `0x50002909` and `0x50002a15`.
- **The gap `0x61aa4800`–`0x61aad000` (34,816 bytes of `ff`)** has no instruction immediate naming an address inside
  it. Coverage limits: the recorded relative-transfer patterns (1,466, zero confirmed instruction starts targeting
  it), not unlisted code, other operand forms, pointer tables, computed ranges, DMA or the secondary CPU. `0x607f0b33`
  names `0x51eb6106` (an `ff` byte outside the blob) and stays an unresolved candidate load.
- **Boot order:** `0x600455c5` (archived `USTART_L2`, CPU 2's entry; its launch edge unresolved) fills the 32-byte
  record at `0x61aae600` from `0x51ffffe0` *before* the section-10 copy (`mov 0xa,D0` and call at
  `0x600458bc`/`0x600458be`). An extension of section 10 starts to overlap that record above `0x61aae600` and covers it
  fully from `0x61aae620`; the file bytes there are `ff`, so a raised end past `0x61aae600` would overwrite the record
  after it is filled.
- **Region dependency:** the per-section step `0x60045f44` selects section 10's end on its guarded `n < 10` path and
  passes it into region-register writes for the earlier sections. A raised end changes those region writes.
- Container: the updater's sum is the 32-bit word total of head, descrambled body and tail, zero by the fixing word at
  tail `0x1c`. Any change to the word total (one changed word, or edits that do not cancel) needs the fixing word
  rebuilt. The listed upper loader computes a length and checks the copy helper's status; it has no payload checksum
  loop (bounded by T23's walk and its recorded stops).
- Updater: `0x60d41ea8` is a site inside `FUN_60d41e05`; its two execution arms and the additive checksum are
  supported; `FUN_6004f3bd` bounds the traced execution path. The string is `Execute_FirmwareUpdate start`.

## Sol's corrections, recorded here (the run files are not edited)

1. Q1–Q2: the transfer finding is "zero confirmed instruction starts in the recorded patterns"; 314 sites have no
   listed instruction; unlisted code, operand forms, pointers and flash targets are not covered; Ghidra references are
   candidates. The fourth boot-copy end is `0x603b76d4` (loaded via `0x629607a4`); `0x603a3804` stored at `0x629607a0`
   is unused. The startup stop list omits edges, notably `0x60021242` → `0x60073d02`, which dispatches through the
   table at `0x60123f58`. BSS and general heap bounds remain open.
2. Q3: the region step's lower endpoint must be reconciled with the table indexing (`table + 12*n` with one-based
   sections selects the following descriptor; selector 8 is set on this path; cases 1, 2 and 4 exist as alternatives).
3. Q4: the `0x50002000` stores and calls are static instruction evidence only; the inspected controller paths show no
   CPU read gate; mapping, backing device and post-startup execution from `0x51xxxxxx` remain open.
4. Q5: the separate pre-execution check (`FUN_60d41f08`, `FUN_60417460`) is outside the trace. Caduceus §5 reports
   historical SD-updater acceptance of modified E147 (OM-3 1.1) main blocks — evidence about this updater, not
   acceptance of these particular changes.
5. Records: carry the corrected bounds into each route; exact equivalence of run 1's summarised commands is unverified.

## Assessment of the packaging routes (`INFERRED`, Opus)

- **Extend section 10 by a few KiB** (the code needs about 1–2 KB; keep the end below `0x61aad000`, well short of the
  record at `0x61aae600`). Cost: one 4-byte immediate and the container fixing word. Open: who else reads the gap (DMA,
  CPU 2), what the earlier-section region writes do with a larger end, and the updater's pre-execution check.
  Precedent: Caduceus reports raising section 6's end the same way loaded probe code intact on an OM-3, and historical
  updater acceptance of modified E147 main blocks.
- **A small copier into free RAM**: needs its own instructions in an existing section (the scattered space T22/T23
  found short) and a destination proven free; no better than the first route.
- **Run from flash**: unsupported; the copied standby code shows the firmware itself copies before calling.
- **The extend-section-10 route is the leading candidate.** Every remaining unknown needs evidence from the camera (a
  probe of the gap during and after boot; an updater acceptance of a raised end), which is an owner decision.
