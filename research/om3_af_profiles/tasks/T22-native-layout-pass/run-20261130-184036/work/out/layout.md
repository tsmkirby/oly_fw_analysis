# T22 layout, open questions, conclusion

Measurements are in `work/out/measure.txt` and `work/out/sites.txt`. Sizes and the row ids are in `work/out/inventory.md`. This file does not choose a home.

## 1. The two contents of one set of holes

STATIC. Loaded sections from the descriptor table at `0x60029b28` and the end immediates at `0x60045e6c` (`measure.txt` lines 5–28):

| Section | Loaded | Bytes | Word2 |
|---|---|---:|---|
| 1 | `0x60134000`–`0x6031f000` | 2,011,136 | 0 |
| 2 | `0x603ba800`–`0x60718800` | 3,530,752 | 0 |
| 3 | `0x6075a800`–`0x60820000` | 808,960 | 0 |
| 4 | `0x60828000`–`0x60a8f800` | 2,521,088 | 0 |
| 5 | `0x60ad8000`–`0x60adb800` | 14,336 | 0 |
| 6 | `0x60adc000`–`0x60f49800` | 4,642,816 | 1 |
| 7 | `0x6103f000`–`0x6164b000` | 6,340,608 | 1 |
| 8 | `0x6169e800`–`0x617e4800` | 1,335,296 | 0 |
| 9 | `0x61809000`–`0x619a9800` | 1,705,984 | 0 |
| 10 | `0x619fd000`–`0x61aa4800` | 686,080 | 0 |

No `olycompress` bytes in the decoded main or in resource 0106 (`measure.txt` line 3).

STATIC. Stock `ff` runs that the archived installer and the overlay both treat as the tails (`measure.txt` lines 42–52 and 244–263):

- Section 1: 1,776 bytes, `0x6031e910`–`0x6031f000`.
- Section 4: 1,912 bytes, `0x60a8f088`–`0x60a8f800`.
- Section 2 end: the mode block `0x607187a4`–`0x60718800` is 92 stock `ff` bytes.

The reset-head copy is not one of those runs. `head.txt` lines 18 and 36–40 store the end `0x60387094` and call `0x6002332f` with destination `-0x5fca9000` (the uncached form of `0x60357000`), source `0x50336000`, mode `0x10200`. The face-table immediate `0x6037bedc` is at `0x611f7f37` (`sites.txt`). The copy range contains 0 overlay rows and 0 archived rows (`measure.txt` lines 390–392). It is occupied by the stock image the copy transfers, including the face table.

STATIC. Inside the tails the two CSVs are alternative contents, not two stacks:

| Region | Archived rows | Overlay rows | Shared |
|---|---:|---:|---:|
| Span `0x6031e920`–`0x6031eae4` (452) | 428 | 447 | 428 |
| Gap `0x6031ead0`–`0x6031eb80` (176) | 167 | 122 | 122 |
| Section-4 tail through `0x60a8f7d4` | 1,850 | 1,851 | 1,850 |
| Mode block `0x607187a4`–`0x60718800` | 90 | 90 | 90 |
| Whole files | 3,617 | 3,262 | 3,214 |

Of the 3,214 shared addresses, 925 propose a different byte (`measure.txt` line 321). By source (`measure.txt` lines 323–328):

| Source | Rows | Also archived | Same proposed byte | Different | Overlay only |
|---|---:|---:|---:|---:|---:|
| Z (menu records) | 368 | 349 | 167 | 182 | 19 |
| central-edge | 2,161 | 2,150 | 1,930 | 220 | 11 |
| new (moved state and retargeted immediates) | 718 | 701 | 179 | 522 | 17 |
| profile-read | 15 | 14 | 13 | 1 | 1 |

The profile-read difference is one byte: `0x60a8f70b` is `a1` in the overlay and `9f` in the archive (`sites.txt`). That is the key immediate `0x99a1` versus `0x9fa1`. The overlay-only profile-read byte `0x60a8f719` is `ff` in stock and `ff` in the overlay.

