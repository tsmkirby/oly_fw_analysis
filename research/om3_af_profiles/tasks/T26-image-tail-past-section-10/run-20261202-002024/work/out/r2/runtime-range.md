# Runtime range `0x61aa4800`–`0x62020fe0` (correction)

Run 1's `work/out/runtime-range.md` is unchanged. Listing mnemonics are quoted in source, destination order (`mov 0x61aa4800,D0`).

Section 10's row is dest `0x619fd000`, flash `0x519dc000`, flag 0. The end selector returns `0x61aa4800` (`mov 0x61aa4800,D0` at `0x60045ecb`). Length is 686,080. Dest equals `0x60021020 + (0x519dc000 - 0x50000020)`. The scan that printed twelve table rows (`work/out/scan.txt`) has a switch count of 10. The next 24 bytes, file `0x00008b80`, begin with the ASCII `exit` and are the bytes after the tenth row.

## What the searches covered

1. Run 1's instruction-shaped filter: `0xfc` with `(op1>>2)` in `0x30`–`0x3b` (imm32 ALU), `(op1>>2)` in `0x28`–`0x2b` (abs32 load), or `op1 & 0xf0 == 0x80` (abs32 store). Confirmed starts are the table below.
2. The 1,466 relative-transfer byte patterns in `work/out/scan.txt` (`jmp`/`call` rel32, `calls` rel32, `jmp`/`call` rel16) whose computed target falls in the tail or its uncached alias. Recount: 340 `jmp32`, 691 `call32`, 387 `calls32`, 18 `jmp16`, 30 `call16`, 622 distinct displacements. The common displacements are round values such as `0x40700000` (126) and `0x018014f0` (28). Ghidra: 0 of the 1,466 sites are an instruction start, 1,152 sit inside some other instruction, and 314 have no instruction (`work/out/r2/ghidra.txt`, REL-TRIAGE). None is a control transfer into the tail.
3. Aligned u32 values outside the blob that name `0x61aad000`–`0x61aaddc0` or the matching uncached or flash span: five. `0x600211d8` is the immediate of the reset-head copy. The other four (`0x608f3490`, `0x609649a8`, `0x60d43500`, `0x61212338`) are displacement bytes inside `call` instructions (`work/out/r2/ghidra.txt` ranges at those addresses).
4. Ghidra's reference table, 1,803,822 references. Targets in the tail, its uncached alias, or flash `0x51a83800`–`0x51ffffe0`:

| bucket | references |
|---|---|
| blob READ | 8 |
| gap DATA | 1 |
| trailer-dest PARAM / DATA / WRITE | 1 / 1 / 4 |
| flash-tail READ | 4 |
| tail-other DATA / PARAM / READ / WRITE / COMPUTED_CALL | 32 / 6 / 4 / 2 / 1 |

The blob reads are the four word loops. The gap DATA edge is `0x60045ecb` → `0x61aa4800`. The trailer edges are `0x60045679`, `0x60155965`, and the writes at `0x60055914`, `0x6005591c`, `0x60055929`, and `0x60055947` (`0xa1aae62c`, one word past the three stores run 1 listed).

Literals among the other edges, confirmed by the target bytes sitting in the instruction window: `0x61c00000` at `0x604a1c1c` and `0x604a1c4b`; the scalar arguments `0x62010041`, `0x62010043`, `0x620200af`, `0x620200b1`; `0x51eb6106` at `0x607f0b33`; and `0x61f00cf0` at `0x604a5770` (bytes `f0 0c f0 61`, the two bytes before are `f0 06`). The mnemonic at `0x604a5770` was not opened. The edge `0x60f05856` → `0x61e30000` is two bytes into a record whose aligned word is the code pointer `0x60d861e3`.

The remaining edges (the four flash-tail reads at `0x6173243b` toward `0x51ea340f`–`0x51ea3411`, the READ/WRITE sites at `0x6019be63`, `0x60c124fa`, `0x611b321d`, and the COMPUTED_CALL `0x6128c63f` → `0x61f80c04`) do not contain the target as a little-endian literal in the ten bytes at the site. They are Ghidra's computed edges. This pass did not re-derive them.

## Confirmed literals

