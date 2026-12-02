# Routes (correction)

Run 1's `work/out/routes.md` is unchanged. This file revises each route after the r2 listings. It chooses none.

## Extending section 10

`STATIC` The end of section 10 is the one immediate `mov 0x61aa4800,D0` at `0x60045ecb`. `0x60045ed5` subtracts dest from that end and calls `0x600232d1` with mode `0x10200` (`work/out/listing.txt`; T23 `loader.md`).

`STATIC` In `FUN_600455c5` the 32-byte fill is earlier than the section-10 copy (`work/out/r2/ghidra.txt`):

- `0x60045679` `mov 0x61aae600,D0`, alias call `0x60070fd4`, `mov 0x51ffffe0,A1`, `mov 0x20,D0`, `mov 0x10200,D1`, `call 0x600232d1` at `0x60045696`.
- The same listing then has `mov n,D0` and `call 0x60045ed5` for n = 3, 4, 5, 6, 7, 8, 9, and 10.
- `0x600458bc` `mov 0xa,D0`. `0x600458be` `call 0x60045ed5`.

The archived body of `FUN_600455c5` places `om3_section_loader(1)` and `om3_section_loader(2)` before the fill. Those two calls sit above `0x60045640` and were not in this listing window. The flag store at `0x60045641` writes `0xa32de54a`, which that body sets after section 2.

A direct relative call or jump to the entry `0x600455c5` has zero hits in a byte scan of `0xdc`/`0xdd`/`0xcc`/`0xcd`, and Ghidra records zero references to that entry. The order above is the order of this body. Who enters the body was not found by those two searches.

The file bytes at `0x61aae600` for 32 bytes are `0xff` (`work/out/r2/bytes.txt`). `0x51ffffe0` is the first byte past the decoded body. An end raised through `0x61aae600` makes this function's later section-10 copy write those `0xff` file bytes over the 32 bytes the same function just copied from the container trailer. The word stores at `0x60055914`, `0x6005591c`, `0x60055929`, and `0x60055947` are in another function. Their order against the section-10 call was not traced.

`STATIC` `FUN_60045f44` is the per-section step (`work/out/r2/ghidra.txt`):

- It compares A0 with `0xa32de594` and, when A0 is greater, stores A0 there.
- `cmp 0xa,A0` / `bcs`. The taken path (`n < 10`) does `mov 0xa,D0` at `0x60045f86` and `call 0x60045e6c` at `0x60045f88`, then `call 0x60070f8e`, and stores that result at `(0x1c,sp)`. It loads `0x60029b28` indexed by `n * 12`, aliases that word, and stores it at `(0x20,sp)`. Nested loops `A3` and `A2` each run while `< 2`, calling `0x6005a782`, `0x6005a3aa`, and `0x6005a7de`.
- The other path calls `0x6005a7d6` and does not call the selector. The archived body of `0x6005a7d6` calls `0x6005a249`, which writes 0 through the pointers at `0x60091dcc` for two indices.
- `FUN_6005a3aa` at `0x6005a437` and `0x6005a448` (and the same pair for the byte tests 2, 4, and 8) loads `(0xc,A3)` and `(0x8,A3)` and stores each through a pointer reached from A2. A2 was set with `add 0x60091dcc,A2` at `0x6005a3c0`. The words at `0x60091dcc` are `0x99700000`, `0x99700004`, `0x99700010`, `0x99700014`, `0x99700018`, `0x9970001c` (`work/out/r2/bytes.txt`). The string `[DbgSup` is at `0x60091eb4`.

`(0x8,A3)` is the aliased section-10 end (the word stored at `sp+0x1c`; the structure pointer is `sp+0x14`). `(0xc,A3)` is section n's dest. Raising the end immediate changes the word this step stores through the `0x99700000` table for each `n < 10`, four index pairs, on the byte cases 1, 2, 4, and 8. The `n = 10` arm does not call the selector. hle-gaps §4.6.4 describes this region and says what it does is unknown. Caduceus §6 records the same open question. This listing does not add a purpose for the registers.

The upper loader computes a length and branches on the helper's status (`loader.md`: a nonzero return calls `0x60023f80`, then the mask bit is set either way). The walked copy loops move bytes without an accumulator. T23's recorded stops still bound that: the `0x100`, `0x300`, and mismatch arms of `0x600232d1`; callees of `0x60023f80`; targets outside `0x60000000`–`0x62000000`; depth 6; `calls (A1)` at `0x60035e8a`. T23's decision, correction 3, adds the omitted controller routines `FUN_60022224`, `FUN_600223b3`, and `FUN_60022e48`, the indirect jump at `0x6006933f`, and the limit that absent CRC constants do not prove there is no CRC. This round did not walk those edges.

The pools named by `FUN_60024018` and `FUN_60024470` start at `0x62321000` and above (`work/out/r2/runtime-range.md`). That places those pools past the image. It does not establish that every heap or clear starts there.

Established: the end immediate, the length formula, the fill-before-section-10 order inside `FUN_600455c5`, the `0xff` file bytes at the trailer destination, and the step's store of section 10's end through the `0x99700000` table for `n < 10`.

Likely: a CPU literal reader of the `0xff` gap was not found in the searches `runtime-range.md` lists. A reader that does not leave a literal or an analysed reference can still exist.

Unknown: who calls `FUN_600455c5`; the order of the `0x60055914` stores against section 10; what the `0x99700000` registers do; what `0x98800348` does with `0x61c00000`; checksum or transform behaviour past T23's stops; secondary CPU and DMA.

