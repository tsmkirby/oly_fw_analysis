# Tail block past section 10

The decoded main is 33,554,368 bytes (`0x1ffffc0`). Runtime base `0x60021020`, exclusive end `0x62020fe0`. File offset of a runtime address is `runtime - 0x60021020`. The flash address of that body byte is `0x50000020 + file offset`.

Section 10 ends at `0x61aa4800`. The bytes from there to `0x62020fe0` are 5,752,800 long. 5,749,308 of them are `0xff`. The other 3,492 sit in 15 runs from `0x61aad000` to `0x61aaddc0` (`work/out/scan.txt`).

## One MN103 blob, split by `0xff` bytes

The 15 runs are one piece of MN103 code. An instruction that contains an `0xff` byte breaks a run, so the run list is not 15 objects. The last non-`0xff` byte is `0x61aaddbf`. From `0x61aaddc0` through `0x61aae000` the bytes are `0xff`.

The blob is linked to run at `0x50002000`. At file offset `0xfb` inside it, an instruction moves `0x50002d6c` into A0, and the bytes at that link address are the string `pwr standby enter`. `0x50002d6c - 0x50002000 = 0xd6c`, and `0x61aad000 + 0xd6c = 0x61aadd6c`, which is where that string sits in the file (`work/out/power-targets.txt`, `work/out/scan.txt`).

NUL-terminated strings in the window:

| runtime | text |
|---|---|
| `0x61aadd6c` | `pwr standby enter` |
| `0x61aadd7e` | `pwr standby return` |
| `0x61aadd94` | `[Caution]per_sysclk_change_cpu_clk  - clk ` |

The same three addresses appear as immediates inside the blob, in the `0x50002dxx` form. There is no header and no checksum field. The bytes are code plus these strings plus `0xff` padding out to `0x61aae000`.

## Who copies it

The cached address `0x61aad000` has zero immediates in the main image (`work/out/scan.txt` watchlist). Every reference uses the uncached alias `0xa1aad000` or the link address `0x50002000`.

Reset head, `work/out/listing.txt`:

- `0x600211d6` `mov 0xa1aad000,A0`
- `0x600211dc` `mov 0x51a8c000,A1`
- `0x600211e2` `mov 0x1000,D0`
- `0x600211e5` `mov 0x10200,D1`
- `0x600211eb` `call 0x6002332f`

That copies `0x1000` bytes from flash `0x51a8c000` to DRAM `0xa1aad000`. Flash `0x51a8c000` is the file offset of runtime `0x61aad000`. Then:

- `0x6002120d` `mov 0xa1aad000,A1`
- `0x60021213` `mov 0x50002000,A0`
- a `setlb` loop compares `0x400` and copies that many dwords (`0x1000` bytes) to `0x50002000`.

The same dword loop is in the CPU stubs at `0x60029bf4`, `0x60029f79` and `0x6002a305` (`work/out/check.txt`, `work/out/listing2.txt`). After the copy at `0x60029bf4` the stub stores `0x40` to `0x99300514`, calls `0x60029f28`, and branches to itself at `0x60029c24`. It does not call into the block.

The section loader does not copy this blob. Section 10's end immediate is `0x61aa4800`, which is `0x8800` bytes before the blob.

## Who calls it once it is at `0x50002000`

A `call rel32` byte scan (`opcode 0xdd`, target = instruction address + displacement) finds two entry points with large counts (`work/out/callers.md`):

| target | pattern count |
|---|---|
| `0x50002a15` | 7551 |
| `0x50002909` | 2677 |
| `0x50002900` | 21 |

A random `0xdd` landing in a 4 KiB window is about a tenth of a hit across this file, so these counts are above that floor. The analysed listing confirms two of them: `0x60155948` and `0x6015596d` are `call 0x50002909` (`work/out/listing2.txt`). At `0x60155965`, when A0 is not zero, the code sets A1 to `0x61aae600`, D0 to `0x20`, and calls `0x50002909`. `0x50002909 - 0x50002000 = 0x909`, so the body is at file runtime `0x61aad909`.

T23's loader walk stopped at calls to `0x50002a15` because that address is outside `0x60000000`–`0x62000000`. The other pattern counts were not opened one by one. Four singleton targets (`0x50002098`, `0x500022d6`, `0x500020ed`, `0x50002d42`) and two hits at `0x50002363` are in the same scan and were not opened.

No absolute immediate outside the blob names an address in `0x50002000`–`0x50003000` except the four copy destinations `mov 0x50002000,A0` and three stack sets `mov 0x500027fc,A0`.

## The 32 bytes just past the blob

`0x60045679` moves `0x61aae600` into D0, calls the alias helper `0x60070fd4`, then:

- A1 = `0x51ffffe0`
- D0 = `0x20`
- D1 = `0x10200`
- call `0x600232d1`

`0x51ffffe0` is the first byte past the decoded body (`0x50000020 + 0x1ffffc0`). The copy places 32 bytes there into DRAM `0x61aae600`. In the same function, after that copy, D0 is set to 3 and 4 and `0x60045ed5` (the section loader) is called. Those two calls load sections 3 and 4. This listing does not show the call that loads section 10.

Instructions at `0x600552f1`, `0x6005581b`, `0x60055844` and `0x600558e9` use `0xa1aae620` as a base, and `0x60055914`, `0x6005591c`, `0x60055929` store to `0xa1aae620`, `0xa1aae624` and `0xa1aae628` (`work/out/check.txt`, `work/out/listing3.txt`). Those three words begin at the end of the 32-byte copy.

## One literal inside the `0xff` span

`0x604a1c1c` and `0x604a1c4b` each move `0x61c00000` into D0 and store it to `0x98800348` and `0x98800398` (`work/out/listing2.txt`). Nearby stores in that function are `0x2f000`, `0x600000` and `0x7e`. The listing shows the constant being written to those two registers. It does not show a CPU load or store through `0x61c00000`.
