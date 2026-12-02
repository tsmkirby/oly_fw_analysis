# What each route depends on

This file records what is established, what is likely, and what is unknown. It does not choose a route.

## Extending section 10

The loader at `0x60045ed5` takes the section index in D0, calls the end selector at `0x60045e6c`, reads the row's first word and the word at offset 4 from `0x60029b28`, subtracts, and calls `0x600232d1` with mode `0x10200`. The listed function returns at `0x60045f41` without reading the row's third word. The end of section 10 is the single immediate `0x61aa4800` at `0x60045ecb`.

Raising that immediate is a change to those four bytes, plus a rebuild of the container checksum described below. The heap bounds start at `0x62321000` and `0x62424700`, past `0x62020fe0`, so the heap does not begin at the section end.

What the raised end would cover:

- `0x61aa4800`–`0x61aad000` is `0x8800` bytes of `0xff` (34,816). No instruction immediate names an address strictly inside it. The search is the one in `runtime-range.md`.
- `0x61aad000`–`0x61aae000` is the 4 KiB block the reset head already copies from the same file bytes (`0x51a8c000`). A later section copy of that span would write the same bytes again. The copy at `0x50002000` is a different address and would be left as it is.
- `0x61aae600` for `0x20` bytes is filled from `0x51ffffe0`, which is outside the decoded body, so the file bytes at `0x61aae600` are `0xff`. A section copy that included this address would write `0xff` over whatever the 32-byte copy had placed there, if the section copy runs later. The function that does the 32-byte copy then loads sections 3 and 4. The call that loads section 10 was not located, so the order against section 10 is unknown.
- `0x61c00000` is stored to `0x98800348` and `0x98800398`. Whether that register holds an address is unknown.

Established: the end is one immediate; the loader length is end minus dest; the heap does not start there; the 4 KiB block and the 32-byte record occupy the addresses above.

Likely: the `0xff` gap `0x61aa4800`–`0x61aad000` has no CPU reader. The evidence is the absence of an instruction immediate, which does not cover a bound computed in a register or a DMA descriptor.

Unknown: the order of the section-10 load against the 32-byte fill; what `0x98800348` means; whether a secondary CPU or a DMA channel uses the gap.

Hardware that would settle it: a probe of the gap during and after boot (the open Q6 question), and a camera load of a raised section-10 end. Caduceus reports that raising section 6's end immediate, after a checksum rebuild, loaded that gap on camera. That report is about section 6. It is not a measurement of section 10 and it was not repeated here.

## A small copier into free RAM

The reset head is already that copier for the 4 KiB block: flash `0x51a8c000` to `0xa1aad000` (`0x1000` bytes, mode `0x10200`), then `0x400` dwords onward to `0x50002000`. A new copier would need its own instructions inside an existing section and a destination the scans above do not already use.

Established: destinations that are already used are `0xa1aad000` (4 KiB), `0x50002000` (the same bytes, writable at the moment of the word copy), and `0x61aae600` / `0xa1aae620` (the 32-byte record and the three words after it). The classified pools and the heap sit past the image end.

Likely: DRAM past the image end, beginning around the classifier's first bound `0x62321000`, is outside this image. Nothing in the tail scan names it as a copy destination. Whether it is free at the moment a copier would run was not measured.

Unknown: a destination inside the `0xff` tail, for the same reason as the gap above. Q6.

## Running from flash `0x50xxxxxx`

The reset head at flash `0x50000082` (the same bytes as Ghidra `0x60021082`) sets SP to `0x500007fc` and jumps to `0x600210c5`. Execution from that point is in DRAM.

After the jump the image still calls `0x50002909` and `0x50002a15`. Those addresses are the RAM copy filled by the word loop, which accepts ordinary stores, so they are RAM at that moment. They are the place the clock-change code runs. The caution string in the blob names `per_sysclk_change_cpu_clk`. The code is copied off its flash offset before those calls.

The low flash window stays readable: immediates still name `0x50000000` and the following container-head words (`work/out/power-targets.txt`, 27 such immediates below `0x50002000`). No instruction in the listed reset head or the section loader clears a mapping for `0x50000000`.

