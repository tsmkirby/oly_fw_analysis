# X4 impact on our open items

Dispositions use the brief's list: continue / shorten / replace / adapt external / targeted verification only / close as externally established / defer.

No second-pass source implements quick move, the position link, the Position Link row and title, codec v4, portrait bank selection, or the hold-mode producer (X4-D12). The X1, X2, and X3 verbs are unchanged. Two of their fetch items are now read, and they confirm those verbs.

## T30 v29 harness

**Disposition: continue.**

R1–R14 in `ref/tasks/T30-v29-harness/v29/PLAN.md` have no external session. The E-P7 wheel and button lists (X4-D08), the E148 picture-mode column (X4-D05), and the E148 language slot (X4-D10) are other menus. The db-firmware LUT hold (X4-D11) is another control. None of them can replace `qm-unlinked`, `link-cycle`, `qm-portrait`, or `persist-v4`.

Do not shorten the harness by importing E148 setting ids, E-P7 validator lists, or a card loader.

## Chooser title (T37)

**Disposition: continue.**

The open title is stock face key `0x0cac` after the label and help substitution. OMKit retargets a picture-mode column (X4-D05). The E-P7 tree changes label kinds and list pointers on its own records (X4-D08). aabramovsky redirects a language descriptor in resource 0101 (X4-D10). None of those is the E147 face table.

T37 stays an E147 face-table task.

## Section-10 packaging route (T26)

**Disposition: continue.**

The leading route remains raising section 10's end at `0x60045ecb` into the gap below `0x61aad000`. This pass does not establish that the raise is safe, and it does not offer a larger home that fits the payload.

What this pass adds to the probe design, without changing the route:

- OMKit is the primary note behind the E148 loader X2 cited. It is E148-only. The payload is a card file at `0xa345a000`, not a raised section end. The in-image body is 312 bytes in a loaded tail (X4-D01, X4-D02, X4-D04). That size agrees with T22 and T23: loaded tails are the wrong budget for AF-ON. Do not switch to this loader.
- Cache rules to carry: uncached alias for shared data and for writes inside a protected window, no shared line between a cached image and an uncached neighbour, a 5-byte hook inside one 16-byte line, no run-time I-cache invalidate (X4-D03). The E148 DbgSup end `0x60cbe7ff` is not our window.
- On one OM-3, RAM in unloaded gaps s2–s9 did not hold the file's `0xff`, and a second boot's s2 sum differed. Section 6's end immediate `0x60045e9c` did load +4 KiB and +64 KiB. Section 10 was left alone because of data at `0x61aad000` (X4-D07). The emulator maps the whole image and hides this. Do not read stock gap RAM and expect `0xff`. Do not treat that section-6 result as a section-10 pass.
- The E-P7 crash on a store into section RAM repeats the rule that probe state stays in owned RAM, and that a hook does not call a section that is not loaded (X4-D09).

**Not** "close as externally established". DMA, CPU 2, the region effect, and the updater pre-check are still open. **Not** "adapt external" as a replacement route.

## Cursor-editor gate (T27b)

**Disposition: defer.**

T27b is closed. The BOUNDARY stays with the owner, together with the packaging result. No file in this scope mentions editors 2017, 2031, or 2034, or a shooting-screen write to `0x5b82`.

There is no external result that closes the BOUNDARY or that reopens the emulator gate.

## Hardware stage

**Disposition: continue.**

The stage is still a stock-restore and probe-package design, then an owner decision. External camera time does not move that gate.

Use as practice, not as proof:

- OMKit restores an OM-5 II by installing official 1.1 again, and the card folder must be absent (X4-D04). One body, their image.
- The OM-3 notebook flashed a section-6 probe and put the card back to Caduceus v0.22 (X4-D07). That is their image and their restore, not our section-10 package.
- aabramovsky's owner completed one resource-only E148 update. Recovery after a bad resource is unknown (X4-D10).
- db-firmware's OM-5 port note, at 0.4.4, says the boot fix was not on a camera and asks for a stock file first (X4-D11).

## Hold-mode producer side effects (T33)

**Disposition: continue.**

The producer and the interception point stay ours. v29 R5 and R12 still record hold boundaries and the Subject Detect / C-AF side effects. No note here describes the E147 argument word or the sendEvent wrapper.

The db-firmware hold is a custom key plus a dial, for a LUT slot (X4-D11). The E-P7 half-press loads a look file (X4-D09). OMKit's OK-held path skips a card load (X4-D02). None of those is the arrow path.

## Portrait bypass

**Disposition: continue.**

v29 R4 still records banks 4 and 2 under EXIF 6 and EXIF 8, and the `0x2c` / `0x3b69` bypass. No file in this scope mentions those flags, the saved-versus-change bank, or portrait AF zones.

The E-P7 aspect work maps new aspect ids onto 16:9 AF geometry (X4-D09). That is a lookup miss on another body, not the portrait bank.

## X1–X3 dispositions

**No verb changes.**

X1, X2, and X3 each left the seven items on continue or defer, with the finding that no in-scope project implements the AF-ON features. This pass agrees (X4-D12).

Resolved fetches, without a new verb:

- X2 asked for OMKit before anyone copied the E148 loader. It is read. Do not copy it. Section 10 stays the route (X4-D01, X4-D04).
- X2 left db-firmware at a feature list. The 21 release notes are read. They stay E0 and do not move T33 (X4-D11).
- X3's unloaded-gap sentence, credited to camera-stuff, is now the OM-3 notebook. It confirms the constraint X3 already attached to the probe. It does not close T26 (X4-D07).
- X1's "section-6 probes are precedent, section 10 continues" line is the same split X4-D07 draws.
