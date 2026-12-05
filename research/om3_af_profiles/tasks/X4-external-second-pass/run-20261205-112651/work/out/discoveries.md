# X4 discoveries

Evidence levels are the brief's E0–E6 for external claims. They are the author's reports unless the text says this audit re-ran something. Nothing here was built or executed. Addresses below are the projects' own. Our E147 addresses are cited only as the comparison already recorded in T26 and in the X1–X3 decisions.

## X4-D01 — The OMKit loader is E148 1.1 only

- **Project and path:** `necrostaz/omkit@cc55893:README.md#L14`, `src/stub/platform/om5m2/fw1100/spec.json#L2`, `src/stub/platform/om5m2/fw1100/gen.py#L1`, `gen.py#L27`.
- **Camera and firmware:** OM-5 Mark II, E148, firmware 1.1. The supported-camera table has that one row. `spec.json` sets `"model": "E148"`.
- **What was found:** The loader is not model-agnostic and it does not support E147. The platform tree has a single directory, `om5m2/fw1100`. `gen(site, name)` can place the same body on another hook site. The symbols it emits (task API, file API, section-ready word, load buffer, entry, trampoline, flag) stay the E148 constants in `SYMBOLS`. The model string stays `"E148"`.
- **How it works:** One patch of stock E148 1.1. After that, `C:\OMKIT\CORE.BIN` is read at boot. There is no second model table.
- **Source:** `gen.py`, `spec.json`, `README.md`.
- **Evidence:** E1 for the model string, the symbol table, and the single platform directory. E0 for any reading that would treat `gen()` as a multi-body generator. The function's own comment says the variant is another hook site for the same loader.
- **Limitations:** A future commit could add a platform. This pin has not.
- **Relation to our research:** Different from the E147 section-10 route (T26). Same manufacturer and the same analysis base family are not a reason to copy the addresses. X2 left this repo on the fetch list (`X2` `to-fetch.md`). This pin closes that fetch.
- **Transfer class:** NOT APPLICABLE as an E147 loader. ARCHITECTURALLY RELEVANT as the shape of a one-hook card loader on a Mark II body.
- **Verification still needed:** None to decide that this pin has no E147 target.
- **Recommended action:** Do not port `stub.s` or `spec.json` onto the OM-3. Do not spend a task hunting an E147 OMKit target in this commit.

## X4-D02 — Where the loader places code, and how it enters it

- **Project and path:** `necrostaz/omkit@cc55893:docs/platform/om5m2/fw1100/patch.md#L27`, `#L47`, `#L74`, `#L82`; `src/stub/platform/om5m2/fw1100/stub.s#L1`.
- **Camera and firmware:** E148 1.1.
- **What was found:** The in-image patch is a 5-byte hook plus two caves that are already inside loaded sections. The payload that runs is a card file copied into a DRAM gap, not a raised section end.
- **How it works:**
  - Hook site `FastEndCb` at `0x601b1362` in section 1. Stock bytes `cf 20 f8 fe fc` (`movm [a2],(sp)`; `add -4,sp`) become `jmp 0x605af4c0`. The two displaced instructions sit in one 16-byte line.
  - Trampoline `0x605af4c0` (42 bytes) and hook body `0x605af510` (312 bytes) occupy `0xff` filler in the tail of section 2, `0x605af4c0..0x605af800`. The notes say this range is loaded, has no inbound literal or branch, and is inside the DbgSup window, so it is executed and read, never written.
  - Flag word `omk_done` at `0x615ee7c0` in the tail of section 9, stored as 0. Section 9 is reloaded from flash each power-on, so the flag starts at 0.
  - The hook only calls `acre_Task` (name `OMK_LOAD`, priority 66, 2 KiB kernel stack) and returns. The task waits until `0xa26e2698` equals `0x3ff` (up to 30 s), sets the flag, skips when OK (key 4) is held, and `fread`s up to 3 MiB of `C:\OMKIT\CORE.BIN` into `0xa345a000`.
  - The header is 16 bytes: magic `OMKC`, body length, word sum, ABI 1. Entry is `calls 0x6345a010`, the cached view of the body. `core` switches to its own stack and does not return.
- **Source:** `patch.md`, `stub.s`, `spec.json` symbols `OMK_BUF` and `OMK_ENTRY`.
- **Evidence:** E1 for the addresses and the control flow as written in the stub description and `patch.md`. The card buffer is described as the uncached view of a free gap in the resource-record slot (`docs/platform/om5m2/memory.md#L24`).
- **Limitations:** The gap is a DRAM hole in the resource slot on E148, measured by that project. It is not the file gap past an E147 section end. The hook body does not raise any section-end immediate.
- **Relation to our research:** Partial with T26 only at the level of "a few hundred bytes of `0xff` inside an already loaded tail can hold a trampoline". T22 and T23 already found the loaded tails too small for the AF-ON payload. OMKit's answer to a multi-megabyte payload is the card file, not a larger section. Our leading route remains the section-10 end raise.
- **Transfer class:** ARCHITECTURALLY RELEVANT for "hook in a loaded tail, payload elsewhere". NOT APPLICABLE as a placement for the AF-ON payload: the buffer address, the entry, and the section tails are E148.
- **Verification still needed:** None on E148 for this audit. Our section-10 probe is unchanged.
- **Recommended action:** Keep the section-10 route. If a card-file design is ever considered, it is a different package, with its own ready-bit wait and its own gap test, and this pin does not supply the E147 addresses for it.

