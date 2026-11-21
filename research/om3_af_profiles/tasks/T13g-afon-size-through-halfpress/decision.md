# T13g decision (Opus)

**ACCEPTED WITH CORRECTIONS** (`run-20261121-162810-review`; the first round was `run-20261121-154625-review`).
The correction round is spent. Sol's three remaining corrections are documentation only, recorded here and not
re-run:
1. Process 03's observation-only watches (`0xa031edc0`–`0xa031ee1f`, `0xa031ed00`–`0xa031ed1f`) and the missing
   ancillary command records.
2. "04 through e8; 05 and 06 through e10".
3. The SP+5/+6 loads are at `0x60a8f72c`/`0x60a8f732`; `0x60a8f72f`/`0x60a8f735` are the staging stores.

**Established on the faithful session** (`OBSERVED-EMU`):
- The e9 bytes 4 and 6 are stored by the record copy `0x60903e55`.
- The value is the stock converter's fixed 1×1 for zone 2. That arm calls no getter.
- The writer only arms when ownership enters 2.

**Not used.** The proposed `BACK_CONV` override is not used. It would keep the profile's 3,3, which the corrected
owner decision (`tasks/T13f-seed-a-e9-target-diagnosis/decision-size.md`) does not want. As a writing hook on overlay
bytes, it would also be refused by the patch audit.

**Next.** T13d v10 applies the decision in the hook's writer window instead.
