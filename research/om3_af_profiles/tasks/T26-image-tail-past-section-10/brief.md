# T26: can the native code live in the image tail past section 10? (static)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-12-01 · Workspace: `ref\` (research tree), `inputs\`, `projects\` (Ghidra)

## 0. Context and rules

**Why this task exists.** T22 and T23 found the scattered `ff` tails too small or unusable for the AF-ON native code
(about 0.8–1.7 KB, more with quick move and the position link). The owner asked whether the code can be added at the
end of the firmware. Opus measured the decoded main image (`00_0100_50000020.decoded.bin`, 33,554,368 bytes, runtime
end `0x62020fe0`):
- section 10 is `0x619fd000`–`0x61aa4800`; from `0x61aa4800` to the end are 5,752,800 bytes, 5,749,308 of them `ff`;
- the only non-`ff` data there is 15 runs at about `0x61aad000`–`0x61aaddc0` (about 3.5 KB).

Bytes in the image are not code the camera runs. The loader copies only the ten sections its table names (table
`0x60029b28`, end immediates `0x60045e6c`). This task finds out whether the tail can be made to run, and at what cost.
It builds and chooses nothing.

Read first: `ref\tasks\T22-native-layout-pass\decision.md`, `ref\tasks\T23-native-space-and-binding\decision.md`, and
the section-table work they cite.

**Rules.** Static only; no emulator start. Ghidra read-only (`-readOnly -noanalysis`, via the launcher). Scripts under
`work\scripts\`. Do not modify anything under `ref\`. Labels `STATIC` (file and line, or address) and `INFERRED` only.
Hash every compared source and the brief in `work\evidence-manifest.json`.

## 1. Questions

1. **The 3.5 KB block.** Identify the non-`ff` runs at `0x61aad000`–`0x61aaddc0`: what they contain (strings, tables,
   a header, a checksum), and whether any code or the updater reads them (references to the runtime addresses, or to
   their file offsets).
2. **Runtime use of the memory past section 10.** At the runtime addresses `0x61aa4800`–`0x62020fe0` (and the RAM that
   section 10 maps onto, if that differs): is anything there at runtime (bss, heap, a pool, DMA buffers, stacks)? List
   every immediate or computed reference into the range, with its site, and the bss clear and heap set-up ranges the
   start-up code uses.
3. **Extending section 10.** What would it take for the loader to copy more bytes: the end immediate for section 10,
   any length or checksum the loader or the section-7 loader checks, and whether anything else depends on that end
   (for example, a heap starting at it).
4. **Running from flash.** The reset head runs from `0x50000082`. After start-up, is flash at `0x50xxxxxx`
   executable and readable by the CPU? Is it ever unmapped, remapped or busy (for example during a settings write or
   firmware update)? List the flash-library entry points that stop reads, and who calls them.
5. **The updater.** From what is already archived (T23 and earlier), what the updater checks on the main image
   (size, a whole-image checksum, per-section checks), and whether a changed tail or a changed section-10 end would
   pass them. Mark unknowns.
6. **Conclusion** (`INFERRED`). For each route (extend section 10, a small copier into free RAM, run from flash): what
   is established, what is likely, what is unknown, and what would need hardware evidence. Take no decision.

## 2. Records

`work\result.md` (structure of `templates\result.md`), `work\out\tail-block.md`, `work\out\runtime-range.md`,
`work\out\routes.md`, `work\evidence-manifest.json`.

## 3. Out of scope

Building a package, changing the image, any acceptance decision, hardware.

## 4. Correction round (Opus, after Sol's review `run-20261202-000529-review`: REJECT)

Read Sol's review `ref/tasks/T26-image-tail-past-section-10/run-20261202-000529-review/review.md` first. Keep run 1's
records; write new records under `work/out/r2/` and do not overwrite earlier files. The §0 rules still hold (static
only, Ghidra read-only via the launcher, labels `STATIC` and `INFERRED`, hash every compared source).

Make Sol's required corrections (review §8, with §5's contradictions):
1. **Tail block and readers (Q1–Q2).** Correct the flash-end anchor to `0x51a8cdc0` and give the block's decoded-file
   offsets. Bound the header, checksum and reader claims to the inspected bytes and paths. Resolve `0x607f0b33` (the
   direct flash load also in archived `607f0ab7.c`): reachable code or a false function, and what it reads. Triage the
   1,466 relative-transfer patterns in `scan.txt` and cover other operand forms, pointer tables and computed ranges, or
   state precisely what is not covered. Trace the startup BSS clear and allocator set-up far enough to give supported
   bounds or a precise stop point (`0x60024018` passes classes to the dispatcher `0x60024470`; it is not the heap
   bound). Keep secondary-CPU and DMA coverage open.
2. **Section 10 and the loader (Q3).** Record the verified order: `0x600455c5` fills the 32-byte record before the
   section-10 copy (`mov 10,D0` and call at `0x600458bc`/`0x600458be`). Record the `0x60045f44` per-section step that
   selects section 10's end at `0x60045f88` and uses it in region set-up for earlier sections (Caduceus §6,
   `hle-gaps.md` §4.6.4): what region it sets and what a raised end would change. Update the overwrite analysis for
   extensions that include the trailer destination `0x61aae600`. Bound checksum, status and transform findings to the
   upper loader and T23's traced edges, including its recorded stops.
3. **Flash execution (Q4).** Separate observed loads, stores and instruction fetches from the device and mapping they
   imply. Use the archived flash callers and controller paths, including the direct callers in `600219ed.c`,
   `600231ed.c` and `600608a9.c`. Say which paths demonstrably gate reads; leave read blocking, remapping and execution
   unknown where they are.
4. **Updater (Q5).** Identify `0x60d41ea8` as a site inside `FUN_60d41e05`. Use the archived start, check and execution
   paths to bound what is known about size, block checksum, per-section validation and reads of the changed bytes.
   State checksum invalidation as a change to the summed word total (cancelling edits preserve it); keep OM-3 updater
   acceptance open where the evidence stops.
5. **Records and conclusion.** Hash the actual launcher and every compared source (the settings note, each archived
   decompilation used). Preserve the exact inline scan commands. Revise each route's established, likely, unknown and
   hardware-evidence statements, and record the deviations in result §12. Optionally fix the operand order in
   `runtime-range.md`, label the adjacent section-table samples, and use fixed-width hex in `refs.txt`.

Update `work/result.md` and the manifest for the corrected claims, citing the r2 records.