## X4-D03 — Cache and coherency rules the loader depends on

- **Project and path:** `necrostaz/omkit@cc55893:docs/platform/om5m2/hardware.md#L67`, `#L79`, `#L95`; `docs/platform/om5m2/memory.md#L96`.
- **Camera and firmware:** E148 1.1, stated as properties of that camera's MN103 cores. The line sizes that are assumptions are marked as assumptions in the source.
- **What was found:** The rules Caduceus cites (uncached writes, the 16-byte line, no run-time I-cache invalidate) are written out here, with the failures that produced them.
- **How it works:**
  - Each DRAM byte has a cached address `0x6…` / `0x7…` and an uncached alias `+0x40000000`.
  - L1 data cache: 8 KiB per CPU, 2 ways × 256 lines × 16 bytes, write-back, not coherent between CPUs. The 16-byte data line is taken from the cache-maintenance loops. Write-back is an assumption from the control bits, tied to a camera failure.
  - L1 instruction cache is present. Its size is unknown. OMKit assumes a 16-byte line. The firmware writes `0x8070` to invalidate it at startup and, on their reading, never at run time.
  - A second-level cache is present. Its line is "probably 64 bytes", an assumption.
  - Cached and uncached writes that share a line corrupt each other. One `core` build put a cached stack on the same lines as the uncached module arena. Dirty write-back overwrote module code and the camera reboot-looped. The fix is a 4 KiB gap between the cached image and the uncached arena, and 64-byte alignment for module images.
  - Data used by hooks on another CPU goes through the uncached alias. After an uncached write, that CPU may still hold the old line. Either do not read it cached, or invalidate.
  - Code loaded through the uncached alias may be executed at the cached address when that memory has not been executed or read cached in this power-on. `core` itself is loaded that way. Memory that already ran as code is not reused for new code in the same power-on, because there is no run-time I-cache invalidate.
  - An in-place hook is a 5-byte `jmp` that does not cross a 16-byte line, so a CPU sees the old instruction or the new one. The first byte is written last, under the firmware lock. CPUs 1 and 2 are not stopped. The notes call that a residual risk.
  - DbgSup (`0x99700000`) raises NMI on a cached write inside `0x60000200..0x60cbe7ff` on this firmware. The same word written uncached does not trap. A cached write outside that window, in a later section, is reported to work.
- **Source:** `hardware.md` section 4 and section 5, `memory.md` rules 2–5.
- **Evidence:** E1 for the rules as written. E5, maintainer's account, for the two camera failures they name: the shared-line reboot loop, and the cached-write NMI inside the DbgSup window. Scope is one OM-5 Mark II on 1.1. The I-cache line size and the L2 line size are their assumptions (E0 for those two numbers). Not E6.
- **Limitations:** The DbgSup window ends at `0x60cbe7ff` on E148 1.1. That end is the end of their section 6, not a number to copy onto E147 section 10. The 16-byte I-cache line is assumed.
- **Relation to our research:** Partial with T26. Our probe should keep working state out of the loaded image, write any in-image hook through the uncached alias, keep a hook inside one 16-byte line, and not assume the emulator models this cache. X2-D02 already recorded the E148 cached-write reset from Caduceus's secondary notes. This is the primary write-up.
- **Transfer class:** ARCHITECTURALLY RELEVANT for the coherency rules. NOT APPLICABLE as E147 addresses or as a measured DbgSup window on the OM-3.
- **Verification still needed:** On our image, the DbgSup window and the I-cache line are still our own measurements if a probe depends on them. T26 did not close them.
- **Recommended action:** Carry the rules into the section-10 probe design as constraints. Do not copy the E148 window end.

## X4-D04 — How the loader was tested, and what that says about T26

