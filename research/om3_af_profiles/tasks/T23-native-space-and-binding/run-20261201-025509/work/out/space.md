# Question 1 — candidate code space

Static only. Labels are `STATIC` or `INFERRED`. No run is called free. No home is chosen.

File offset = runtime address − `0x60021020`. The loader head at `0x60045ed5` is `f1 e3`, which matches that base (`work/out/scan.txt` lines 1–4).

## What was searched

The decoded main (`00_0100_50000020.decoded.bin`, 33,554,368 bytes) and resource 0106 (`02_0106_458c0020.decoded.bin`, 143,523,776 bytes) were scanned for every 32-bit value, at any alignment, in both the cached form (`0x6xxxxxxx`) and the uncached form (cached XOR `0xC0000000`). A hit is an instruction immediate when the two bytes before it are `FC` and an `op1_72` in `0x30`–`0x3b` (the MN103 imm32 ALU/mov forms). Everything else is a bare word. PC-relative byte patterns (`bra`/`bCC` REL8, `jmp` REL16, `call` REL16, `call` REL32) whose computed target falls in a run were then checked in Ghidra: none of the 36 patterns is an instruction start (`work/out/ghidra-t23.log`, “branch candidates 36 instruction-starts 0”).

A random 32-bit value is expected about `len / 2^32` times in a byte-wise scan. Across the main image that is about 0.008 hits per exact address, or about two hits in a 256-byte window. Resource 0106 is about four times larger, so a 256-byte window expects on the order of eight accidental hits. Bare words at that rate are reported and are not treated as code references.

## Loaded sections

Descriptors are 12 bytes at `0x60029b28`: dest, source, word2. Ends are the `mov imm32, D0` instructions in the end selector `0x60045e6c`, reached through the table at `0x600477b0` (`work/out/ghidra-walk.txt` lines 44–78).

| section | interval | bytes | word2 | end immediate |
|---|---|---|---|---|
| 1 | `[0x60134000, 0x6031f000)` | 2,011,136 | 0 | `0x60045e82` |
| 2 | `[0x603ba800, 0x60718800)` | 3,530,752 | 0 | `0x60045e8a` |
| 3 | `[0x6075a800, 0x60820000)` | 808,960 | 0 | `0x60045ec2` |
| 4 | `[0x60828000, 0x60a8f800)` | 2,521,088 | 0 | `0x60045e92` |
| 5 | `[0x60ad8000, 0x60adb800)` | 14,336 | 0 | `0x60045eb2` |
| 6 | `[0x60adc000, 0x60f49800)` | 4,642,816 | 1 | `0x60045e9a` |
| 7 | `[0x6103f000, 0x6164b000)` | 6,340,608 | 1 | `0x60045ea2` |
| 8 | `[0x6169e800, 0x617e4800)` | 1,335,296 | 0 | `0x60045eba` |
| 9 | `[0x61809000, 0x619a9800)` | 1,705,984 | 0 | `0x60045eaa` |
| 10 | `[0x619fd000, 0x61aa4800)` | 686,080 | 0 | `0x60045ecb` |

Each dest appears once, in its descriptor. Each end appears once, as that selector immediate, except section 3's end `0x60820000`, which also appears unaligned at `0x609fc836` and `0x6136c796`. The uncached form `0xa0820000` appears eight times, two of them 4-aligned (`0x6179b75c`, `0x6179b774`); the bytes before those words are not `FC`. Those words name the exclusive end, which is outside the section-3 run. (`work/out/scan.txt` lines 1007–1058.)

Section 2's longest `ff` run is 140 bytes at `[0x605f85ac, 0x605f8638)`. Section 7's longest is 52 bytes at `[0x6164afcc, 0x6164b000)`. Neither section has a run of 256 bytes or more. (`work/out/scan.txt` lines 132–148.)

## The eight tails

All eight are the section's final `ff` run. The loader's copy is `[dest, end)`, so every tail is inside the copy. That copy moves the section image. It is not, by itself, a reader of the tail as code. No checksum polynomial (`edb88320`, `04c11db7`, `0x1021`) and no inflate or olycompress text appears in the walked loader listing (`work/out/ghidra-walk.txt`). Controller registers `0x98d00xxx` are programmed from register values in the flash path (`work/out/loader.md`). No static DMA descriptor was found whose literal is a tail address. Secondary-CPU or DMA use (Q6) is not excluded.

