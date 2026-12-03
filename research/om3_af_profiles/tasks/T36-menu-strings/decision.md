# T36 decision (Opus)

**Verdict: CLOSED, ACCEPT-WITH-CORRECTIONS on the record; corrections recorded here. The substitution route is built in
T30 for the row label and the help; the chooser title is open (T37).** Date: 2026-12-03.

**Runs.**
- `run-20261203-043448` (emulator plus static).
- The first review, `run-20261203-051449-review`, was interrupted: an empty record (`NOTE-INTERRUPTED.txt`).
- The rerun, `run-20261203-054445-review` (gpt-6.2-sol, model verified; isolation clean).

## Established (Sol: confirmed within the corrections)

- **Lookup.** `GetString` `FUN_610f56a6` returns `(&DAT_603794a0)[slot][id & 0xffff]` with no bounds compare; the
  slot is `DAT_6036f980`. The painter `FUN_610e1bc4` calls it at `0x610e1cad` when `widget+0x9c` is 0. The AF Target
  Mode label `0x0DD2`, its help `0x01A8` and the page title `0x1279` were read through it (entry-time table reads,
  corroborated by the screenshots).
- **Strings.** 0101 records 1–18 are language tables: 4848 packed UTF-16LE strings each, a u32 pointer array and 16-bit
  NUL terminators. English is setting 1, record 5. None of the owner's sentences exists in any table, in 0106 or in the
  main image, and no two English strings join to form them.
- **Resource route (candidate).**
  - English has 224 free bytes, against the 190 needed for two strings and their pointers.
  - German, Russian, Italian, Portuguese, Dutch and Thai have less room. The tables are packed.
  - The stock 0101 container sums to zero (catalog head and tail). Changing the summed total needs the fixing word.
  - Language and loader constraints apply.
- **Substitution route (candidate).**
  - A hook at `GetString` can return UTF-16LE pointers for private ids into the section-10 gap (34,816 bytes of `ff`,
    T26).
  - The native mapping and the caller constraints are unresolved.

## Sol's corrections, recorded here (the run files are not edited)

1. **Hashes.** Two reference hashes differ: the executed session is pinned to the matching work copy, which is distinct
   from the current reference files. The unpacked `0100` body the emulator used is an input alias.
2. **Lookup evidence.** It is entry-time table reads plus screenshots. The AF Button page title, the glyph header and
   the chooser help are separate items. **The chooser title comes from a separate kind-4 donor title record**, whose
   lookup path is beyond this evidence.
3. **Checksums.** Cite the accessible catalog head and tail and the verified stock 0101 zero sum. The no-payload-sum
   statement covers the inspected function only. The fixing word is needed only when the aggregate sum changes.
4. **Both routes are candidates**, with the stated `0106` raw-search limits, the language and loader constraints, and
   the unresolved native mapping.

## Built after the run (`OBSERVED-EMU`, Opus, T30 `v29/session_v6.mjs`, check `t4`)

The GetString substitution answers private ids `0x12f0` (label) and `0x12f1` (help).
- The pointer is returned in A0. With D0 only, the painter read past the table.
- The UTF-16LE strings sit in the section-10 gap.
- The row reads **"AF-ON Position Link"**. The chooser help reads the owner's two lines (`\r\n` break).
- **The chooser title still reads "EVF Auto Switch" (`0x0cac`).** Rewriting the title array in the private face record
  did not change it, which fits correction 2: the title comes from a donor title record found by its own path. → T37.