- **Project and path:** `necrostaz/omkit@cc55893:docs/platform/om5m2/fw1100/patch.md#L146`, `#L166`; `docs/platform/om5m2/memory.md#L35`.
- **Camera and firmware:** E148 1.1. The install tool accepts one official file by SHA-256 and writes `DCOLYMP\E1489999.BIN`. The notes give the result hash `548098cd3d62a534360bb9a5385e20e0c79f6d2f477f97ad20c92a3f5c8f990c` as the file installed since 2026-10-30. This audit did not recompute it.
- **What was found:** Testing is split into an emulator suite that does not run `FastEndCb`, and a maintainer camera log from 2026-10-30 onward.
- **How it works:** The emulator section lists good file, missing file, bad magic, sum, ABI, length, OK held, late sections, late card, and exhausted retries, plus start, shooting, and playback. The same paragraph says the emulator does not run `FastEndCb`, so the body was hooked on another site for those runs. The camera section says `core` starts on every full power-on, 1.4–1.7 s after it; without `OMKIT` the camera is stock; a card update from the patched firmware works; a cancelled lever off-on does not reload; light sleep keeps `core`; deep sleep boots again and reloads; Wi-Fi and USB start paths are not verified. The resource gap was filled with a pattern and compared 76 times during a shooting session (3.06 MiB, 0 differences). Not in that test: Pro Capture, Live ND, high-resolution shot, focus bracketing, Wi-Fi, USB, HDMI, sleep.
- **Source:** `patch.md` sections 6 and 7, `memory.md` section 2.
- **Evidence:** E0 for the emulator pass list. The source itself says the real hook site was not the one the emulator ran, so this audit does not grade those runs as E4. E5 for the camera bullets, scoped to the maintainer's write-up of one OM-5 Mark II on 1.1 since 2026-10-30, including the named result hash. E5 for the 76-compare gap test, with the uncovered modes above. Not E6. A release ZIP is not this evidence. The repo ships no firmware image.
- **Limitations:** One author, one body. Recovery is "install official 1.1 again", which rewrites main. That is their procedure, not an OM-3 result. The gap test is not a measurement of an E147 section file gap.
- **Relation to our research:** Confirms the X2 disposition that this loader is not a substitute for raising section 10's end at `0x60045ecb` into the gap below `0x61aad000`. T22 and T23 found the existing loaded tails short of the AF-ON budget. OMKit's tails hold a 312-byte body, which matches that size fact rather than relieving it. Their camera time does not measure DMA, CPU 2, the region registers, or the E147 updater pre-check.
- **Transfer class:** ARCHITECTURALLY RELEVANT as a worked example of a ready-bit wait, an OK bypass, and a pattern test of a DRAM gap. NOT APPLICABLE as acceptance of the section-10 route.
- **Verification still needed:** The T26 camera unknowns, on the OM-3.
- **Recommended action:** Leave the section-10 route in place. Do not cite the E148 log as a pass for an E147 image.

## X4-D05 — OMKit's picture-mode column reuses stock UI data

- **Project and path:** `necrostaz/omkit@cc55893:docs/platform/om5m2/ui.md#L11`, `#L40`, `#L72`; `docs/platform/om5m2/picture-modes.md#L26`.
- **Camera and firmware:** E148 1.1. Setting ids in `ui.md` are that firmware's. CPU addresses for these objects are deferred by the page to `fw1100/imaging.md`, which this audit did not open.
- **What was found:** OMKit does not add a menu page. It changes words the stock picture-mode screen already reads, and it shows virtual modes 54–59 while the stored picture mode stays Natural (raw 111 is not used as the profile).
- **How it works:** The GUI reads settings only through one method table (read at +8, write at +0 and +4, count at +24, value-by-index at +28, default at +152). Replacing those words separates what the UI shows from what is stored. The picture-mode column is an item list chosen by a jump table on the mode number. Colour profiles use items such as 5374 (Color/Vivid) and 5375 (tone curve). Up and down move the cursor. Dials change the item. OK leaves the screen and writes the current mode to setting 2149. Drawing stays in the firmware, including the Color Creator order borrowed for the graphic editors. The film look occupies a stock mode slot (i-Enhance by default) and steps presets from card files.
- **Source:** `ui.md`, `picture-modes.md`. The module sources (`src/modules/creatprf`, `src/modules/filmlook`) were not line-audited. The mechanism above is the project's own description.
- **Evidence:** E1 for the mechanism as written. Their emulator basis is their label on the state table and the item list. E5, same maintainer account as X4-D04, for "measured on the camera" on the virtual-mode sentence in `picture-modes.md`. Scope is the picture-mode screen on that E148, not a full menu walk.
- **Limitations:** No page-27 analogue, no chooser title, no face-table key. Setting ids are not E147 ids. Commit is the stock OK path of that screen.
- **Relation to our research:** Partial with T31 and T32 only as "reuse a stock editor surface and retarget the value it reads". Our Position Link row is a new page-27 row and a stock chooser. Their column is the picture-mode screen. Different component.
- **Transfer class:** ARCHITECTURALLY RELEVANT. NOT APPLICABLE as a patch for the E147 menu tables.
- **Verification still needed:** None for v29. The E148 item numbers are not inputs to the harness.
- **Recommended action:** Do not import the column or the virtual-mode ids. The reuse pattern is already the one T3 and T31 use on E147.

## X4-D06 — ghidra-mn103 adds a Panasonic call-frame model our module does not have

