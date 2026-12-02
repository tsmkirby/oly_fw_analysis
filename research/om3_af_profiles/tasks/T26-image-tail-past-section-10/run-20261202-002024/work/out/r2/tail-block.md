# Tail block past section 10 (correction)

Run 1's `work/out/tail-block.md` is unchanged. Addresses below use the listing order `mov imm,reg`.

The decoded main is 33,554,368 bytes. Runtime base `0x60021020`, exclusive end `0x62020fe0`. File offset of a runtime address is `runtime - 0x60021020`. The flash address of that body byte is `0x50000020 + file offset`, a delta of `0x10021000`.

## Offsets of the non-`ff` span

Section 10 ends at `0x61aa4800`. From there to `0x62020fe0` is 5,752,800 bytes: 5,749,308 are `0xff` and 3,492 are not, in 15 runs (`work/out/scan.txt`).

The runs occupy one span:

| | runtime | file | flash |
|---|---|---|---|
| start | `0x61aad000` | `0x01a8bfe0` | `0x51a8c000` |
| exclusive end | `0x61aaddc0` | `0x01a8cda0` | `0x51a8cdc0` |

The span is 3,520 bytes. The byte at the exclusive end is `0xff`; the byte before it is `0x00`. Each run's file and flash offsets are in `work/out/r2/bytes.txt`.

The reset head copies `0x1000` bytes from flash `0x51a8c000` (`work/out/r2/ghidra.txt` at `0x600211dc`). That copy ends at flash `0x51a8d000` / runtime `0x61aae000`. The non-`ff` bytes fill the first 3,520 bytes of it. The last 576 bytes of the copy are `0xff`. Run 1 watched `0x51aaddc0`, which is the runtime end minus `0x10000000`. The file mapping of the same runtime end is `0x51a8cdc0`. Both constants occur zero times as a little-endian word (`work/out/r2/bytes.txt`).

## What the inspected bytes are

`work/out/listing.txt` at `0x61aad000` decodes the first bytes as MN103 stores (`mov D1,(0x97f000d8)` and the stores after it), then a compare, then `retf`. The first eight u32 values are `0xd885fc04`, `0xfc97f000`, `0xf000dc85`, `0xe085fc97`, `0xfc97f000`, `0xf000c081`, `0xc481fc97`, `0xfc97f000`. None of them is `0xdc0`, `0x1000`, or 3,492.

The last 16 bytes of the span are `70 75 5f 63 6c 6b 20 20 2d 20 63 6c 6b 20 00 00`, the end of the string `cpu_clk  - clk ` and a NUL. The final u32 is `0x0000206b`. The sum of the preceding u32s is `0x14ddec97`. The final word is neither that sum nor its two's-complement negation. The sum of every u32 in the span is `0x14de0d02`.

Strings in the span, linked from inside the blob as `0x50002dxx` (`work/out/scan.txt`, `work/out/listing.txt` at `0x61aad0fb`):

| runtime | file | flash | text |
|---|---|---|---|
| `0x61aadd6c` | `0x01a8cd4c` | `0x51a8cd6c` | `pwr standby enter` |
| `0x61aadd7e` | `0x01a8cd5e` | `0x51a8cd7e` | `pwr standby return` |
| `0x61aadd94` | `0x01a8cd74` | `0x51a8cd94` | `[Caution]per_sysclk_change_cpu_clk  - clk ` |

Those checks cover a length field in the first eight words, and a trailing u32 that equals the sum or the negation of the sum. A checksum stored somewhere else, or a different polynomial, was not searched.

## Readers that were tied to a path

The cached base `0x61aad000` has zero little-endian hits. The copy uses the uncached alias `0xa1aad000` and then the link address `0x50002000` (`work/out/listing.txt` at `0x600211d6` through `0x60021213`; the same word loop at `0x60029bf4`, `0x60029f79`, `0x6002a305`). Ghidra's reference table has eight READ edges, all from those four word loops, to `0xa1aad000` and `0xa1aad004` (`work/out/r2/ghidra.txt`, REF-SWEEP).

`call rel32` byte patterns into `0x50002000`–`0x50003000` are the run-1 counts in `work/out/callers.md`. The listing confirms `0x60155948` and `0x6015596d` call `0x50002909`. T23 stopped at calls to `0x50002a15` because that address is outside `0x60000000`–`0x62000000`. The other pattern counts were not opened one by one.

The 32-byte record at `0x61aae600` is filled from `0x51ffffe0` by `0x60045679`–`0x60045696`. The file bytes at `0x61aae600` for 32 bytes are `0xff`. `0x51ffffe0` is the first byte past the decoded body.

## `0x607f0b33`

The analysed listing has an instruction there: `mov (0x51eb6106),D2`, bytes `fc a6 06 61 eb 51`. Ghidra places it in `FUN_607f0ab7`, body `0x607f0ab7`–`0x607f0b61`. The reference table has zero references to the entry and zero references to `0x607f0b33`. The previous instruction is `udfu14 0x5fa8cc2a,D3`, an undefined opcode, and its fall-through is this load. The instruction before the entry is `jmp 0xd3e1e288`. The archived decompilation (`ref/analysis/decompiled-main/functions/607f0ab7.c`) recovers a 71-byte body that the decompiler itself marks with a jumptable failure and with stores to addresses below `0x10000`.

The load stays an unresolved candidate. If that encoding executed, it would read `0x51eb6106`. That flash address is the body byte at runtime `0x61ed7106`, file `0x01eb60e6`, and that byte is `0xff`. It is outside the 3,520-byte span.

The updater path in `work/out/r2/routes.md` does not name `0x61aad000`, `0x51a8c000`, or `0x51a8cdc0`.
