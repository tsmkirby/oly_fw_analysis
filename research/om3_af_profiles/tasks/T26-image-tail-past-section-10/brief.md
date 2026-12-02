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