- **Project and path:** `nsud-dev/ghidra-mn103@3d67131:README.md#L11`, `#L76`, `#L118`, `#L220`, `#L238`; `MN103/data/languages/mn103.ldefs#L10`; `MN103/data/languages/mn103.slaspec#L4144`; `MN103/ghidra_scripts/MN103FixCallFrames.java#L1`; `MN103/ghidra_scripts/MN103SectionBlocks.java#L1`.
- **Camera and firmware:** Module language `MN103:LE:32:AM33-2`, one language for the family. Decompile and decode counts are reported on an E-M5 Mark III main block. Import base `0x60021020`.
- **What was found:** Relative to our installed module (`ref/tooling/Ghidra-Rare/community/MN10300`, notes in `ref/tooling/MN10300-NOTES.md`, pin `32d7ce4` of aleph-void `ghidra-rare`), one capability is new, and several of theirs are not.
- **How it works:** A Panasonic `call label,[regs],imm` stores the callee's saved registers and frame size in the instruction. This module writes that size into a flowing context (`ctx_regs`, `ctx_frame`, `ctx_entry`) at the call target and decodes the entry as the callee's frame (`mn103.slaspec` around the `call` constructors at lines 4144–4145). `MN103FixCallFrames` reapplies that context when the callee was disassembled first, and for a function with no direct call it takes the frame from an agreeing `ret`/`retf`. A second compiler spec, `ptrregs`, places pointer arguments in a0 and a1. The default spec still numbers d0, d1, a0, a1 in that fixed order, which the README says mis-orders `memcpy` until the signature is fixed.
- **What is not new:** Our module already has three languages (`mn10300:LE:32:mn10300`, `:am33`, `:default` for AM33-2 with FPU), `setlb` loop context, ELF loading, relocations, and DWARF. Its AM33-2 compiler spec is the GCC convention: first two words in d0 and d1, the rest on the stack, pointers returned in a0 (`mn103.cspec` header). Its README still says there is no authenticated firmware corpus. Its semantics were rewritten from the MN1030 manual and from GCC C tests, after an earlier GPL simulator draft was removed. This module generates SLEIGH from the binutils 2.42 opcode table and follows the GDB simulator, with listed disagreements. It has no ELF loader. Its FPU ops are modelled and, by the README, untested. Our module's FPU forms were exercised by the GCC C runs it describes. `MN103SectionBlocks` splits a main image on a `BCS\0` section table and adds the `0xa0000000` view. The script names E-M5 III, OM-5, and E-M1 III. It does not name E147, and this audit did not search our image for that tag.
- **Quality claims, as the README states them:** 14,086,364 instructions in a 25 MB E-M5 III block match objdump 2.42, plus 3,164,334 instructions from 5 MB of random bytes. 4,489 single instructions versus the GDB simulator: 4,250 agree, 239 differ, list in `validation/difftest/result-sim-vs-ghidra.txt`. 62 hand cases. 40 functions decompile with no `unaff_*`, and `in_*` counts go 29, then 15, then 0 after `MN103InferParams` (already 0 at the second step with `ptrregs`). This audit did not run those checks and did not audit the diff file line by line.
- **Evidence:** E2 for the presence of the spec, the scripts, and the tests in the tree. E0 for the numeric quality claims. They are the maintainer's report of runs. E1 for the call-constructor context writes and for the GCC-versus-Panasonic difference against our `mn103.cspec`, which this audit read.
- **Limitations:** GPL-3.0-or-later covers the whole module, including scripts. It cannot be merged into Ghidra-Rare. Functions with two entry points decompile correctly only from the second, on their account. `udf00` / `udf01` are a guessed 32-bit multiply. Most DSP and system ops stay named pseudo-ops. Our MN10300 notes already warn that the GCC ABI is not established for OM-3.
- **Relation to our research:** New for the decompiler, not for AF-ON. It does not identify a menu, a button path, a setting, or a section-10 byte. Our smoke test (787/787 bytes, three routines) stays the evidence that the installed module loads our image.
- **Transfer class:** ADAPTABLE WITH LIMITED CHANGES for the idea of a callee-side frame context, if someone reimplements it without copying this tree. NOT APPLICABLE as a drop-in replacement of the installed module. The section-split script is RESEARCH LEAD ONLY until the `BCS\0` tag is checked on E147.
- **Verification still needed:** A separate, licence-clean experiment if the frame model is wanted on our project. Not part of v29.
- **Recommended action:** Keep Ghidra-Rare for our image. Do not copy this repository. Do not treat the decompile counts as a reason to reopen finished static tasks.

## X4-D07 — On one OM-3, unloaded gap RAM did not hold the file's `0xff`

