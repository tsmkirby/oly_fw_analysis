# T26 result

1. **Task identifier and brief version used:** T26, brief version 2026-12-01. Section 0 of `brief.md` is the binding scope: static only, labels `STATIC` and `INFERRED` only, nothing built, no route chosen, no emulator started.

2. **Research baseline used:** `brief.md`; `TASK.md`; `templates/result.md`; `ref/tasks/T22-native-layout-pass/decision.md`; `ref/tasks/T23-native-space-and-binding/decision.md` and that run's `work/out/loader.md`; `ref/tooling/om-emu/docs/firmware-container.md` (checksum paragraph); `ref/tooling/om-emu/analysis/caduceus-om3/README.md` §2.1 (section table, reset-head copies, camera gap probes). Inputs re-hashed into `work/evidence-manifest.json`: `inputs/00_0100_50000020.decoded.bin` and `inputs/02_0106_458c0020.decoded.bin`. No OM-Emu patch was applied. The emulator was not started.

3. **Work performed:**
   - `python -I work\scripts\t26_scan.py` — section table, tail `0xff` runs, watchlist immediates. Wrote `work/out/scan.txt` and `work/out/tail-dump.txt`.
   - `python -I work\scripts\t26_filter.py` — kept instruction-shaped imm32 and abs32 operands only. Wrote `work/out/refs.txt`.
   - `tools\bin\run-ghidra.cmd -postScript T26List.java work\out\listing.txt 60021080 160 600211a0 90 60023f80 180 600244a0 50 60045640 60 60045e40 100 61aad000 420 60029b80 50 60029f00 50 6002a280 50 6040cf60 50 -log work\out\ghidra-list.log`
   - `python -I work\scripts\t26_power.py` — immediates in `0x50000000`–`0x50003000` and retargeted calls. Wrote `work/out/power-targets.txt`.
   - `tools\bin\run-ghidra.cmd -postScript T26Check.java work\out\check.txt 600211d6 600211dc 6002120d 60029bf4 60029f79 6002a305 60045679 60045ecb 600552f1 6005581b 60055844 600558e9 60055914 6005591c 60055929 60074a44 60074b94 60155965 6015f8db 60199c85 601c9858 60364dd5 60364de5 604a1c1c 604a1c4b 6070dd42 6070dd62 607f0b33 608057fc 608a2f09 608a2f2a 609ad417 611def0c 6176d5de 61816992 618acee4 618b3ee7 -postScript T26List.java work\out\listing2.txt 60055000 180 60074a20 50 60155940 40 604a1be0 40 600237c0 70 60022200 90 60029bd5 55 60045670 45 -log work\out\ghidra-check.log`
   - A `python -I -c` scan counted `call rel32` (opcode `0xdd`) targets in `0x50002000`–`0x50003000`. Counts are in `work/out/callers.md`.
   - `tools\bin\run-ghidra.cmd -postScript T26List.java work\out\listing3.txt 6070dd20 18 608a2ee0 18 607f0b10 16 618acec0 20 618b3ec0 16 600552c0 50 600557e0 40 -log work\out\ghidra-list3.log`
   - `python -I -c` string search wrote `work/out/updater-strings.txt`.
   - Reports written from those outputs: `work/out/tail-block.md`, `work/out/runtime-range.md`, `work/out/routes.md`.
   - `python -I work\scripts\t26_manifest.py` hashed the brief, the inputs, the compared sources and every file under `work/` except the manifest.

4. **Files examined:**
   - `inputs/00_0100_50000020.decoded.bin`. Runtime base `0x60021020`. Disassembly and byte checks at `0x60021082`–`0x600212xx` (reset head), `0x60022224` (NAND program stores), `0x600237f1` (DRAM-window test), `0x60024018` and `0x600244c0` (pool classifier), `0x60029b28` (section table), `0x60029bf4`, `0x60029f79`, `0x6002a305` (CPU copies), `0x60045679` (32-byte copy), `0x60045e6c`–`0x60045f41` (end selector and loader), `0x600552f1`–`0x60055929` (words at `0xa1aae620`), `0x60155948`–`0x6015596d` (call into the block), `0x6040cf7c` and `0x6040cf94`, `0x604a1c1c`, `0x6070dd42`, `0x608a2f09`, `0x618acee4`, `0x618b3ee7`, and the blob at `0x61aad000`.
   - `inputs/02_0106_458c0020.decoded.bin`, scanned for the same anchors. Not disassembled.
   - The documents in section 2. `ref/` was not modified.