The flash chip is busy while a program or a read DMA is in progress.

- `0x60022224` writes `0x98d01108`, `0x98d011c0`, `0x98d01800` and `0x98d01804` (`work/out/listing2.txt`). The archived settings note identifies `0x98d01800` as the program path used when settings are saved. Callers of `0x60022224` were not enumerated.
- The read path used by the head and the section loader is `0x6002332f` / `0x600232d1` with mode `0x10200`. T23's walk of that path programs DMA at `0x98d00200`. This task did not re-list the interior of `0x600232d1`.

Established: boot executes a few instructions from `0x50000082` and then runs from DRAM. The 4 KiB block is copied to `0x50002000` and called there. The NAND program path and the read-DMA path take the controller while they run. The window `0x50000000` is still named by later loads.

Likely: a payload left only at its flash offset `0x51a8xxxx` would not be the thing those calls execute. The calls go to the RAM copy.

Unknown: whether the CPU can execute from `0x51xxxxxx` after the jump to DRAM. No jump or call target in the confirmed listings lands in the flash tail. A full search for relative branches into `0x51xxxxxx` was not done. Also unknown is whether a settings write or a firmware update leaves the chip unreadable for a stretch, beyond the fact that the program path and the DMA path occupy it while they run.

## What the updater checks

Two different programs are involved, and they were not both taken apart.

The container, from `ref/tooling/om-emu/docs/firmware-container.md`: a package is a head, a scrambled body, and a 32-byte tail. The checksum is the sum of the 32-bit words of the head, the descrambled body, and the tail, and that sum is 0. The word that makes it so sits at offset `0x1c` in the tail. Changing any body byte, including a byte of the `0xff` tail or the four bytes of the section-10 end immediate, changes that sum. The package then fails the sum unless the tail word is recomputed. Caduceus reports that the instruction `mov 0x60f49800,d0` at `0x60045e9a` is section 6's end, that v0.29 changes two bytes at `0x60045e9d` so the end is `0x60fa3000`, and that camera probes which raised that end by 4 KiB, then 64 KiB, then 256 KiB more brought probe code placed in the gap into the load intact (`ref/tooling/om-emu/analysis/caduceus-om3/README.md`). That is their report, about section 6. It is not a measurement made here, and it is not a measurement of section 10.

The boot loader's own function, as listed here, computes a length and calls the copy. It does not add up the bytes. T23 walked the copy helper and found no checksum polynomial on that path. This task did not re-walk the helper. Absence of a check outside that walked path is not established.

The on-camera update strings are present and the function that prints them was not disassembled (`work/out/updater-strings.txt`, `work/out/refs.txt`):

- `Execute_FirmwareUpdate` at `0x60ef7726`, loaded from `0x60d41ea8` and the instructions after it through `0x60d43a00`.
- `DCOLYMP` at `0x606253b5`, `0x612ea303`, `0x612ea41a`.
- `checksum` at `0x6022fd91`, `0x612ea79e`, `0x612eadfc`.
- `FIRMUP` at least eight times, first at `0x60226353`.
- `olycompress` occurs zero times in the main image and zero times in the resource image.

Unknown: whether that update function checks the file size, the container sum, a per-section value, or some combination. The string loads say the function talks about firmware update and a checksum. They do not say which comparison it performs.

A changed tail or a changed section-10 end therefore fails the container sum unless the tail checksum word is rebuilt. Whether the camera's update function imposes anything further is unknown. The boot loader, on the path listed here and the path T23 walked, copies a length and does not check the section bytes.

## Hardware still required

- Whether anything other than the CPU reads the `0xff` gaps (Q6: secondary CPU or DMA).
- Whether `0x50002000` is CPU-local RAM or a window onto the same flash the reset head started from. The word copy stores into it, which shows it is writable then. It does not name the device.
- What `0x98800348` and `0x98800398` do with `0x61c00000`.
- What the update function at `0x60d41ea8` compares, if a route needs to know more than the container sum.