- **Project and path:** `fernandezk26/camera-stuff@47903fd:research/NOTES.md#L678`, `#L723`, `#L795`, `#L815`. The same sentence is in `androidfanman/caduceus-om3@e08b9f6:research/NOTES.md#L805`. The fork commit `47903fd` does not edit that notebook.
- **Camera and firmware:** OM-3, E147, firmware 1.1, the owner's camera, 2026-11-07. Packages named by truncated hash: GX1 `0c936df9…`, GX2 `3e154b3c…`. Restored afterward to v0.22 (`f53950c9…` in the GX2 note).
- **What was found:** The file gaps between a loaded section end and the next section are `0xff` on disk and are not what RAM contains until a loader end word moves. nsud's citation of this claim matches these paragraphs.
- **How it works:** The notebook's static map: loader `0x60045ed5` copies each section from table `0x60029b28`, with the end immediate from the jump table at `0x60045e6c`. Inter-section file gaps are all `0xff` and are not copied. Listed sizes include section 6 at 1,005,568 bytes. Section 10 is called out separately: `0x61aa4800..0x62020fe0` holds data at `0x61aad000..0x61aaddc0`, referenced from boot code `0x600211d8`, and the note says to leave section 10 alone. An emulator probe wrote sentinel `0xA5` over every gap and saw no writes during boot, half-press, editor, INFO, playback, and menus. The notebook says the emulator maps the whole image, so it hides an unloaded gap. A slider build that placed code at `0x60133000`, in an `0xff` run the loader does not copy, is marked "must not be flashed".
- **Camera runs they report:**
  - GX1. Section 6 end `0x60f49800` moved to `0x60f4a800` by the immediate at `0x60045e9c` (+4 KiB). `OM3MOD/GAPTEST.BIN` was written, so the new bytes ran. Last boot: 45 passes, 0 of 888 pattern words bad, `changed` 0 on every gap sum. Sums: s2 `0x987fd2e7`, s3 `0xe7b8a684`, s4 `0xc8fe8d3e`, s5 `0xa7c6315f`, s6 from `0x60f4a800` `0x1910c2dc`, s7 `0x5efa3ee0`, s8 `0x3507ab67`, s9 `0xb0d61cec`. An all-`0xff` gap would sum to the negation of the word count (s2 `0xfffef800` and so on). None of the sums match. Photos (JPEG and ORF), one video, and Wi-Fi were in that session. USB and Bluetooth-only are not reported.
  - GX2. Same end moved to `0x60f59800` (+64 KiB). Pattern of 16,248 words intact after photos and a video. One pass on that boot, so no new `changed` series. The s2 sum was `0xa13fc1e6`, different from GX1. The note's conclusion: unloaded RAM holds whatever was left there.
- **Source:** `research/NOTES.md`. `docs/FILM_SIMULATION_ROADMAP.md` lines 16 and 94–95 repeat the 4 KiB and 64 KiB claims in shorter form.
- **Evidence:** E5 for GX1 and GX2 as the owner's lab notebook of one OM-3 on 2026-11-07, with the card files and the sums written above. E1 for the static sentence that the file gaps are `0xff` and that section 10's referenced data starts at `0x61aad000`. The emulator sentinel run is their report. This audit did not re-run it, so it is not graded E4 here. Not E6. The sums do not include a section-10 gap.
- **Limitations:** Section 6 only, for the "moved end is loaded" result. Section 10 was excluded on purpose. The two s2 sums show leftover contents, not a stable pattern, and they do not identify who last wrote that RAM. DMA and CPU 2 are not in the coverage list. The notebook is upstream Caduceus OM-3 text carried by this fork.
- **Relation to our research:** Directly the T26 question, and it matches the route rather than replacing it. Our end immediate is `0x60045ecb` on section 10, kept below `0x61aad000`. Their "leave s10 alone" line is the same bound: referenced data at `0x61aad000`. Their new fact is the negative one X3 had only as nsud's citation: RAM in an unloaded gap on this OM-3 was not a copy of the file's `0xff`, for gaps s2–s9. The emulator's full-image map is why a lab can show `0xff` there when the camera does not. After the end word moves, section 6's file bytes did load, on their report. That is the same technique class as T26, on a different section, and X1 already treated the section-6 probes as precedent for "a raised end is loaded".
- **Transfer class:** ARCHITECTURALLY RELEVANT for the probe constraints. NOT APPLICABLE as a measurement of the section-10 gap, and not a pass for DMA, CPU 2, the region writes, or the updater.
- **Verification still needed:** The section-10 probe T26 already names. The s2–s9 sums do not stand in for it.
- **Recommended action:** When the probe is drawn, do not sample stock RAM in the gap and expect the file's `0xff`. Treat a full-image emulator map of that gap as unloaded. Keep the new end below `0x61aad000`. Keep the section-6 results as precedent for section 6 only.

## X4-D08 — tadejs/caduceus-om5 at this pin is E-P7 menu and settings work