Hardware that would settle the gap: a probe during boot (Q6), and a camera load of a raised section-10 end. Caduceus §2.1 reports that raising section 6's end, after a checksum rebuild, brought probe bytes into the load. That report is about section 6. It was not repeated here.

## A small copier into free RAM

Established: the reset head already copies `0x1000` bytes from `0x51a8c000` to `0xa1aad000` and then `0x400` dwords to `0x50002000`. `0x61aae600` is the 32-byte destination. The named pools start at `0x62321000` and above.

Likely: addresses past `0x62020fe0` are outside this file. The startup listing does not use them as a copy destination. Whether they are free when a new copier would run was not measured.

Unknown: a destination inside the `0xff` tail, on the same search limits, and Q6.

## Running from flash `0x50xxxxxx`

Separate the operation from the device.

Observed instruction stream: the reset head at the flash address `0x50000082` sets SP to `0x500007fc` and jumps to `0x600210c5` (`work/out/listing.txt`). From there the listing is at DRAM addresses.

Observed stores: the word loop writes `0x50002000` (`0x60021213`–`0x60021224`). The destination accepts those stores at that moment. The instructions do not name the device. A RAM, a writable shadow, or another mapping is consistent with the stores. Which one it is was not established.

Observed call encodings: `call rel32` patterns target `0x50002909` (2,677) and `0x50002a15` (7,551). Two instructions, `0x60155948` and `0x6015596d`, are `call 0x50002909`. Those targets are inside the range the word loop writes. The encoding does not say whether the fetch comes from that written memory or from another mapping of the same addresses.

Controller paths, from the archived bodies:

- `FUN_60022224` writes `0x98d01108`, `0x98d011c0`, `0x98d01800`, and `0x98d01804`, and calls `FUN_60021b30` (`60022224.c`). Direct callers in the three archived files: `FUN_600219ed` calls it four times; `FUN_600231ed` returns its result; `FUN_600608a9` calls `FUN_60022432`, `FUN_60022224`, and `FUN_60022087` in a loop (`600219ed.c`, `600231ed.c`, `600608a9.c`).
- The settings note (`om1-settings-spec.md`, S-FLASHSAVE) identifies `0x98d01800` as the controller register programmed on the settings-save path (`0x5003d9da` / `0x5003d95c`). The lab leaves that register unmapped. That identifies the register. It does not show an instruction that unmaps `0x50xxxxxx`.
- The loader read of mode `0x10200` programs DMA at `0x98d00200` on the path T23 walked. `FUN_60022087` is the read-side function `FUN_600608a9` calls; its body also calls `FUN_60021b30` before the controller writes. Neither inspected body contains an instruction that disables later CPU reads of `0x50xxxxxx`.

Established: the reset fetch and the DRAM jump; the stores to `0x50002000`; the call encodings into that window; the program-register writes and the three direct callers; the settings note's identification of `0x98d01800`.

Unknown: whether any of those paths blocks a later CPU read, whether the window is remapped, and whether the CPU can execute from `0x51xxxxxx` after the jump to DRAM. No confirmed control transfer in the r2 triage targets the flash tail.

## What the updater checks

`STATIC` `0x60d41ea8` is inside `FUN_60d41e05` (body `0x60d41e05`–`0x60d41ef7`). The instruction is `mov 0x60ef7726,D0`. The string at `0x60ef7726` is `Execute_FirmwareUpdate`. `bne` at `0x60d41e3b` branches to `0x60d41ea8` when the word at `(0x6036bb78)+0x18` is not 2. That arm calls `FUN_604174c5` at `0x60d41ebd` and then moves `0x60ef7743` (`Execute_FirmwareUpdate_end`). The other arm calls `FUN_6041803a` at `0x60d41e8c`. Two calls reach the entry: `0x60d41dfd` and `0x60d42338`.

`FUN_604174c5` and `FUN_6041803a` call `FUN_60416fac`, which calls `FUN_6004f3bd` (`60416fac.c`). The bodies that were read set up stack records, call `FUN_60416fac` with small integer selectors, and return a status. They contain no loop that sums image words and no compare against a section end. `FUN_6004f3bd` is 456 bytes and calls `FUN_600240ea`. Its callees were not followed. That is the stop.

`STATIC` The container checksum (`firmware-container.md` line 80) is the sum of the u32 words of the head, the descrambled body, and the tail, and that sum is 0. The fixing word is at tail offset `0x1c`. Changing a word changes the total by that word's delta. The total stays 0 when some other word changes by the opposite delta. Rebuilding the fixing word is one such change. Two body edits whose deltas cancel also preserve it.

The upper loader, inside T23's bound, copies a length and does not add the bytes. A changed tail or a changed section-10 end changes the container's summed total unless a cancelling edit is applied. Whether the OM-3 updater computes that sum, checks a declared length, or validates each section was not shown past `FUN_6004f3bd`. OM-3 updater acceptance stays open. Caduceus §5 says the E147 SD updater accepts a main block their releases change, with recomputed block checksums. That is their report about E147. It was not measured here, and it is not a measurement of OM-3.

## Hardware still required

- Whether a secondary CPU or a DMA channel uses the `0xff` span (Q6).
- Which device backs `0x50002000` when the word loop stores there, and whether `0x51xxxxxx` is executable after the jump to `0x600210c5`.
- What the `0x99700000` registers do with section 10's end, and what `0x98800348` does with `0x61c00000`.
- Whether the updater path past `FUN_6004f3bd` reads the changed words.