### Section 1 `[0x6031e910, 0x6031f000)` — 1,776 bytes, word2 0 — referenced

`STATIC` `cmp 0x6031e910, A0` at `0x6031bddf` (`work/out/sites-list.txt` lines 31–48). The surrounding loop steps `A0` by 8 and, when `A0` is no longer below `0x6031e910`, replaces `A0` with the earlier base. The run start is the exclusive ceiling of that scan. Ghidra records one DATA reference from `0x6031bddf` (`work/out/ghidra-refs.txt`). The main image has three further bare words in the run, and resource 0106 has seven, none an imm32. Five REL8 byte patterns just before the run are not instruction starts.

### Section 3 `[0x6081fe00, 0x60820000)` — 512 bytes, word2 0 — covered by a copy only

`STATIC` no instruction immediate in the main image, and Ghidra references to the start and the exclusive end are 0. Resource 0106 has three bare words in the run, one of them 4-aligned (`0xa081fe1c`). PC-relative byte patterns toward the run are not instruction starts. The section copy covers the interval.

### Section 4 `[0x60a8f088, 0x60a8f800)` — 1,912 bytes, word2 0 — referenced

`STATIC` the window at `0x602153f0` (`work/out/sites-list.txt` lines 1–29):

```
602153fb  mov 0x0, D2
60215401  cmp 0x0, D2
60215403  beq 0x60215459
60215405  mov 0x60a8f088, A2
6021540b  jmp 0x6021544a
60215410  mov 0xc4, D2
```

The immediate of `mov 0x60a8f088, A2` is the run start. Ghidra records one DATA reference from `0x60215405`. On the straight-line path, `mov 0x0, D2` at `0x602153fb` (the count word at `0x602153fd`) and the following `beq` go to `0x60215459`, which is past the shared loop at `0x6021544a`. That is the count of 0 described for this constructor group. The `mov 0xc4, D2` at `0x60215410` sits after the unconditional `jmp` and is not the count paired with `0x60a8f088` on that path. This task did not separately list branches that enter at `0x60215405`.

Other main-image words in the run are bare (six uncached unaligned, one cached aligned, one uncached aligned). Resource 0106 has five bare words. None of those is an imm32.

### Section 5 `[0x60adb5a0, 0x60adb800)` — 608 bytes, word2 0 — covered by a copy only

`STATIC` no instruction immediate, Ghidra reference count 0 at the start. Resource 0106 has one 4-aligned bare uncached word (`0xa0adb714`). The section copy covers the interval.

### Section 6 `[0x60f49580, 0x60f49800)` — 640 bytes, word2 1 — covered by a copy only

`STATIC` no instruction immediate. One uncached unaligned bare word in the main image. Ghidra reference count 0 at the start. The section's word2 is 1, unlike the other tails. The section copy covers the interval. Word2 is not consulted by the loader body (`work/out/loader.md`).

### Section 8 `[0x617e45e0, 0x617e4800)` — 544 bytes, word2 0 — covered by a copy only

`STATIC` no instruction immediate, Ghidra reference count 0 at the start. Resource 0106 has seven bare words, three of them 4-aligned. The section copy covers the interval.

### Section 9 `[0x619a966c, 0x619a9800)` — 404 bytes, word2 0 — referenced

`STATIC` (`work/out/sites-list.txt` lines 19–29):

```
6021543a  mov 0x0, D2
60215440  cmp 0x0, D2
60215442  beq 0x60215459
60215444  mov 0x619a966c, A2
6021544a  mov (A2), A0
```

The immediate is the run start. The straight-line path sets D2 to 0 and branches past both the load and the shared loop. Ghidra records a DATA reference from `0x60215444` and a READ from `0x6021544a`, which is that shared loop. Resource 0106 has six bare words, one 4-aligned. This task did not separately list branches that enter at `0x60215444`.

### Section 10 `[0x61aa42f0, 0x61aa4800)` — 1,296 bytes, word2 0 — referenced

`STATIC` `cmp 0x61aa42f0, A0` at `0x61a567f3` (`work/out/sites-list.txt` lines 49–65). Same shape as the section-1 ceiling: the loop steps by 8 and, once `A0` is not below `0x61aa42f0`, replaces `A0`. The run start is the exclusive ceiling. Ghidra records one DATA reference from `0x61a567f3`. Resource 0106 has one bare word in the run.

## The 89 interior runs

