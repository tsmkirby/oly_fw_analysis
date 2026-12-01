# T22 layout, open questions, conclusion (correction)

Measurements are in `work/out/r2/measure.txt` and `work/out/r2/sites.txt`. Row ids and the incomplete size sketch are in `work/out/r2/inventory.md`. This file does not choose a home.

The section table and the loaded ends used below are the ones run 1 measured and the review confirmed (`work/out/measure.txt` lines 5–28). This pass did not reopen that table. It did re-search `olycompress`: absent in the decoded main and in resource 0106 (`work/out/r2/measure.txt` line 739).

## 1. Capacity of each placement

STATIC. The section-1 figure is the longest stock `ff` run, `[0x6031e910, 0x6031f000)`, 1,776 bytes, all `ff`. The section-4 figure is the longest stock `ff` run, `[0x60a8f088, 0x60a8f800)`, 1,912 bytes, all `ff` (`measure.txt` lines 297, 553, and 659–662). A free byte is a stock `ff` byte that the named CSV does not list. Intervals are half-open.

| Placement | Section-1 run, free bytes | Largest window in that run | Section-4 tail, free bytes | Largest window in that tail |
|---|---:|---|---:|---|
| Overlay alone | 468 | `[0x6031eeb0, 0x6031f000)` 336 | 61 | `[0x60a8f7d5, 0x60a8f800)` 43 |
| 3,617-row archive alone | 114 | `[0x6031efe0, 0x6031f000)` 32 | 62 | `[0x60a8f7d5, 0x60a8f800)` 43 |
| Union of overlay and the 3,617-row archive | 70 | `[0x6031efe0, 0x6031f000)` 32 | 61 | `[0x60a8f7d5, 0x60a8f800)` 43 |
| 3,612-row stage proposal alone | 119 | `[0x6031efe4, 0x6031f000)` 28 | 62 | `[0x60a8f7d5, 0x60a8f800)` 43 |
| Union of overlay and the 3,612-row proposal | 69 | `[0x6031efe4, 0x6031f000)` 28 | 61 | `[0x60a8f7d5, 0x60a8f800)` 43 |

The 468 / 114 / 70 and 61 / 62 / 61 rows are `measure.txt` lines 299, 315, 392, 555, 574, and 614. The clusters are the lines under each of those counts. The 3,612-row figures are the same windows, so the two archives are not given one occupancy.

Run 1's window `[0x6031e900, 0x6031f000)` is 1,792 bytes. The 16 bytes `[0x6031e900, 0x6031e910)` are not `ff`. Free counts on that window are the same 468 / 114 / 70, because a free byte in this table is stock `ff` (`measure.txt` lines 427, 443, and 520).

Those raw counts are not usable space yet.

- **Occupied spans.** The overlay places 1,308 rows in the section-1 run and 1,851 in the section-4 tail. The 3,617-row archive places 1,662 and 1,850. The 3,612-row proposal places 1,657 and 1,850 (`measure.txt` lines 298 and 554). Free bytes are the holes around those rows.
- **Mirror and MODE.** `[0x6031eeb0, 0x6031eef8)` is 72 bytes: the 71-byte mirror and the MODE byte at `0x6031eef7`. Stock is `ff`. The overlay has no row there, so the whole 72 sits inside the overlay’s 336-byte window. The prototype uses that 72 as RAM (`afon_hooks_v14.mjs` lines 66–71). It is not code space under that RAM map. The 3,617-row archive and the 3,612-row proposal each list 70 of the 72 (`measure.txt` lines 653–656): `[0x6031eeb0, 0x6031eee7)` and `[0x6031eee9, 0x6031eef8)`. The two bytes they leave, `[0x6031eee7, 0x6031eee9)`, are inside the mirror. MODE itself is in the archive. After the mirror, the overlay’s window continues as `[0x6031eef8, 0x6031f000)`, 264 bytes. The archives occupy that span except the holes in the union list. The union’s largest window is 32 bytes, or 28 against the 3,612-row proposal.
- **Contiguity.** The union’s 70 section-1 bytes are 15 separate holes. The largest is 32. The next is 16, at `[0x6031e910, 0x6031e920)`. The section-4 union’s 61 bytes are 18 holes, and 43 of them are the suffix. The other 18 bytes are holes of 1 or 2 (`measure.txt` lines 614–632). A body needs a contiguous span, or a branch between spans. The sum is not a span.
- **Branch reach.** T4’s face site is 6 bytes and its `jmp` displacements are computed for a helper at `0x6031e9c0` only (`packaging-c1.md` lines 37–72). That hole is `[0x6031e9c0, 0x6031e9f0)`. All three CSVs propose the same 48 zero bytes there (`measure.txt` lines 721 and 737–738). A different home changes the displacements. Sites whose displaced length is unresolved (the profile getter and setter, the mapped and index getters, both display calls, the editor-copy entry) have not been shown to hold a branch that reaches another section. No 48-byte `ff` window free of the overlay and the 3,617-row archive exists in the section-1 tail, the section-4 tail, or the last `0x800` bytes of section 2 (`measure.txt` lines 670–673).