5. **Files created:** all under `work/`, and every one except this manifest's own file is hashed in `work/evidence-manifest.json`.
   - `work/result.md`
   - `work/out/tail-block.md`, `work/out/runtime-range.md`, `work/out/routes.md`, `work/out/callers.md`
   - `work/out/scan.txt`, `work/out/tail-dump.txt`, `work/out/refs.txt`, `work/out/power-targets.txt`, `work/out/updater-strings.txt`
   - `work/out/listing.txt`, `work/out/listing2.txt`, `work/out/listing3.txt`, `work/out/check.txt`
   - `work/out/ghidra-list.log`, `work/out/ghidra-check.log`, `work/out/ghidra-list3.log`
   - `work/scripts/t26_scan.py`, `work/scripts/t26_filter.py`, `work/scripts/t26_power.py`, `work/scripts/t26_manifest.py`, `work/scripts/T26List.java`, `work/scripts/T26Check.java`
   - `work/evidence-manifest.json`

6. **Findings:** Section 0 limits the tags to `STATIC` and `INFERRED`.
   1. `STATIC` The decoded main is 33,554,368 bytes. Runtime runs from `0x60021020` to exclusive `0x62020fe0`.
   2. `STATIC` Ten section rows sit at `0x60029b28`. Section 10 is dest `0x619fd000`, flash `0x519dc000`, flag 0, end `0x61aa4800`, length 686,080, and the dest equals the file's own runtime address.
   3. `STATIC` The tail `0x61aa4800`–`0x62020fe0` is 5,752,800 bytes: 5,749,308 are `0xff` and 3,492 are not, in 15 runs from `0x61aad000` to `0x61aaddc0`.
   4. `STATIC` Those runs are one MN103 blob linked at `0x50002000`. The string `pwr standby enter` is at `0x61aadd6c` and the blob addresses it as `0x50002d6c`. Two further strings are `pwr standby return` and `[Caution]per_sysclk_change_cpu_clk  - clk `.
   5. `STATIC` The reset head copies `0x1000` bytes from flash `0x51a8c000` to `0xa1aad000` through `0x6002332f` with mode `0x10200`, then copies `0x400` dwords to `0x50002000`. The same dword loop is at `0x60029bf4`, `0x60029f79` and `0x6002a305`. The cached address `0x61aad000` has zero immediates.
   6. `STATIC` `call rel32` patterns target `0x50002a15` (7551) and `0x50002909` (2677). The listing confirms `0x60155948` and `0x6015596d` call `0x50002909`. One of those paths passes A1=`0x61aae600` and D0=`0x20`.
   7. `STATIC` `0x60045679` copies `0x20` bytes from `0x51ffffe0` to `0x61aae600` through `0x600232d1`. Later stores write `0xa1aae620`, `0xa1aae624` and `0xa1aae628`.
   8. `STATIC` `0x604a1c1c` and `0x604a1c4b` store `0x61c00000` to `0x98800348` and `0x98800398`.
   9. `STATIC` The only immediate of `0x61aa4800` is the end selector at `0x60045ecb`. Immediates of `0x62020fe0`, `0x62021000` and `0x62021020` occur zero times.
   10. `STATIC` The classifier at `0x60024018` returns class 0 for `0x62321000`–`0x62419500`, class 1 for `0x6273a900`–`0x62852000`, and class 2 for `0x62424700`–`0x6268d380`. `0x600237f1` tests D1 against `0xa0000000`–`0xbfffffff`.
   11. `INFERRED` The values `0x62010041`, `0x62010043`, `0x620200af` and `0x620200b1` are scalar arguments, and `0x51eb851f` is the low half of an IEEE-double pair. They are not reads of the tail.
   12. `INFERRED` No instruction immediate names an address strictly inside `0x61aa4800`–`0x61aad000`. A bound that arrives in a register, or a DMA descriptor that is not an immediate, is outside this search.
   13. `STATIC` After the reset head sets SP to `0x500007fc` it jumps to `0x600210c5`. `0x60022224` writes `0x98d01108`, `0x98d011c0`, `0x98d01800` and `0x98d01804` on the program path.
   14. `STATIC` The container checksum is a u32 sum of head, descrambled body and tail equal to 0, with the fixing word at tail offset `0x1c`. The listed loader computes end minus dest and does not add the bytes. `olycompress` occurs zero times.
   15. `INFERRED` Extending section 10 is a change to the immediate at `0x60045ecb` plus a rebuilt container checksum. The heap does not start at that end. A small copier already exists for the 4 KiB block. Calls after the DRAM jump go to the RAM copy at `0x50002000`, and the NAND program path and the read DMA occupy the controller while they run. Which route to use is not decided. Per-route established, likely and unknown items are in `work/out/routes.md`.