- **Project and path:** `tadejs/caduceus-om5@825f8e6:README.md#L5`, `#L37`, `#L52`; `docs/FIRMWARE_GUIDE.md#L153`, `#L208`, `#L214`, `#L272`; `docs/BUTTONS.md#L7`, `#L93`, `#L146`; `docs/BODIES.md#L15`; `CHANGELOG.md#L12`.
- **Camera and firmware:** PEN E-P7, firmware 1.1. Install name `E1429999.BIN`. The guide's settings and UI addresses are that image. OM-5 is a one-line "quick check" in `BODIES.md`, with no port in this pin. xulfr/caduceus-om5 (X2) is the later OM-5 II tree. This pin does not contain those OM-5 II notes.
- **What was found:** Beyond X2, this tree is the E-P7 implementation detail: a stock colour wheel grown by an axis byte, button-function lists widened in place, and a statement that Caduceus adds no settings.
- **How it works:**
  - Settings. Sid table `0x604d6c14` maps sid 0..1768 to a property key and an index. The GUI facade is a singleton at `0x607f9062` with vtable `0x60acb0dc` (SetValue, GetValue, GetDefault). Validators are 1,333 records of 20 bytes at `0x604cc98c`. New menu values are a new list pointer and a new count on an existing record. Menus, Live Control, and the SCP each have their own value-to-label lists.
  - Persistence. The guide says Caduceus never adds settings. State lives in a heap block and in card files. Stock settings remain the camera's. An earlier boot clamp of the aspect value was removed so the stock store keeps it.
  - Pages and rows. An axis byte in the heap selects Film, Saturation, Hue, Light, and Extras. INFO on the parent record steps the axis. The facade answers from the heap when the axis is not Saturation. Labels can change from kind 4 (string id) to kind 5 (a `char*`). Button functions are sids whose value is a function code. Widening sids 47/48/49 and arrow sids 51/53 is a data edit of the validator lists (10 edits, 100 bytes, section 2). The Button Function screen already contained the arrow rows. A filter hid them. v0.29's changelog says the menu now shows Right Fn and the down-arrow row, and that REC and Fn gain AF Home and other existing codes.
- **Source:** `FIRMWARE_GUIDE.md`, `BUTTONS.md`, `README.md`, `CHANGELOG.md`.
- **Evidence:** E1 for the addresses and the data-edit description. The changelog and the README mark the v0.29 button rows and the wheel as camera-tested on an E-P7. That is E5 as their release claim, scoped to the behaviours the changelog lists, one body line, not an independent log with hashes in the files read here. The emulator checks in `BUTTONS.md` are their verifier. Not re-run, so not E3 or E4 in this audit.
- **Limitations:** E-P7 only. The guide says the emulator does not run the screen stack, so key routing was a camera question. Up and left arrows still have no validator record. None of the structures is the E147 page-27 action table or the face table behind the chooser title.
- **Relation to our research:** Partial with T31, T32, and T36 as another project that reuses stock rows and stock editors. Different from the Position Link row and from the `0x0cac` face key. No overlap with codec v4 or `0x5b82`.
- **Transfer class:** ARCHITECTURALLY RELEVANT for "widen a stock list" and "do not invent a setting id". NOT APPLICABLE as addresses or as a chooser-title fix.
- **Verification still needed:** None on E147. These sites are the wrong image.
- **Recommended action:** Do not shorten the v29 menu sessions from this guide. Do not copy the E-P7 list bytes.

## X4-D09 — The E-P7 card loader and the AF-selector fix are not our AF-ON

- **Project and path:** `tadejs/caduceus-om5@825f8e6:docs/FIRMWARE_GUIDE.md#L496`, `#L532`; `docs/SD_BUNDLES_V2.md#L1`; `docs/ASPECT.md#L200`, `#L252`; `docs/OMC_FEATURES.md#L47`; `README.md#L49`.
- **Camera and firmware:** E-P7 1.1.
- **What was found:** Two AF-adjacent results, and a look-file loader that crashed when it stored into section RAM. Neither is quick move, the position link, portrait banks, or AF-ON.
- **How it works:**
  - Loader. Looks load from a card file on the first shutter half-press, after a gate, once per power-on. The v2 loader stored a flag into section-3 RAM and the camera restarted on that half-press. The guide's lesson is to keep state out of the loaded image. The crash note's proposed store is `.bss` halfword `0x622cbcc2`. The hook rules in the guide: retarget a `call`, or a `jmp` that replays the displaced instructions; no absolute store into `0x60020020..0x6191ffe0`; a hook calls only its own section or an earlier-loaded one. The guide's OM-3 lesson, cited from `OM3_NOTES.md`, is a section-2 hook that called section-8 code before that section was loaded.
  - AF Home. It is an existing function code. The button patch puts it on REC and Fn. `OMC_FEATURES.md` names code 3340 and the stock Set Home screen. This does not create an AF-ON profile.
  - AF target selector. On XPan and 21:9 (aspect ids 6 and 7), `AF_Target_Actuator` setup looked the aspect up in 6-entry lists that had no 6/7. The mask pointer and style were left unwritten, and the selector crashed. The fix maps 6/7 to the 16:9 entry for those lookups, and the same idea for grid size, tracking, face geometry, and metering. `ASPECT.md` records a camera check: selector to each corner, no crash, grid 11×9, single AF, C-AF+TR, face/eye, and the aspect surviving power-off. The composition grid was not fixed. The crash mechanism itself is marked as inference.