The same accounting applies to the 3,612-row union. Its largest section-1 window is 28 bytes, at `[0x6031efe4, 0x6031f000)`.

## 2. Where the rows sit against each placement

The two archives and the overlay are alternative contents for the same tails. A native image has one byte per address.

Shared with the 3,617-row archive: 3,214 addresses, 925 of them a different proposed byte. Shared with the 3,612-row proposal: 3,208 addresses, 888 of them a different proposed byte. Z contributes 349 addresses and 182 differing proposals against each (`measure.txt` lines 150–161). The profile immediate is one of those differences: overlays `0x99a1`, both archives `0x9fa1`, changed at `0x60a8f70b` (`sites.txt`).

| Rows | Against the overlay’s own holes | Against either archive |
|---|---|---|
| R2a, R2b, R2c, R1, R3–R6 | Inside the section-1 run, in the 368 Z rows | 349 of 368 addresses are in each archive, 182 with a different byte |
| R10’s eight image rows | Central-edge zeros at `[0x6031e9b8, 0x6031e9c0)`, not Z | The same eight zeros are in both archives. The runtime node overwrites them. The bucket word is RAM |
| R7 helper | The 48-byte hole is already 48 zero rows | Those 48 zeros match both archives byte for byte. No other 48-byte window in the three tails is free of the overlay and the 3,617-row archive |
| R8, R9’s directory fields, R10’s bucket word | No overlay row at the destinations | No archive row at those section-7 fields or at the RAM bucket. Order is Q2 |
| R9’s record | No established home | Neither `0x216` record is shown to be unread. The `0x60320000` copy is outside every loaded section |
| R11, R12, R13, R17 | The hook sites are not overlay rows. Bodies have no home in the remaining windows | The sites are not archive rows either, except where a tail byte is already a feature-block byte. Bodies still need a home |
| R14 | MODE is inside the overlay’s 336-byte window and inside the archive’s wrapper bytes. The copy function is section 7 | A runtime store at `0x6119af02` is the section-7 code case (R24). An image patch is Q4 |
| R15 | The three observe addresses are already overlay bytes in the section-4 tail | They are archive bytes as well. The arm body is extra |
| R16 | 15 rows inside the section-4 image, 14 of them changed. Not counted again in R20 | 13 proposed bytes match both archives. `0x60a8f70b` is `99` against the archives’ `9f` |
| R20 | The rows are the overlay | 2,150 central-edge rows and 701 `new` rows are also 3,617-row addresses; 220 and 522 of those differ. Against the 3,612-row proposal the central-edge overlap is 2,147 (205 differ) and `new` is 698 (500 differ) |
| R21 | Three overlay rows, section 7 | In neither archive |
| R22 | The overlay has 122 rows in the 176-byte gap and none at `0x6017a5fc` | Both archives have 167 changed rows in the gap and the 5-byte prologue. The recorded body is 66 plus 105, not the older 174. See inventory |
| R23 | Not an overlay row. It is the session’s post-boot stores | Has to run from whatever owns the prologue, after the descriptor build and before the first lookup, and has to tolerate a second call. That order is not established on a physical reset |
| R24 | No bytes | Size open |
| B1–B4 | No bytes | No bytes |

T4b does not put the installer in that prologue. On a stock image, under staged bring-up, the descriptor builder ran, then the hook point `0x6017a5fc` executed twice, then the first directory read and walk-1 (`T4b` decision lines 12–20). An installer placed at that point would see that order in that bring-up. The observation itself is the stock instruction, not the archived body.

## 3. What the incomplete sketch does not fit

The sketch in the inventory, with the unsupported I-cache allowance removed, is 862–1,696 bytes, midpoint 1,254. The previous ends, 870 and 1,712, are that sketch plus 8 and 16 bytes of I-cache. Both ranges omit the lifecycle the inventory lists as still unsized. They are not a payload.

Against those ends, as raw lengths of the longest stock `ff` run in each loaded section (`measure.txt` lines 660–668):

