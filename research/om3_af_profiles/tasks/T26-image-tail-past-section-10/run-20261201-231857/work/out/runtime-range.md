# Runtime range `0x61aa4800`–`0x62020fe0`

Section 10 is an in-place copy. Its row at `0x60029b28` is dest `0x619fd000`, flash source `0x519dc000`, flag 0. The end selector returns `0x61aa4800` (`mov` at `0x60045ecb`, bytes `fccc0048aa61`). Length is `0x61aa4800 - 0x619fd000` = 686,080. Dest equals `0x60021020 + (0x519dc000 - 0x50000020)`, so the loaded RAM is the same range the file already occupies at runtime. The uncached alias of a cached DRAM address is that address with bit `0x40000000` set (`0x6xxxxxxx` and `0xaxxxxxxx` name the same DRAM). Section 10 does not land in a second region.

The past-end tail is the DRAM that follows that end, up to the exclusive image end `0x62020fe0`.

## Instruction-shaped references into the tail

The scan kept an immediate only when the opcode shape was an MN103 imm32 ALU op (`0xfc` and `(op1>>2)` in `0x30`–`0x3b`), an abs32 load (`(op1>>2)` in `0x28`–`0x2b`), or an abs32 store (`op1 & 0xf0 == 0x80`). An unfiltered word scan of the same window produced 49,170 main hits, which is what a 5.7 MB window does to random 32-bit values, so those hits are not references. Ghidra's existing listing then marked each of the 37 main hits as an instruction start, an interior byte, or not an instruction (`work/out/check.txt`).

Confirmed instruction starts whose value is used as an address:

| site | instruction | value | role |
|---|---|---|---|
| `0x60045ecb` | `mov D0, 0x61aa4800` | section 10 exclusive end | the only immediate of this constant |
| `0x600211d6` | `mov A0, 0xa1aad000` | copy destination | reset head |
| `0x6002120d` | `mov A1, 0xa1aad000` | word-copy source | reset head |
| `0x60029bf4` | `mov A1, 0xa1aad000` | word-copy source | CPU stub, then `bra 0x60029c24` |
| `0x60029f79` | `mov A1, 0xa1aad000` | word-copy source | CPU stub |
| `0x6002a305` | `mov A1, 0xa1aad000` | word-copy source | CPU stub |
| `0x600211dc` | `mov A1, 0x51a8c000` | flash source of the 4 KiB block | reset head |
| `0x60045679` | `mov D0, 0x61aae600` | 32-byte destination | passed through `0x60070fd4` |
| `0x60045688` | `mov A1, 0x51ffffe0` | flash source of those 32 bytes | past the decoded body |
| `0x60155965` | `mov A1, 0x61aae600` | argument | then `mov 0x20,D0` and `call 0x50002909` |
| `0x600552f1` | `mov A0, 0xa1aae620` | base | argument to `0x608d4da9` |
| `0x6005581b` | `mov D0, 0xa1aae620` | base | added to D1 and stored through A2 |
| `0x60055844` | `mov D1, 0xa1aae620` | base | same family |
| `0x600558e9` | `mov D0, 0xa1aae620` | base | same family |
| `0x60055914` | abs store | `0xa1aae620` | writes the word |
| `0x6005591c` | abs store | `0xa1aae624` | writes the word |
| `0x60055929` | abs store | `0xa1aae628` | writes the word |
| `0x604a1c1c` | `mov D0, 0x61c00000` | stored to `0x98800348` | see below |
| `0x604a1c4b` | `mov D0, 0x61c00000` | stored to `0x98800398` | see below |

`0x61c00000` is written to two MMIO words beside stores of `0x2f000`, `0x600000` and `0x7e` (`work/out/listing2.txt`). The listing does not dereference `0x61c00000`.

Watchlist counts of zero in the main image, every file offset: `0x61aad000`, `0x61aaddc0`, `0x61aae000`, `0x61aa4800`'s uncached alias `0xa1aa4800`, `0x62020fe0`, `0x62021000`, `0x62021020`. The single immediate of `0x61aa4800` is the end selector. `0x62000000` occurs 732 times as an unaligned byte pattern and not as an imm32 in the shown sample.

`0x61aa42f0` (the start of the in-section tail that T22 measured, still below `0x61aa4800`) has one imm32 at `0x61a567f5`. That value is inside section 10. The site was not disassembled.

## Immediates that fall in the numeric window and are constants

`0x6070dd42` moves `0x62010041` into D1 and `0x6070dd62` moves `0x62010043`. `0x608a2f09` moves `0x620200af` and `0x608a2f2a` moves `0x620200b1`. In each case A0 and A1 are then set to 0 and the code calls `0x6070db6d`. The same call earlier in `0x6070dd26` is made with D1 = `0x3d5003b`. These are scalar arguments (`work/out/listing3.txt`).

`0x618acee4` and `0x618b3ee7` move `0x51eb851f` into D0 and the next instruction moves `0x3fe51eb8` or `0x3fed1eb8` into D1, then both are passed to `0x618bbe5a`. The surrounding pairs are `0x3fe4cccc` / `0xcccccccd` and `0x3fa99999` / `0x9999999a`, which are the two halves of IEEE doubles. `0x51eb851f` is the low half of the same kind of pair.

`0x607f0b33` is marked as an instruction start (`mov (0x51eb6106),D2`) and the bytes around `0x607f0b10` do not disassemble. It is not counted as a reader.

Interior or non-instruction hits, dropped: `0x60074a44`, `0x60074b94`, `0x6015f8db`, `0x60199c85`, `0x601c9858`, `0x60364dd5`, `0x60364de5`, `0x608057fc`, `0x609ad417`, `0x611def0c`, `0x6176d5de`, `0x61816992`.

The resource image (`02_0106`, load `0x458c0020`, 143,523,776 bytes) has zero instruction-shaped or aligned hits for `0x61aa4800`, `0x61aad000`, `0xa1aad000`, `0x51a8c000` and the heap bounds below. It was not treated as this CPU's code.

## Heap, pools, and what startup names

The classifier at `0x60024018` tests an address and returns a class. A second pair of compares at `0x6040cf7c` and `0x6040cf94` tests the first range and the third range. The bounds are all past the image end (`work/out/listing.txt`):

| class | low | high |
|---|---|---|
| 0 | `0x62321000` | `0x62419500` |
| 1 | `0x6273a900` | `0x62852000` |
| 2 | `0x62424700` | `0x6268d380` |

`0x600244e4` moves `0x62424700` into A0, `0x39` into D1 and `0x629624cc` into D3. The same switch names pool bases `0x623dd500`, `0x6281f000` and `0x6250a380`. None of these intervals meet `0x61aa4800`–`0x62020fe0`.

`0x600237f1` compares D1 with `0xa0000000` and `0xbfffffff` and leaves the copy path when D1 is outside that window (`work/out/listing2.txt`). That window is uncached DRAM. It is not a clear whose ends are the tail.

No immediate names a clear whose start or end is `0x61aa4800` or `0x62020fe0`. A loop whose bounds arrive in registers, and a DMA descriptor that is not an immediate, would not appear in this scan. That is the limit of the search.