INFERRED. R20 is the overlay's form of the same feature blocks the archived CSV places (the reason text is "placed feature block" and "initial feature state", `measure.txt` lines 329–343). R1–R6 are menu records written into the span the archived state also uses. A native image can hold one proposed byte per address. It cannot hold both proposed bytes.

## 2. Where each row can sit, and what it collides with

The candidate homes below are the addresses the prototype or T4 already names. They are not a selection.

| Rows | Candidate home | Collision |
|---|---|---|
| R1–R6, R10's 8-byte node | Section-1 span `0x6031e920`–`0x6031eae3`, stock `ff` | 349 of the 368 Z addresses are archived addresses. 182 of those propose a different byte. The node `0x6031e9b8` and the helper hole `0x6031e9c0` are in both CSVs (`measure.txt` lines 394–395) |
| R7 helper, 48 bytes | T4's candidate `0x6031e9c0` | That hole is in both CSVs. Windows of 48 `ff` bytes free of both CSVs in the section-1 tail, the section-4 tail, and the last `0x800` bytes of section 2: **0** (`measure.txt` lines 351–354) |
| R8 pointers | The three section-7 fields, as runtime stores | No image collision: the overlay does not change those addresses. The fields are in section 7 (word2 `1`). Order against the descriptor build is Q2 below |
| R9 | Duplicate `0x216` record at `0x615c6234` (24 bytes, identical to index 62), or some other 24-byte home | No image word equals `0x615c6234` (`measure.txt` line 90). The 10,008-byte copy at `0x60320000` is outside every loaded section (S4). Reuse is still a hypothesis (Q1) |
| R11, R17 | Branches in existing section-2 thunks and calls | The site bytes are replacements. The stub bodies are new and need a home. Those sites are not in the overlay |
| R12, R13 | Branches at `0x60063380` and `0x60063431` | Both addresses are below section 1, in the base image. Bodies are new |
| R14 | Branch at `0x6119af02` plus a leave site | `0x6119af02` is section 7 code. A runtime store there is the I-cache case (R24). An image patch is the compression question (Q4) |
| R15 | Branch from the overlay's own recon return `0x60a8f647` | That address is already an overlay byte and an archived byte. The arm body is extra |
| R16 | The one differing byte `0x60a8f70b`, inside the section-4 tail | Already inside R20's image. Against the archived proposal it replaces `9f` with `a1` |
| R19 | Code anywhere the added-code home is; the 26-byte record in the existing `0x5b82` unnamed words | No new key. The bank-7 tail is a different store (B4) and is not flash code |
| R20 | The tails it already occupies | Same addresses as the archived blocks, 925 of the shared addresses with a different byte. The overlay stops at `0x6031eeaf`. The archived CSV continues through the wrappers to `0x6031efdf` (403 archived-only bytes, `measure.txt` lines 300–319) |
| R21 | `0x610bf5e3` for 3 | Section 7 code. Not in the archived CSV. Image edit and runtime store are the two forms; both meet Q4 or R24 |
| R22 | The one prologue `0x6017a5fc` (5 bytes, stock `cf 20 f8 fe f8`) and the gap `0x6031ead0`–`0x6031eb7f` | The archived CSV already uses the prologue. The overlay does not. Both CSVs write the gap (167 and 122 rows). There is one 5-byte prologue |
| R23 | Folded into R22 | The archived installer already runs from that prologue after the descriptor build, in the emulator's staged bring-up (Q2). AF-ON's stores are further stores from that same routine, or they miss the first lookup |
| R24 | Next to R22, or omitted when R7 and R21 are image bytes copied before execution | 8–16 estimated bytes. No helper was located |
| B1–B4 | No home | No added bytes |
| S1–S6 | Nowhere | Not part of a native image |

RAM that the hooks use on top of flash:

- Mirror 71 bytes at `0xa031eeb0` and MODE at `0xa031eef7` (`afon_hooks_v14.mjs` lines 66–71). The cached aliases are `0x6031eeb0` and `0x6031eef7`. The overlay has no row at `0x6031eeb0`. The archived CSV does (`measure.txt` line 311, 55 bytes from `0x6031eeb0`). INFERRED. The mirror, if placed there, occupies archived wrapper bytes. The overlay layout leaves those addresses unprogrammed (`ff` in stock) and uses them as RAM. The archived layout programs code there.
- Editor snapshot RAM, 112 bytes, is ordinary RAM (R14). It does not need a tail.

## 3. What is left in the known tails

STATIC. After the last archived and overlay byte in the section-4 tail (`0x60a8f7d4`), **43** bytes remain before `0x60a8f800` (`measure.txt` lines 244–249). Both CSVs end at the same address.

STATIC. In `0x6031e900`–`0x6031f000`, bytes that are `ff` and in neither CSV: **70**, in holes no larger than 32. The 32-byte hole is `0x6031efe0`–`0x6031efff`. A 16-byte hole is `0x6031e910`–`0x6031e91f` (`measure.txt` lines 251–254; the decimal clusters convert as `0x6031e910` plus the offsets). The rest are 1 to 6 bytes.

STATIC. Those three windows, 43 + 32 + 16, plus the 22 bytes of smaller holes in that section-1 window, are **113** bytes free of both CSVs. They are not one span. The largest is 43.