| Section | Longest `ff` run | Length | Word2 |
|---|---|---:|---|
| 2, interior | `[0x605f85ac, 0x605f8638)` | 140 | 0 |
| 3 | `[0x6081fe00, 0x60820000)` | 512 | 0 |
| 5 | `[0x60adb5a0, 0x60adb800)` | 608 | 0 |
| 6 | `[0x60f49580, 0x60f49800)` | 640 | 1 |
| 7 | `[0x6164afcc, 0x6164b000)` | 52 | 1 |
| 8 | `[0x617e45e0, 0x617e4800)` | 544 | 0 |
| 9 | `[0x619a966c, 0x619a9800)` | 404 | 0 |
| 10 | `[0x61aa42f0, 0x61aa4800)` | 1,296 | 0 |

No run in that list is 1,712 bytes or 1,696 bytes. The longest is section 10 at 1,296, which is less than the high end. Section 5 at 608 is less than the low end of 870 and less than 862. Section 6 at 640 is also less than the low end, and its word2 is 1. Section 10’s 1,296 is greater than 870 and greater than 862. That is a comparison of two numbers. The references in that tail were not checked, so the 1,296 is not established free space, and the sketch is missing the lifecycle above, so a greater raw length does not establish a fit.

The holes that remain after a placement are smaller than the helper. The union’s largest section-1 window is 32 bytes. The section-4 suffix is 43 bytes. The helper is 48 counted bytes.

The overlay as drawn does occupy its own 3,262 rows, ending at the same section-4 address `0x60a8f7d4` the archives use, with the 43-byte suffix left. That is an occupancy. It is not a reconciled layout: the archives propose other bytes at 925 or 888 of the same addresses, and the hook, codec, helper, and publication bodies are not in those rows.

## 4. Other regions, not chosen

Each line is a measured run or a documented region. None is selected. Q6 (another CPU or DMA, alignment, reserved state) stays open for every `ff` run. Agreement between the CSVs does not close ownership.

| Region | Measured | Risk already on the record |
|---|---|---|
| Section-4 suffix `[0x60a8f7d5, 0x60a8f800)` | 43, free of all three CSVs | Smaller than the helper. Q6 |
| Section-1 union holes | 70 bytes, largest 32, against the 3,617-row archive; 69 and 28 against the 3,612-row proposal | Not one span. Q6 |
| Overlay’s `[0x6031eeb0, 0x6031f000)` | 336 bytes with no overlay row. The first 72 are the mirror and MODE | The archives program 70 of those 72. Giving the rest up drops archive wrapper bytes. Q6 |
| Section-3 tail | 512 | End padding. References not checked |
| Section-5 tail | 608 | Below the sketch’s low end. References not checked |
| Section-6 tail | 640 | Below the sketch’s low end. Word2 is 1, so Q4 applies |
| Section-8 tail | 544 | Below the low end. References not checked |
| Section-9 tail | 404 | Below the low end. References not checked |
| Section-10 tail | 1,296 | Below the high end. Above the low end as a raw length only. References not checked. Word2 is 0 |
| Section-2 interior | 140 | Between live code. Not shown to be unused |
| Unloaded gap `[0x6031f000, 0x603ba800)`, including `0x60320000` for 10,008 `ff` | not a loaded section | T4’s standard does not treat it as owned space. The binding copy is S4 |
| Bank-7 settings tail | 27,547 live bytes, end `0x62959b65` (T20) | Settings RAM. Q7 stays (a). Not executable flash |

## 5. Open questions

### Q1. Binding

STATIC. The array at `0x615c540c` has two records whose first word is `0x216`: index 62 at `0x615c59dc` and index 151 at `0x615c6234`. The 24 bytes match. No image word equals either address. The directory base `0x615cc934` occurs at `0x6124f4f8`, `0x6124f579`, and `0x6124f650` (`measure.txt` lines 675–681). Those are the three walkers T4 and T4b named. The array base occurs once, at `0x615cc938`.

INFERRED. An indexed reader can reach either record with no literal pointer to it. A first-match walk returns index 62 and can still read index 151’s bytes while scanning for another id. T4’s coverage gaps that this pass does not close: boot, walks 2 and 3, a scan past index 151, page 28, and the distinct page-25 and page-26 editors (`T4` decision lines 22–26; `packaging-c1.md` lines 9–29). T4b adds that the AF target selection screen and AF Target Mode Settings were not entered, that walks 2 and 3 never ran, and that the multiply-by-24 search left the remaining sites untied (`T4b` decision lines 22–41). Reuse of either record stays a hypothesis. The prototype’s 10,008-byte copy is not a loaded section.

What would close it. Static: every walk and every indexed reader, including the multiply-by-24 sites T4b left untied, and a scan that can pass index 151. Emulator: a watch from reset that covers boot, walks 2 and 3, page 28, the page-25 and page-26 editors, the AF target selection screen, and AF Target Mode Settings. T4b already showed that the emulator’s staged bring-up is not physical reset order. “No reader” on a camera is hardware, or a static proof that names every reader.

### Q2. Order, per consumer