`STATIC` 89 further runs, every one in section 1, every one exactly 256 bytes, word2 0, none of them a section tail. They lie between `0x60230334` and `0x6023e11d`. The 16 bytes before the first are `4c 46 4e 0a 00 4c 46 55 0a 00 00 00 00 00 00 00`, the ASCII headers `LFN` and `LFU` (`work/out/classify.txt` line 5). No instruction immediate points into any of them. Ghidra's reference count at each start and each exclusive end is 0, including the run below. PC-relative byte patterns that land in some of them are among the 36 patterns that are not instruction starts. The section-1 copy `[0x60134000, 0x6031f000)` covers all of them. Class for each: covered by a copy only.

One run, `[0x6023801e, 0x6023811e)`, contains 68 bare words (16 aligned cached, 52 unaligned cached). The 16 aligned words are the single value `0x60238050`, and the byte before each is `0x3c` (`mov sp, A0`). The four bytes `50 80 23 60` are `inc4 A0; mov 0x23, D0; mov D0, (A0)`, not an address immediate (`work/out/cluster.txt`). The cluster is a repeated instruction sequence.

Intervals, half-open:

`[0x60230334, 0x60230434)` `[0x6023043b, 0x6023053b)` `[0x60230544, 0x60230644)` `[0x6023064d, 0x6023074d)` `[0x60230756, 0x60230856)` `[0x6023085f, 0x6023095f)` `[0x60230969, 0x60230a69)` `[0x60230a73, 0x60230b73)` `[0x60230b7d, 0x60230c7d)` `[0x60230c86, 0x60230d86)` `[0x60230d90, 0x60230e90)` `[0x60230e99, 0x60230f99)` `[0x60230fa3, 0x602310a3)` `[0x602310ae, 0x602311ae)` `[0x602311b8, 0x602312b8)` `[0x602312c2, 0x602313c2)` `[0x602313cd, 0x602314cd)` `[0x602314d6, 0x602315d6)` `[0x602315e0, 0x602316e0)` `[0x602316e9, 0x602317e9)` `[0x602317f3, 0x602318f3)` `[0x602318fe, 0x602319fe)` `[0x60231a08, 0x60231b08)` `[0x60231b12, 0x60231c12)` `[0x60231c1b, 0x60231d1b)` `[0x60231d21, 0x60231e21)` `[0x60231e25, 0x60231f25)` `[0x60231f28, 0x60232028)` `[0x6023202a, 0x6023212a)` `[0x6023212c, 0x6023222c)` `[0x6023222e, 0x6023232e)` `[0x60232335, 0x60232435)` `[0x6023243f, 0x6023253f)` `[0x60232c89, 0x60232d89)` `[0x602330ab, 0x602331ab)` `[0x602331b3, 0x602332b3)` `[0x602335d3, 0x602336d3)` `[0x602338ea, 0x602339ea)` `[0x60233af9, 0x60233bf9)` `[0x60233d08, 0x60233e08)` `[0x6023401e, 0x6023411e)` `[0x60234335, 0x60234435)` `[0x6023443f, 0x6023453f)` `[0x60234c89, 0x60234d89)` `[0x602350ab, 0x602351ab)` `[0x602351b3, 0x602352b3)` `[0x602355d3, 0x602356d3)` `[0x602358ea, 0x602359ea)` `[0x60235af9, 0x60235bf9)` `[0x60235d08, 0x60235e08)` `[0x6023601e, 0x6023611e)` `[0x60236335, 0x60236435)` `[0x6023643f, 0x6023653f)` `[0x60236c89, 0x60236d89)` `[0x602370ab, 0x602371ab)` `[0x602371b3, 0x602372b3)` `[0x602375d3, 0x602376d3)` `[0x602378ea, 0x602379ea)` `[0x60237af9, 0x60237bf9)` `[0x60237d08, 0x60237e08)` `[0x6023801e, 0x6023811e)` `[0x60238335, 0x60238435)` `[0x6023875b, 0x6023885b)` `[0x60238864, 0x60238964)` `[0x60238b7f, 0x60238c7f)` `[0x60238d90, 0x60238e90)` `[0x60238e98, 0x60238f98)` `[0x60238fa0, 0x602390a0)` `[0x602390a8, 0x602391a8)` `[0x602392b7, 0x602393b7)` `[0x602395ce, 0x602396ce)` `[0x602397dd, 0x602398dd)` `[0x602399ec, 0x60239aec)` `[0x60239af4, 0x60239bf4)` `[0x6023a556, 0x6023a656)` `[0x6023a65f, 0x6023a75f)` `[0x6023b2b5, 0x6023b3b5)` `[0x6023b9eb, 0x6023baeb)` `[0x6023baf2, 0x6023bbf2)` `[0x6023c121, 0x6023c221)` `[0x6023c343, 0x6023c443)` `[0x6023c554, 0x6023c654)` `[0x6023cc8a, 0x6023cd8a)` `[0x6023d0a9, 0x6023d1a9)` `[0x6023d4c8, 0x6023d5c8)` `[0x6023d7df, 0x6023d8df)` `[0x6023dbfe, 0x6023dcfe)` `[0x6023e01d, 0x6023e11d)`

