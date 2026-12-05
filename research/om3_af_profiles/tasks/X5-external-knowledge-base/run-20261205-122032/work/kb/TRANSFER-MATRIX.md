# Transfer matrix

Applicability to **OM-3, E147, firmware 1.1**. A shared maker, a shared processor family, or a similar section table is not a class. Each class has a rationale tied to this image. Claims about our firmware are `INFERRED` from the accepted T-decisions, not a new decode.

Classes: DIRECTLY REUSABLE, ADAPTABLE WITH LIMITED CHANGES, ARCHITECTURALLY RELEVANT, RESEARCH LEAD ONLY, NOT APPLICABLE.

Nothing in this audit is DIRECTLY REUSABLE as an AF-ON implementation or as a drop-in replacement of a local patch.

| ID | Class | Rationale on E147 firmware 1.1 |
|---|---|---|
| X1-D01 | ARCHITECTURALLY RELEVANT | The getter `0x610f56a6` is the same site T36 already hooks for the row label and the help. The Picture Mode title record is not the chooser binding. The chooser title is face key 0, string `0x0cac`, on a path T37 measured. Sol X1 §8.1 withdrew ADAPTABLE for the chooser |
| X1-D02 | ARCHITECTURALLY RELEVANT | The end-word technique corroborates the approach T26 already uses. Their immediate is section 6 at `0x60045e9c`. Ours is section 10 at `0x60045ecb`, with region-register, gap-reader, and updater questions they did not measure. Their gap is not a home for our payload. `.ext1` at `0x6031e920` is the same section-1 tail as the T31 recipe, so the two layouts conflict if both are installed. Sol X1 §8.1 |
| X1-D03 | ARCHITECTURALLY RELEVANT | An unused tail of store M on this image, at `0x6295a700`. It is not `0x5b82`. Useful only if Q7 (a) is ever rejected. Not a replacement for the codec T15 already runs |
| X1-D04 | ARCHITECTURALLY RELEVANT for a Button Function row. NOT APPLICABLE as quick move | Mode 2 replaces stock Direct Function actions. Mode 1 still returns AF area. Our hold claims a key at the sendEvent wrapper and leaves stock arrow behaviour in place. The two hooks would fight |
| X1-D05 | RESEARCH LEAD ONLY | One reported descriptor, one backing address, one display path. It does not set a placement rule for our strings, which are UTF-16 pointers in A0. It matters only if a later row adds a picture descriptor |
| X1-D06 | ARCHITECTURALLY RELEVANT | A second E147 example of allocating a list and retargeting a pointer. The page is Information Record, the base image is Caduceus v0.26.2, and T31 is already built |
| X1-D07 | ARCHITECTURALLY RELEVANT for the lifetime. NOT APPLICABLE as the hold hook | Keys are claimed only while Games is open. The site is Picture Mode CALLS, not `0x610c7fa9` |
| X1-D08 | ADAPTABLE WITH LIMITED CHANGES for the emulator paths the commit exercised, and only if local behaviour is preserved. NOT DIRECTLY REUSABLE | Upstream removes `touch: false` and adds the close-wait and `chain_sleeps`. r2 also fixes Windows `fileURLToPath` and asserts a change inside the icon rectangle. Head’s touch test checks a whole frame. Both local trees under `ref/tooling/` have to be compared before r2 is retired. Lab time during sealed sessions would change if `chain_sleeps` is taken. The E147 observation is not an implementation to copy onto the camera |
| X1-D09 | NOT APPLICABLE | No artefact in the files searched implements the AF-ON profile |
| X1-D10 | RESEARCH LEAD ONLY | An index. It omits the minigame. v0.41-beta7 is not the pinned main |
| X1-D11 | RESEARCH LEAD ONLY for the aperture ring and the focus-stack unlock. NOT APPLICABLE for H.265 | None of these tips is the AF-ON profile. User-tested sentences are not evidence on our image |
| X2-D01 | ARCHITECTURALLY RELEVANT | E148 loader `0x60046418` and a schema that stock start reads before the card. Our profile is the `0x5b82` tail, not a stock descriptor, so the 375 ms list is not our constraint. The split (boot-read data stays in the flashed image) is the usable idea. Do not move AF-ON to a card file. Dev1’s lock fault is E148 |
| X2-D02 | ARCHITECTURALLY RELEVANT for the hazard. NOT APPLICABLE as an E147 procedure | One OM-5 II restored stock from `E1489999.BIN`. The image-store explanation is a hypothesis to check if an E147 probe writes the loaded image. It is not an E147 constraint. The E144 transplant is a different pair of bodies |
| X2-D03 | ARCHITECTURALLY RELEVANT | A visible row on E148 needs the resolver, the 40-byte record, the widget slot, and six key/value dispatch tables. That is the class of miss T3a already hit on E147’s own tables. The addresses and the string getter `0x60d52ed5` are not ours. NOT APPLICABLE as a T37 patch |
| X2-D04 | RESEARCH LEAD ONLY for the cited E147 list address. ARCHITECTURALLY RELEVANT as a recall-list lesson. NOT APPLICABLE to codec v4 | The E147 address `0x605f6c7c` was not re-measured (`INFERRED` only as their cross-reference). Our link bit lives inside the `0x5b82` record. T15 already defined reset and C1 for that record |
| X2-D05 | ARCHITECTURALLY RELEVANT | E148 does not raise an end. The selector `0x600463af` is not `0x60045ecb`. The flush-raise story and the 4 KB margin are other-body heuristics, not E147 requirements |
| X2-D06 | RESEARCH LEAD ONLY | No address, no build, and not the v29 subject-detect side-effect sessions |
| X2-D07 | ARCHITECTURALLY RELEVANT | The ranges and the loader sites are this image, and they match the Caduceus OM-3 study. Modeled V22 load/reload stays E3 evidence for that payload. The three suffixes are unqualified for the current AF-ON layout: T22 and T23 did not finish the native budget and did not rule out every layout. Fit in a suffix is not DIRECTLY REUSABLE while overlay occupancy, section readiness, and reload are open. Sol X2 §8.2 |
| X2-D08 | NOT APPLICABLE to AF-ON. RESEARCH LEAD ONLY for the USB selectors | Bounded modeled cases on E147 addresses. Not a menu, a hold, or `0x5b82` |
| X2-D09 | NOT APPLICABLE. RESEARCH LEAD ONLY if stacking is ever in scope | A static two-byte eligibility edit. No capture |
| X2-D10 | NOT APPLICABLE to AF-ON. RESEARCH LEAD ONLY for an OM-1 II landmark | Different body, different address space, no named feature outcome |
| X2-D11 | RESEARCH LEAD ONLY | A constant map is not a reason to copy a pair onto E147 |
| X2-D12 | ARCHITECTURALLY RELEVANT for “count every table a row consults”. NOT APPLICABLE for the limiter | PEN-F addresses. T31 and T32 already closed the E147 row contract. Setting-id reuse of a live stock setting is a pattern we do not use for the profile |
| X2-D13 | ARCHITECTURALLY RELEVANT for “a checksum pass is not recovery”. NOT APPLICABLE for addresses | E-P7 container base `0x60020020` is not our image. No licence to copy |
| X2-D14 | NOT APPLICABLE. RESEARCH LEAD ONLY for a stacking comparison | The note says the addresses must not be assumed on OM-3 |
| X2-D15 | RESEARCH LEAD ONLY until a mechanism is read. NOT APPLICABLE as a hold or a link | Feature names in a README. See X4-D11 |
| X2-D16 | ARCHITECTURALLY RELEVANT as the stock filename convention. NOT APPLICABLE as patched-image acceptance | `E1479999.BIN` is already our documented stock name. The author’s success is an unnamed body and a stock update |
| X2-D17 | NOT APPLICABLE | No artefact in the files opened |
| X2-D18 | RESEARCH LEAD ONLY for a later side-by-side. NOT APPLICABLE as drop-in addresses | The maps do not contain the E147 AF-ON sites |
| X3-D01 | ARCHITECTURALLY RELEVANT | A one-flash-then-card loader on E-M10 II. New body, new address table. CPU0 I-cache only. Not our section-10 route |
| X3-D02 | ARCHITECTURALLY RELEVANT | Another body’s tab, card file, and press path. The ghost callback is press-only. It does not see the mode word that drops a held arrow |
| X3-D03 | ARCHITECTURALLY RELEVANT | One borrowed list slot on E-PL3. Not page 27 |
| X3-D04 | ARCHITECTURALLY RELEVANT | Store-50 tail and a boot-loop when a hook called a section that was not ready. The ready bit is a question on E147, not a requirement copied from this body. The tail is not `0x5b82` |
| X3-D05 | ARCHITECTURALLY RELEVANT | Raised sections on E-M5 III, including section 10 of **that** image. It does not measure our tail, our readers, or our updater, and it is not OMKit |
| X3-D06 | ARCHITECTURALLY RELEVANT for the freespace limit and the load-order rule | A static PASS means no constant pointer. Early code must not call a late segment. Addresses are E-PM2. See X5-A02 for the bank tail |
| X3-D07 | ARCHITECTURALLY RELEVANT | Stock editors and card look files on E-P7 and a logged section-3 and section-6 tail on one E-M10 IV. Not our chooser and not our section 10. See X5-A01 for the shelved plugin ABI |
| X3-D08 | NOT APPLICABLE | GPL-3.0 loader on E-M10 I. Do not copy |
| X3-D09 | RESEARCH LEAD ONLY for the host method | The generic lane and difftest are not body-bound. The shipped profile has no E147 data and does not open page 27. It does not replace OM-Emu |
| X3-D10 | RESEARCH LEAD ONLY | One scalar AF-target index on E-M5 I. Not an AF-ON profile and not our grid |
| X3-D11 | NOT APPLICABLE | No artefact in the files reviewed |
| X3-D12 | NOT APPLICABLE | Other bodies, or a Panasonic tree. None supplies an E147 integration |
| X4-D01 | ARCHITECTURALLY RELEVANT | The shape of a one-hook card loader on E148. The platform directory and `gen()` do not target E147. Not our loader |
| X4-D02 | ARCHITECTURALLY RELEVANT for “hook in a loaded tail, payload elsewhere”. NOT APPLICABLE as a placement | The in-image body is 312 bytes. The card buffer is `0xa345a000` on E148. The readiness check is a ten-bit mask, not a pattern to copy onto `0x60045ecb` |
| X4-D03 | ARCHITECTURALLY RELEVANT | E148 cache rules and two reported failures are questions to verify on E147, not measurements of our window. The CPU 0 lock does not stop CPUs 1 and 2, so a one-line hook is not a cross-CPU visibility proof. The flashed `FastEndCb` hook is a different install from `drv_code_jump`. Sol X4 §8.1 |
| X4-D04 | ARCHITECTURALLY RELEVANT as a worked example. NOT APPLICABLE as acceptance of section 10 | One E148 body’s loader report, a gap test with modes excluded, and a documented stock reinstall. Alternate-site emulator runs are not `FastEndCb` evidence |
| X4-D05 | ARCHITECTURALLY RELEVANT. NOT APPLICABLE as an E147 menu patch | Virtual modes over stored Natural, with the OK path to 2149 blocked for modes 54–59. Not the face table |
| X4-D06 | ARCHITECTURALLY RELEVANT | A callee-frame model our installed GCC-oriented spec does not declare. Limited adaptation effort and correctness on E147 are untested. GPL-3.0-or-later: reimplement, do not copy. The differential is a bounded host result, not an E147 quality comparison. Sol X4 §8.3 |
| X4-D07 | ARCHITECTURALLY RELEVANT for the probe constraints. NOT APPLICABLE as a section-10 measurement | One OM-3: do not expect `0xff` in unloaded gap RAM; a raised section-6 end did load +4 KiB and +64 KiB; section 10 was left alone because of data at `0x61aad000`. The emulator maps the whole image and hides the gap. Not a pass for DMA, CPU 2, the region writes, or the updater |
| X4-D08 | ARCHITECTURALLY RELEVANT for “widen a stock list”. NOT APPLICABLE as addresses or as the chooser title | E-P7. The visible column and the validators are separate edits. Not our face table |
| X4-D09 | ARCHITECTURALLY RELEVANT for two packaging rules. NOT APPLICABLE for the AF behaviour | Probe state stays out of section RAM, and a hook does not call a section that is not loaded. Those rules are already our design. The restart cause is unverified. The aspect remap is E-P7 geometry, not the portrait bank |
| X4-D10 | RESEARCH LEAD ONLY for a resource string slot on E148. NOT APPLICABLE to the chooser title and to section 10 | Four bytes in an E148 language descriptor. Our title is an E147 face record. T36 already substitutes the row and the help |
| X4-D11 | RESEARCH LEAD ONLY for feature names. NOT APPLICABLE as a design | E0 claims. The 0.4.4 OM-5 port note is simulation and emulator, not a camera trial. Not the hold-mode producer |
| X4-D12 | NOT APPLICABLE | No artefact in the files opened replaces an open item |
| X5-A01 | ARCHITECTURALLY RELEVANT | An experimental E-P7 loader that runs on the first half-press, with a 16 KB card plugin and a four-word ABI. Shelved after a firsthand loader success and failed Shortcut and overlay work. Boot does not read the card. The addresses, the magic, and the firmware id are E-P7 1.1. Not an E147 integration and not a replacement for section 10 |
| X5-A02 | ARCHITECTURALLY RELEVANT | One E-PM2 stored a look in an unused EEROM-bank tail and reloaded it with the card file removed. That is evidence the technique can work on that body. It does not identify a free tail on E147, and it does not move Q7 off `0x5b82` |
| X5-A03 | ARCHITECTURALLY RELEVANT as an install precedent. NOT APPLICABLE as our package | Same body and same build 1100, stock OK-at-power path, one operator, one feature-pack container. It leaves the section-10 package, recovery from a failed boot, and this project’s hardware gate open. The NO-GO stands |
| X5-A04 | NOT APPLICABLE | Stock PTP on an E-M5 III and an E-M1 III. No E147 firmware, no AF-ON, no install. Recorded so a later USB task does not treat those response codes as our image |