7. **Evidence for each claim:**
   1. `work/out/scan.txt` line 1 and line 3.
   2. `work/out/scan.txt` lines 17, 32 and 44. Loader reads of the row: `work/out/listing.txt` at `0x60045eed`–`0x60045f04`.
   3. `work/out/scan.txt` lines 46–63. `5749308 + 3492 = 5752800`.
   4. `work/out/listing.txt` at `0x61aad0fb` (`mov 0x50002d6c,A0`). `work/out/scan.txt` lines 71–73. `0x50002d6c - 0x50002000 = 0xd6c = 0x61aadd6c - 0x61aad000`.
   5. `work/out/listing.txt` at `0x600211d6`–`0x60021213`. `work/out/listing2.txt` at `0x60029bf4`. `work/out/scan.txt` line 80 (count 0) and line 99 (five immediates of `0xa1aad000`).
   6. `work/out/callers.md`. `work/out/listing2.txt` at `0x60155948` and `0x60155965`.
   7. `work/out/listing2.txt` at `0x60045679`–`0x60045696`. `work/out/check.txt` for `0x600552f1`, `0x6005581b`, `0x60055844`, `0x600558e9`, `0x60055914`, `0x6005591c`, `0x60055929`. `work/out/listing3.txt` at `0x600552f1` and `0x6005581b`.
   8. `work/out/listing2.txt` at `0x604a1c1c` and `0x604a1c4b`.
   9. `work/out/scan.txt` lines 79 and 85–87.
   10. `work/out/listing.txt` at `0x60024018`–`0x60024051` and `0x600244e4`. `work/out/listing2.txt` at `0x60023800`–`0x60023810`.
   11. `work/out/listing3.txt` at `0x6070dd42`, `0x608a2f09`, `0x618acee4` and `0x618b3ee7`. The neighbouring immediates are `0x3d5003b`, `0x3fe51eb8`, `0x3fe4cccc` and `0x3fa99999`.
   12. The instruction-shaped scan in `work/out/refs.txt` and the watchlist in `work/out/scan.txt`. Dropped sites are marked in `work/out/check.txt`. The limit is stated because the scan only sees immediates.
   13. `work/out/listing.txt` at `0x6002109a`–`0x600210a8`. `work/out/listing2.txt` at `0x6002227c`, `0x600222d7`, `0x600222e4` and `0x600222f0`.
   14. `ref/tooling/om-emu/docs/firmware-container.md` lines 69 and 80. Loader: `work/out/listing.txt` at `0x60045efb`–`0x60045f41`, which reads offsets 0 and 4 of the row and returns without reading offset 8. T23's walked helper has no accumulator (`ref/tasks/T23-native-space-and-binding/run-20261201-025509/work/out/loader.md`). `work/out/updater-strings.txt`.
   15. `work/out/routes.md`, from the claims above. Caduceus camera probes: `ref/tooling/om-emu/analysis/caduceus-om3/README.md` lines 145–162, their report, section 6.

8. **Tests and outcomes:**
   - PASS. Tail byte classes add up: 5,749,308 `0xff` plus 3,492 other bytes is 5,752,800.
   - PASS. Section 10 is in place: `0x619fd000 = 0x60021020 + (0x519dc000 - 0x50000020)`.
   - PASS. Link base: `0x50002d6c` lands on `pwr standby enter` at `0x61aadd6c` when the blob base is `0x50002000`.
   - BOUNDARY. The resource image has zero hits for the tail anchors that were watched. It was not treated as code.
   - BOUNDARY. The function that loads `Execute_FirmwareUpdate` was not disassembled, so what it compares is unknown.
   - BOUNDARY. No emulator run. The brief forbids one.
   - BOUNDARY. Relative branches into flash `0x51xxxxxx` were not searched, and callers of `0x60022224` were not enumerated.

9. **New versus previously established:**
   - Claims 2, 5 (the head copy) and the loader half of claim 14 confirm T23's loader note and Caduceus §2.1.
   - Claim 3's start, `0x61aa4800`, confirms T22's end of the in-section tail. The identification of the 3,492 bytes as one blob linked at `0x50002000` is new.
   - Claims 6, 7 and 8 are new: the call counts, the 32-byte fill at `0x61aae600`, and the stores of `0x61c00000`.
   - Claim 10 confirms that the classified pools sit past the image. Their relation to this tail is new.
   - Claim 14's checksum formula confirms `firmware-container.md`. The camera gap result remains their report about section 6.
   - Claim 15 takes no decision, which is the brief's rule.

10. **Remaining uncertainties.** Whether a secondary CPU or a DMA channel uses the `0xff` gap (Q6). Whether the section-10 load runs before or after the 32-byte fill. What `0x98800348` does with `0x61c00000`. Whether `0x50002000` is CPU-local RAM or a window over the flash the reset head started from: the word copy stores there, and the device is not named. Whether the CPU can execute from `0x51xxxxxx` after the jump to DRAM. What the update function at `0x60d41ea8` compares beyond the container sum. The singleton `call rel32` targets in `work/out/callers.md` were not opened.

11. **Recommended next actions.** A hardware probe of the `0xff` gap during boot, if a route needs to know about DMA or a second CPU. A disassembly of `0x60d41ea8` through the checksum compares, if a route needs to know more than the container sum. Leave the route choice until those are in hand.

12. **Deviations from the brief:** none.