- **Source:** the files above. `docs/SD_V2_CRASH.md` is the crash write-up the guide points at. It was not re-derived instruction by instruction.
- **Evidence:** E1 for the hook rules and the site list as written. E5 as their account for the half-press crash, the later camera check of the selector, and the v0.29 changelog line that AF points and tracking work on those aspects. Scope is one E-P7 and those aspect ids. The unwritten-pointer explanation of the crash is their inference (E0 for the causal step, E1 for the lists they say they read). Not E6.
- **Limitations:** Wrong body. The half-press here triggers a file load. Our half-press is the stock AF target. The selector fix completes a lookup the new aspect id missed. It does not move a point from a held arrow.
- **Relation to our research:** Different from T25, T28, T33, and from v29 R1–R7 and R12. The "no store into the loaded image" rule and the "call only a section that is already loaded" rule match constraints T26 and X3 already carry. The AF Home assignment matches the FEATURE-SPEC decision that AF Home stays stock and is not the AF-ON profile.
- **Transfer class:** ARCHITECTURALLY RELEVANT for those two packaging rules. NOT APPLICABLE for the AF behaviour and for every address.
- **Verification still needed:** Our own sessions. This camera check does not cover them.
- **Recommended action:** Do not import the stubs. Keep AF Home out of the AF-ON profile, which is already our rule.

## X4-D10 — A resource-only English table on one Japanese OM-5 II

- **Project and path:** `aabramovsky/om5-ii-jp-english-research@2ee2d59:README.md#L24`, `#L45`, `#L144`; `docs/design.md#L12`, `#L32`; `docs/hardware-result.md#L1`, `#L68`; `docs/credits.md#L26`.
- **Camera and firmware:** Native E148, official 1.1, Japanese-market body. Component 0101 only. Full stock digest they pin: `9de5d77e1d290fa2ed4ebc7d75cee0ed490befbc89566722467d1d421d66d637` (90,832,896 bytes). Resource-only r01: `82aebb31264c29ce64921f8cecdc8a431a780df6d281d14b5706a2f85dc602fc` (12,582,912 bytes). Not recomputed here.
- **What was found:** The Japanese string descriptor is pointed at an appended English-based table in zero-filled reserve. Four byte values in an eight-byte source/span field change (`001e4842001c0300` to `00729c4200dc0400` at decoded offset `0xa0`). The table is 318,464 bytes at decoded offset `0x8871e0`, source `0x429c7200`, inside a 392,192-byte string buffer. 39 gap strings are the project's own. The Japanese font record is unchanged. No OMKit loader was installed. The credits line that separates this work from "the tadejs port for the original OM-5" does not match what X4-D08 found in that pin.
- **How it works:** Verify the stock container, copy the existing English pointers, replace the 39 gap entries, rewrite the Japanese record's source and span, recompute the 0101 checksum, ship only 0101. The owner copied that file to `DCOLYMP/E1489999.BIN` and used the stock OK-held update after an official 1.1 baseline.
- **Source:** `design.md`, `hardware-result.md`, `README.md`.
- **Evidence:** E1 for the offsets and the eight bytes as written. E0 for the "41/41 offline tests" count. The tests were not run here. E5 for one owner's report on 26 November 2026: normal boot and English menus after that exact file, then a partial functional check whose subset is unspecified, and a later note that every menu item was not checked. Recovery after a damaged resource is stated as unknown. Not E6. The README says earlier emulator work used substituted resource reads and that the harnesses are not in this export, so there is no E4 artefact here.
- **Limitations:** One body, one resource, one attempt. It does not add a row, a chooser, a setting, or an AF control. It does not show that a main-program string pointer in an E147 gap will draw.
- **Relation to our research:** Different from T36 and T37. Our substituted strings are UTF-16 pointers returned in A0 for private ids, and the open title is face key `0x0cac` on the E147 face table. This project redirects a language slot in component 0101 on E148.
- **Transfer class:** RESEARCH LEAD ONLY for "a string table can live in reserved resource space on E148". NOT APPLICABLE to the chooser title and to section 10.
- **Verification still needed:** T37, on our face table.
- **Recommended action:** Do not use this package as a menu implementation. Do not treat the owner's OK-held update as evidence an E147 section-10 image will install or recover.

## X4-D11 — Twenty-one db-firmware release notes, still without a mechanism