T4b, stock image, staged bring-up: `0x6040476d`, then `FUN_60405865` and its bucket writes, then two executions of the hook point `0x6017a5fc`, then the first directory read and walk-1 (`T4b` decision lines 12–20). Physical reset order is not established. Those two executions are the stock instruction. They are not the 66-byte ENSURE, the 105-byte IRQ installer, or the older 174-byte body.

The consumers are not one ordering problem.

- **Menu node and directory.** The builder clears the 128 buckets and then walks the ROM descriptors (`packaging.md` lines 92–100). A node at bucket `0x62a84b2c` has to be linked after that clear and before the first lookup. The directory word has to be stored before the first walk. The evidence that would establish it is a watch, from physical reset, of `FUN_60405865`, the hook point, the first read of `0x62a84b2c`, and the first directory read, for each of those consumers. The emulator can repeat the staged order. The physical order is hardware.
- **Settings registry, only if a new key is proposed.** T20 correction 4: a runtime slot can be cleared by a later rebuild, bank-7 default lookup for a key absent from ROM was not tested, and a hook store needs a save trigger. T4b orders the hook point against the menu descriptor build, not against `FUN_6006229b` (`T20` decision lines 38–40). The evidence is a static trace of rebuild versus the hook, then an emulator trial of a key that is not in ROM. That trial is not required for the existing key.
- **Existing key `0x5b82`.** The thirteen-word RAM store through `0x60063431` is R19. The stock settings save is a separate consumer. T15 observed a menu save persisting the unnamed words in the emulator. The hook does not replace that save. The evidence that the native store meets the save is the setter running before the stock save, which the prototype does, and a confirmation that the save’s image still contains those words. Export does not (B3). Hardware would be the camera’s save. This pass does not treat the emulator observation as a native routine that has been placed.

Repeat-call safety sits on the same question. The hook point ran twice in T4b’s bring-up. ENSURE reuses its mutex and the IRQ installer has an installed marker, in the recorded body. The AF-ON pointer, directory, and bucket stores need the same property. Their extra bytes are not separated here.

### Q3. Face helper

The 48-byte body is counted. Its candidate home is occupied by 48 identical zero bytes in the overlay and in both archives. The union leaves no 48-byte window in the three tails. This pass does not name a new home.

### Q4. Section 7

STATIC. Section 6 and section 7 have word2 1. The other eight word2 values are 0 (run 1 `measure.txt` lines 6–16, confirmed in review). No `olycompress` sequence in either decoded input (`work/out/r2/measure.txt` line 739). The three call-site bytes and the face walker are in section 7. The editor-copy function `0x6119af02` is in section 7 as well. R8’s fields are section 7 data, not an instruction patch.

T4, unchanged: the upper loader copies `end − dest` with mode `0x10200` and does not read word2. The listed upper flash-read body does not sum the copy. Callees below that listing were not fully walked. T4b’s capped walk found no listed sum or inflate and left CRC-style checks, hardware processing, and unlisted edges open. The contradiction with stage-0 Finding 2 stays open. This pass did not walk the callees again.

What would close it, and what would not. Static: finish the callee walk far enough to see every byte the mode-`0x10200` path writes, and say whether any of them is a transform or a check. That can still miss a hardware unit. Emulator: the emulated loader only. A modified section-7 byte that survives boot would establish that probe’s outcome. It would leave the general loader and any re-encode requirement open. Physical order of the copy against the first use of those bytes is the same open question. This pass does not run that probe.

## 6. Conclusion

INFERRED. The overlay and the two archived placements conflict as drawn. They are different proposed bytes for one set of tails: 925 differences against the 3,617-row CSV and 888 against the 3,612-row CSV, including `0x60a8f70b` and 182 Z bytes. A reconciled native layout is not established.

This pass does not decide which proposed byte is kept, where the unsized bodies go, or whether any other tail is free. Before a native image could be built, the open items are the ones in section 5 plus a home for the helper and the bodies. The incomplete sketch’s high end does not fit any single listed tail: 1,296 is less than 1,712, and it is still less than 1,696 with the I-cache allowance removed. The section-5 tail of 608 does not hold the low end of 870, or 862. The holes left by the union do not hold the 48-byte helper. Those comparisons do not by themselves choose a tail, and they do not close the layout, because the sketch is missing lifecycle code and the tails’ ownership is not shown.

B1–B4 add no bytes. They keep `0x5a11` and `0x5871` as pass-through, keep the captured size, and keep the record in the existing `0x5b82` words. S1, S2, S4, S6, and the scaffolding half of S3 and S5 are not image bytes. The behaviour taken out of S3 and S5 is in R13, R14, R15, R18, and R19, and its code size is part of what is still open.