| site | instruction | value |
|---|---|---|
| `0x60045ecb` | `mov 0x61aa4800,D0` | section 10 end |
| `0x600211d6` / `0x6002120d` | `mov 0xa1aad000,A0` / `A1` | reset-head copy |
| `0x60029bf4`, `0x60029f79`, `0x6002a305` | `mov 0xa1aad000,A1` | the three word-copy stubs |
| `0x600211dc` | `mov 0x51a8c000,A1` | flash source of the 4 KiB copy |
| `0x60045679` | `mov 0x61aae600,D0` | 32-byte destination |
| `0x60045688` | `mov 0x51ffffe0,A1` | source of those 32 bytes |
| `0x60155965` | `mov 0x61aae600,A1` | argument to `call 0x50002909` |
| `0x600552f1` and the three stores at `0x60055914`–`0x60055929` | base `0xa1aae620` | run 1's listing |
| `0x60055947` | WRITE of `0xa1aae62c` | reference table |
| `0x604a1c1c`, `0x604a1c4b` | `mov 0x61c00000,D0` | stored to `0x98800348` and `0x98800398` |

`0x6070dd42` and `0x608a2f09` pass `0x62010041`, `0x62010043`, `0x620200af`, and `0x620200b1` into `0x6070db6d`. The call at `0x6070dd26` uses `0x3d5003b` in the same slot. They are arguments of that call. What `0x6070db6d` does with them was not opened. `0x618acee4` and `0x618b3ee7` move `0x51eb851f` beside `0x3fe51eb8` or `0x3fed1eb8`. Neighbouring pairs are `0x3fe4cccc`/`0xcccccccd` and `0x3fa99999`/`0x9999999a`, the two halves of IEEE doubles. `0x51eb851f` matches that layout.

## Startup clear and the allocator

`FUN_600210c5` (`work/out/r2/ghidra.txt`, STARTUP, 154 instructions) stores the boot-copy ends `0x60129000`, `0x60387094`, `0x603a2bd4`, `0x603a3804` and calls `0x6002332f` for those copies and for the 4 KiB block. Its immediates do not include `0x61aa4800`, `0x62020fe0`, `0x62021000`, or `0x62021020`. Run 1's watch of those three high ends was zero hits (`work/out/scan.txt`).

Direct callees after the word copy, whose bodies were read: `FUN_60030088` writes the low system page (`0x8000`, `0x8940`); `FUN_60043fc7` writes zeros through a pointer built as `(b2 * 8) + (b3 * 0x20) + -0x5ce6c934`, twelve stores; `FUN_60021364` writes `0x97f00098`, `0x98800348`, and `0x98700000`. None of those immediates is the tail. `FUN_600237f1`, called at `0x600210f5`, tests an uncached window and writes `0x98100c10`–`0x98100c28` (`ref/analysis/decompiled-main/functions/600237f1.c`). The call's argument in that decompilation is `0xa3251680`.

The walk stops at the calls `0x60070482`, `0x6007e175`, `0x6004663d`, `0x60046645`, `0x60047148`, `0x60047150`, `0x60046394`, `0x6002506b`, `0x60072af8`, `0x6004de6d`, `0x60056ed5`, and `0x600301b0`. Their bodies were not opened.

`FUN_60024018` compares the address in A0 with `0x62321000`–`0x624194ff`, `0x6273a900`–`0x62851fff`, and `0x62424700`–`0x6268d37f`, and passes 0, 1, or 2 to `FUN_60024470` (`ref/analysis/decompiled-main/functions/60024018.c`). The reference table has 510 calls of `0x60024018`. `FUN_600210c5` is not among the twenty that were printed, and the startup listing does not call it. `FUN_60024470` and `FUN_600241a6`, for core id 0, use bases `0x62321000` (count `0xbc5`), `0x6273a900` (count `0x1ae`), and `0x62424700` (count `0x39`). Other core ids use `0x623dd500`, `0x623f1500`, `0x62405500`, and the matching high pools. All of those bases are past `0x62020fe0`. `FUN_600241a6` has four calls, from `0x60024001`, `0x60024133`, `0x60024158`, and `0x60024180`.

These are the pool bases the classifier and the dispatcher name. They are not a clear of `0x61aa4800`–`0x62020fe0`, and they are not a bound on every allocator. A clear whose ends arrive in registers was not found past the stop above.

## Left open

Register-indirect addresses, DMA descriptors that are not an immediate or an analysed reference, and the secondary CPU's image (container type `0x0107`, load `0x08000000`, a different block) were not searched. The resource image was not disassembled. The computed edges listed above were not re-derived.