- **Project and path:** `external/releases/azqeurio__om-c-firmware.json`, release objects `dbv0.3.0` through `dbv0.4.7`. The readable extract is `work/out/omc-release-notes.txt`. Git pin of the empty tree remains `azqeurio/om-c-firmware@0367632`, which X2 already graded (X2-D15).
- **Camera and firmware:** Named in the notes, without versions or addresses. The author writes that the cameras they have are an OM-1, an OM-5 Mark II, and a PEN, and that other listed bodies include community tests.
- **What was found:** The notes add the four topics X2 could not see in the two READMEs. They still contain no hook site, setting id, or menu descriptor.
  - **Button hold.** dbv0.4.6b: Quasi LUT indicator on E-M1 III, E-M1X, OM-5, OM-5 II, and the OM-5 II port. Use is "add qlut to a custom key, single click, or click-hold and move the dial." No scan of the other twenty bodies' notes produced a second hold mechanism.
  - **Menu rows.** Korean UI from the 0.3.x notes onward, including OM-3. "New UI" ports in 0.4.2–0.4.7 (OM-5, E-M1 III, E-P7, E-M1X, E-M10 IV, E-M10 III, E-M5 III, E-M5 II, E-M1 II). dbv0.4.4b: Quasi LUT stuck Off in the wrench menu after startup, listed as a fix. No row layout.
  - **Persistence.** dbv0.4.3b: hybrid shutter mode kept across power cycles on the bodies that have it, including OM-3 and OM-5 II. QLUT on/off and the selected slot kept across power cycles on OM-1, OM-1 II, the OM-1 II port, and OM-3. dbv0.4.0: the OM-1 II port onto the OM-1 resets settings on install. No store, no checksum, no `0x5b82`.
  - **Ports.** OM-1 II features onto an OM-1, excluding ND128 and the larger buffer at 0.4.0, buffer 80 to 85 frames at 0.4.4. dbv0.4.7: "af tracking upgrade" on that port, and a focus-stacking fix on OM-1 and OM-3. OM-5 II firmware onto the original OM-5: 0.4.1 known bugs (battery, Fn, Wi-Fi, gyro); 0.4.4 black screen, and the note says that boot fix was emulator and CPU simulation, not a physical camera, and asks for a stock recovery file; 0.4.4b claims Fn, Wi-Fi, USB, grip, shutter, and aperture-ring fixes; 0.4.5 claims an OI.Share fix; 0.4.6b claims a gyro fix. None of these name an address.
  - **AF elsewhere.** The repeated E-P7 line is minimum shutter, AF Home, d-pad, and button remapping. That is the feature list Caduceus reimplemented on E-P7 from the name alone (X4-D09). It is not an OM-3 AF-ON design.
- **Source:** the release `body` fields. Assets are named and were not fetched.
- **Evidence:** E0. A release note is not E5. The author's ownership sentence limits which bodies they claim to have in hand. Community lines for OM-3 stay inside the same E0 grade. Our 0.3.2 study already checked an older archive's patch tables against an OM-1 image. This JSON does not extend that study, and those binaries were not opened.
- **Limitations:** No licence, no source, no hashes of patched firmware, no procedure. Hold-plus-dial is a custom-key LUT slot. It is not the E147 arrow argument word.
- **Relation to our research:** Same conclusion as X2-D15, now with the notes actually read. No change to T33, T37, or codec v4. The OM-5 port's own 0.4.4 note says the boot fix was not on a camera yet. Later notes claim fixes without saying the port has a hardware log. X2's failed E144-from-E148 transplant remains unresolved against these claims, and neither result is an OM-3 section-10 result.
- **Transfer class:** RESEARCH LEAD ONLY for the feature names. NOT APPLICABLE as a design for quick move, the link, or persistence.
- **Verification still needed:** None unless a later task needs the LUT mechanism. That would mean reading a release archive as data, not running it.
- **Recommended action:** Do not change a v29 session from these notes. Do not download the `.exe` files for this audit.

## X4-D12 — No X1–X3 open-item disposition changes

- **Project and path:** This audit, set against `ref/tasks/X1-external-same-camera/decision.md`, `ref/tasks/X2-external-om-family/decision.md`, `ref/tasks/X3-external-other-bodies/decision.md`, and those runs' `work/out/task-impact.md`.
- **What was found:** The disposition verbs on the seven open items stay as X1, X2, and X3 left them. Two fetch items those tasks named are now read, and reading them confirms the verbs rather than moving them.
  - X3's camera-stuff sentence was a lead. X4-D07 is the notebook behind it. The T26 action stays continue. The constraint "do not treat unloaded-gap RAM as the file's `0xff`" is now a scoped OM-3 measurement for gaps s2–s9, not a reason to close the section-10 unknowns.
  - X2's OMKit fetch asked for the primary loader note before anyone copied it. X4-D01 through X4-D04 are that note. The section-10 action stays continue. The loader is not adopted.
  - X2-D15 left om-c at E0 pending the release text. X4-D11 is that text. T33 stays continue.
  - X1's section-6 precedent and its "continue the section-10 probe" line are consistent with X4-D07. The fork does not add an AF-ON implementation.
- **Evidence:** E0 for the absence of our mechanisms across the files this audit opened. E1 and E5 only as graded on X4-D01–D11.
- **Relation to our research:** The carried finding of X1–X3 stands. No in-scope second-pass source implements quick move, the position link, the Position Link row and title, codec v4, portrait bank selection, or the hold-mode producer handling.
- **Transfer class:** NOT APPLICABLE. There is no external artefact that replaces an open item.
- **Verification still needed:** The v29 sessions and the section-10 probe.
- **Recommended action:** Keep the X1–X3 task-impact verbs. Apply X4-D03 and X4-D07 as probe constraints, which X3 had already asked to carry.
