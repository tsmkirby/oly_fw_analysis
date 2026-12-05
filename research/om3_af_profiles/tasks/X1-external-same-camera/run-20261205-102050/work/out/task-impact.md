# X1 impact on open items

Dispositions use the brief's list. "Established externally" is not used: no open item is closed by a camera proof this audit could treat as E5, and none of the external features is our AF-ON behaviour.

## T30 v29 harness

**Continue.** Nothing in scope implements quick move, the position link, unequal steps, zone edges, or the portrait selector (X1-D09). Upstream OM-Emu's post-pin lab (X1-D08) is a reason to re-run sealed sessions if the pin moves, not a reason to replace the harness. The harness should keep running on the current pin until that replay exists.

## Chooser title (T37)

**Shorten.** Caduceus shows the title that works is the string id inside the row record the painter asks `GetString` (`0x610f56a6`) for, and that the same hook can return it (X1-D01). T36 already returns private strings for the row label and the help, and the chooser title stays the donor record `0x0cac`. T37 should find the id that title lookup passes to `GetString` and point that field at an id the existing hook answers. It should not add a second string system, and it should not treat a rewritten face record as the title. Their Picture Mode item table is not our page-27 binding.

## Section-10 packaging route (T26)

**Continue.** The technique they proved, on their report, is the one T26 already prefers: one loader-end immediate, and the container fixing word (X1-D02). They applied it to section 6 (`0x60045e9c`, end raised toward `0x6103f000`). Our route is section 10 (`0x60045ecb`, stay below `0x61aad000`) because of the region-register writes and the record at `0x61aae600`. Their probes do not speak to those. Their `.ext1` occupies `0x6031e920`, the same section-1 tail as the T31 recipe, so that tail is not a shared home. Keep the section-10 probe as the hardware question. Do not switch the payload into their section-6 reserve.

## Cursor-editor gate (T27b)

**Targeted verification only.** T27b's result is that confirming filters, Add Effects, dials, keys, and touch on the shooting screen enter no cursor editor and write nothing to `0x5b82`. Upstream has since turned E147 touch on for a different reason (the close wait and the display switch, X1-D08). That does not establish the editor boundary, and it does not remove it. If the harness pin moves onto current OM-Emu, re-check the shooting-screen non-entry on that lab. No external project closes the boundary.

## Hardware stage

**Targeted verification only.** The external camera reports that bear on a future probe are: a raised section end can be loaded (section 6 only, their report, X1-D02); the stock SD updater has accepted their modified E147 images often enough for them to ship restores (their README, still their report); store-M's tail survived the battery pulls they describe (X1-D03); a picture descriptor in a code tail blanked the menu when the lab did not (X1-D05). None of those is our section-10 probe, our updater pre-check, or our CPU2/DMA question. The hardware stage stays owner-gated. Design the section-10 probe offline, and do not cite their section-6 runs as acceptance of it.

## Hold-mode producer side effects (T33)

**Continue.** The minigame's "claim keys only while active" pattern is the right lifetime and the wrong site (X1-D07). Caduceus's arrow hook replaces Direct Function rather than observing a hold (X1-D04). Neither names the producer side effects T33 is about. No external finding shortens that task.

## Portrait bypass

**Continue.** No OM-3 project in the pinned trees mentions a portrait selector, the `0x2c` / `0x3b69` bypass, or the saved-versus-change bank (X1-D09). There is nothing to adapt and nothing to close.