## Branch reach from the nine hook sites

`STATIC` displacements are from the instruction start (`tools/ghidra/.../mn103.sinc`, `REL8` / `REL16` / `REL32`).

| form | opcode | length | displacement |
|---|---|---|---|
| `bCC` / `bra` REL8 | `C0`–`C9` / `CA` | 2 | signed 8-bit |
| `jmp` REL16 | `CC` | 3 | signed 16-bit |
| `jmp` REL32 | `DC` | 5 | signed 32-bit |
| `call` REL16 | `CD` | 5 | signed 16-bit |
| `call` REL32 | `DD` | 7 | signed 32-bit |

Signed 8-bit reaches at most 127 bytes forward and 128 back. Signed 16-bit reaches at most 32,767 forward and 32,768 back. The shortest distance from any of the nine sites to any run of at least 256 bytes is 898,063 bytes, from the section-4 writer `0x609b3c79` to `[0x60a8f088, 0x60a8f800)` (`work/out/classify.txt` line 132). REL8 and REL16 do not reach any such run from any of these sites. A `jmp` REL32 does, and it needs five bytes at the site.

First instructions, from `work/out/ghidra-hooks.txt`. A span noted as established is the one `work/out/scan.txt` records for that site (menu-getter 5, menu-setter 6, default-writer 7).

| site | address | first instruction | five-byte `jmp` REL32 |
|---|---|---|---|
| menu-getter | `0x6041931e` | 1 byte `mov D0, D2` | fits the established 5-byte span, not the first instruction |
| display-call | `0x6041935b` | 5-byte `call` to `0x6041a1f9` | fits in that instruction |
| menu-setter | `0x6041937f` | 2 bytes `mov D1, A2` | fits the established 6-byte span, not the first instruction |
| pose-call | `0x604193c0` | 7-byte `call` to `0x60063431` | fits in that instruction |
| default-writer | `0x604193ca` | 1 byte `clr D1` | fits the established 7-byte span, not the first instruction |
| mapped-getter | `0x60419446` | 2 bytes `mov A0, (4, sp)` | does not fit the first instruction; displaced length not established |
| index-getter | `0x60419696` | 1 byte `exthu D0` | does not fit the first instruction; displaced length not established |
| size-call | `0x6041a1fb` | 7-byte `call` to `0x60063380` | fits in that instruction |
| writer | `0x609b3c79` | 1 byte `clr D1` | does not fit the first instruction; displaced length not established |

The instruction after the pose call, at `0x604193c7`, is a 3-byte `ret`. The default writer begins at `0x604193ca`.

## Against the code estimate

`INFERRED` The comparison figure is the corrected face-helper subtotal from the Sol review of T22: 814 / 1,206 / 1,648 bytes (low / mid / high), excluding the 48-byte helper and the cache allowance. That sketch does not include publication or lifecycle code. (`ref/tasks/T22-native-layout-pass/run-20261201-023634-review/review.md`.)

Runs with no instruction immediate and no instruction-start PC-relative reference are the section-3, 5, 6 and 8 tails (512, 608, 640 and 544 bytes) and the 89 interior runs (256 bytes). Each is shorter than 814. The runs long enough for the low end are the section-1 tail (1,776), the section-4 tail (1,912) and the section-10 tail (1,296). Each of those three has an instruction immediate at its start. Section 10's 1,296 bytes is below the high end of 1,648. Section 9 is referenced and is 404 bytes.

No run is free. Using any of them still requires the hardware evidence Q6 asks for: secondary-CPU or DMA use is not excluded by a static search. This comparison chooses nothing.