INFERRED. The added bodies in the inventory (R7 helper, R11–R15, R17, R19, R22's AF-ON publication, R24) are estimated at **870–1,712** bytes of code, midpoint **1,266**, plus about **151** bytes of factory, codec and publication tables. The low end is already larger than 113, and larger than the 43-byte window. The 48-byte helper does not fit in the 43-byte remainder. The getter body and the codec each exceed every remaining window in these tails.

INFERRED. Shortfall against that 113-byte remainder, using the midpoint: **1,266 − 113 = 1,153** bytes of code, before the 151 bytes of tables. Using the low end: **870 − 113 = 757** bytes. Using the high end: **1,599** bytes. This is an estimate. It is the same conclusion at both ends: the bodies do not fit in what the two tails have left once either CSV is placed, and they do not fit if both CSVs are treated as occupying their union.

The overlay itself fits where it is drawn. It is 3,262 bytes placed in those tails, ending at the same section-4 address as the archive, with the same 43 bytes left. The shortfall is the hook, codec, helper and publication code that the overlay does not contain.

## 4. Candidates for more space

Not chosen. Each line is a measured `ff` run or a documented region, then the risk that is already on the record.

| Candidate | Measured size | Evidence | Risk already on the record |
|---|---:|---|---|
| Section-4 remainder | 43 | `0x60a8f7d5`–`0x60a8f7ff` | Smaller than the helper and smaller than every large body. Q6 (secondary CPU or DMA ownership of the three tails) was left open by T4 |
| Section-1 end | 32 at `0x6031efe0`, 16 at `0x6031e910` | free of both CSVs | Same Q6. 32 is below the helper |
| Archived wrappers the overlay does not use, `0x6031eeb0`–`0x6031f000` | 336 contiguous addresses with no overlay row | `measure.txt` clusters stop the overlay at `0x6031eeaf`; archived-only runs cover 296 bytes of this range | Giving them up drops the four section-1 wrappers (stage-0 map: four 280-byte wrappers from `0x6031eb80`). The mirror wants the first 72 bytes as RAM, so those 72 are not code space under the prototype's own RAM map. Q6 |
| Section-3 tail | 512 at `0x6081fe00`–`0x60820000` | longest `ff` in section 3, free of both CSVs (`measure.txt` lines 367–368) | End padding. No reference check in this pass. Q6 not tested here |
| Section-5 tail | 608 at `0x60adb5a0`–`0x60adb800` | `measure.txt` lines 376–377. Word2 is 0 | Same: end padding, references not checked |
| Section-8 tail | 544 at `0x617e45e0` | `measure.txt` lines 381–384 | Same |
| Section-9 tail | 404 at `0x619a966c` | `measure.txt` lines 385–386 | Same |
| Section-10 tail | 1,296 at `0x61aa42f0`–`0x61aa4800` | `measure.txt` lines 387–388. Word2 is 0 | Large enough for the midpoint estimate by itself. End of the last loaded section. References not checked. Q6 not tested |
| Section-6 tail | 640 at `0x60f49580` | `measure.txt` lines 378–379. Word2 is 1 | Same word2 as section 7, so the compression question applies |
| Section-4 interior `ff` | longest 136, six runs ≥ 64 | `measure.txt` lines 369–375 | Between live code. Not shown to be unused |
| Section-2 interior `ff` | 140 and 107 | `measure.txt` lines 364–366 | Same |
| Unloaded gap `0x6031f000`–`0x603ba800`, including `0x60320000` for 10,008 `ff` | 636,928 gap; 10,008 `ff` | `measure.txt` lines 30 and 54–55 | Not a loaded section. The stage-0 standard used by T4 does not treat it as owned space. The prototype's binding copy is S4 |
| Bank-7 settings tail | 27,547 live bytes, end `0x62959b65` | T20 decision lines 11–13; T21 result findings 5–6 | Settings RAM, saved with bank M. Not executable flash. Q7 stays (a), so the codec record is not placed here. A runtime registration was not established |

Section 7's longest `ff` run is 52 bytes (`measure.txt` line 49). It is not a code hole of the size needed, and word2 is 1.

## 5. The open questions, with what this pass adds

### Q1. Duplicate `0x216` record

STATIC, this pass. The binding array at `0x615c540c` has two records whose first word is `0x216`, index 62 at `0x615c59dc` and index 151 at `0x615c6234`. The 24 bytes match. No image word equals `0x615c6234`. The directory base `0x615cc934` occurs three times, at `0x6124f4f8`, `0x6124f579` and `0x6124f650` (`measure.txt` lines 82–90). That matches the three walkers T4 and T4b named.

INFERRED. This pass adds a second copy of the record (index 62), also unreferenced by an absolute pointer. It does not show that either copy is unread. T4b's watch did not read index 151 on the paths it ran; walks 2 and 3 did not run. Reuse of either record is still a hypothesis. The alternative the prototype actually uses, the 10,008-byte copy at `0x60320000`, is not a loaded section (S4).

What would close it. A complete set of readers: every walk and every computed index that can reach past the first match, including the multiply-by-24 sites T4b left untied. That search is static. A watch from reset that covers boot, walks 2 and 3, page 28, and a scan past index 151 is emulator evidence, and T4b already showed the emulator's staged bring-up is not physical reset order. "No reader exists" on a camera is hardware, or a static proof that names every reader.

### Q2. Install order against the descriptor build, the first lookup, and the settings registry

T4b, as corrected: in the emulator's staged bring-up the descriptor builder `FUN_60405865` runs, then the key-port hook `0x6017a5fc` runs twice, then the first directory read and walk-1 run on the menu key. Physical reset order is not established (`T4b-afon-boot-order/decision.md` lines 12–20).

INFERRED, this pass. The overlay does not patch `0x6017a5fc` (`measure.txt` line 301, archived-only). The prototype's publication (R8, R9, R10) is a JS store after `open_session`, which is after boot (`session_v5.mjs` lines 339–369). A native publication that uses the key-port prologue has to chain from the installer that already owns those 5 bytes, or it replaces that installer. T4b's order puts that prologue after the descriptor build and before the first menu lookup, in the emulator only. That is the order R23 needs for the bucket word. It is not an order for physical reset.

T20 correction 4 (`decision.md` lines 38–40): a runtime settings slot can be cleared by a later registry rebuild, bank-7 default lookup for a key that is not in ROM was not tested, and T4b orders the hook against the menu descriptor build, not against `FUN_6006229b`. INFERRED. Q7 (a) stores the profile in the existing key `0x5b82` (R19, B4). It does not add a settings-registry slot, so that correction does not move R19. It still applies to any later use of the bank-7 tail as a new key. The menu bucket `0x62a84b2c` is a different table from the settings registry. Publishing the node is the menu-descriptor order above, not a settings registration.

What would close it. For the menu node: a watch, from physical reset, of `FUN_60405865`, `0x6017a5fc`, and the first read of bucket `0x62a84b2c`. The emulator can repeat T4b's staged order; the physical order is hardware. For the settings registry, only if a new key is proposed: a static trace of rebuild versus the hook, then an emulator trial of a key absent from ROM. That trial is not required for the `0x5b82` record.

### Q3. Nothing further on the face-helper home

Restated here because T4 left it inside the layout question. The 48-byte body is counted. Every 48-byte `ff` window in the three tails that is free of both CSVs: none (`measure.txt` lines 351–354). The candidate `0x6031e9c0` is occupied by both CSVs. A different home changes the three `jmp` displacements and no other helper byte (T4 packaging-c1, the recommendation under its face section). This pass does not name a new home.

### Q4. Section 7 compression

STATIC, this pass. Section 7 word2 is `1`, and section 6 word2 is `1`. The other eight word2 values are `0` (`measure.txt` lines 6–16). The decoded main and resource 0106 contain no `olycompress` sequence (`measure.txt` line 3). The three overlay bytes `0x610bf5e3`–`0x610bf5e5` and the face walker `0x611f7f3e` are in section 7. The pointer fields R8 are in section 7 as well. They are data stores, not an instruction patch.

T4's listing, unchanged by this pass: the upper loader at `0x60045ed5` copies `end − dest` with mode `0x10200` and does not read word2. The listed upper flash-read body does not sum the copy. Callees below that listing were not fully walked. T4b's capped walk found no listed sum or inflate and left CRC-style checks, hardware processing, and unlisted edges open. The contradiction with stage-0 Finding 2 stays open.

What would close it. Static: finish the callee walk far enough to see every byte the mode-`0x10200` path writes, and say whether any of them is an inflate or a checksum. That can still miss a hardware unit the emulator does not run. Emulator: the emulated loader only. Hardware: a capture of the camera's copy of section 7, or a one-byte image edit of a non-executed section-7 padding byte that survives boot. The last of those is hardware, and it is out of scope here.

## 6. Conclusion

INFERRED. A native layout is not feasible inside the space these tails have left. The overlay and the archived installer are two proposed contents for the same section-1 span, the same installer gap, the same section-4 tail and the same mode block. After either content is placed, 43 bytes remain in the section-4 tail and about 70 scattered bytes remain in the section-1 tail. The hook bodies, the codec, the face helper and the AF-ON publication are not in the overlay. Their estimated size is 870–1,712 bytes of code. The low end exceeds that remainder by about 750 bytes.

What has to be proved or decided before a native image can be built, with no choice made here:

1. A binding home: evidence that one `0x216` record is unused, or a different 24-byte home that is in a loaded section. The `0x60320000` copy is not that home.
2. One byte per shared address: the archived proposal or the overlay proposal, including the single immediate at `0x60a8f70b` and the 182 Z bytes whose proposed values differ. The mirror at `0x6031eeb0` falls in archived wrapper space the overlay does not program.
3. A home for the estimated added code and the 48-byte helper. The candidates in section 4 are large enough at the high end of the estimate only for the section-10 tail (1,296) and, for the low end, also the section-5 tail (608) if references allow. Their ownership is not shown.
4. Install order on a physical reset for the key-port prologue versus the descriptor build, the first bucket read, and the first directory walk. The emulator order is already recorded and does not settle the camera.
5. Whether section 7's word2 means the three call-site bytes and a face-walker patch must be re-encoded. Pointer stores into section 7 are a separate, data, question of order, not of that re-encode.
6. Q6 for any tail used as the new home. T4 left the secondary-CPU and DMA question open, and this pass did not re-test the twelve pointer hits.

B1–B4 add no bytes. They constrain the getter (pass `0x5a11` and `0x5871` through), the codec (keep the captured size; do not consult the availability bit), and the store (the existing `0x5b82` words, not a new key). S1–S6 are emulator mechanism and are not part of the image.
