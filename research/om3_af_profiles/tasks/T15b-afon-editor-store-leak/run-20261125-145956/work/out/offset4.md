# Offset 4 (EMULATOR-ONLY)

M offset 4 is the bank-7 generation counter: the 32-bit word at live `0x62920704`. STATIC, `AFON-MENU-RESEARCH.md` lines 470–474: the header is ID at +0, checksum at +2, and this generation word at +4, incremented at `0x6006144c`. The retained final images hold 3 for `p-a-save` and 2 for `p-k2-save` (`work/out/layout-retained.json`).

## The instruction

OBSERVED-EMU. Every store of a new generation value is the instruction at `0x6006144f`. Bytes at `0x6006144c` in `inputs/00_0100_50000020.decoded.bin` are `50 70 40 60 de 00 00 96`. The watch PC is the fourth of those bytes, on every increment. The return address (MDR) is `0x600611e5`. The stack contains the bank length 262144 (`0x40000`) and `0x60063db4`, which sits in the settings save/load region (`AFON-MENU-RESEARCH.md` line 483 names `0x60063dc0`).

Boot also stores 0 into the word from `0x600628cb` and `0x60061118` before the first increment. Those are initialisation, not the counter step.

## How many, and when

`p-a-save`, `work/out/obs-p-a-save/hits.jsonl`:

| value after the store | op | MODE | PC |
| --- | --- | --- | --- |
| 1 | `before-drive` (boot save) | 255 | `0x6006144f` |
| 2 | `pas-back-shoot-down` | 0 | `0x6006144f` |
| 3 | `pas-sv-menu2-down` (menu save) | 0 | `0x6006144f` |

`p-k2-save`, `work/out/obs-p-k2-save/hits.jsonl`:

| value after the store | op | PC |
| --- | --- | --- |
| 1 | `before-drive` (boot save) | `0x6006144f` |
| 2 | `pk2-sv-menu2-down` (menu save) | `0x6006144f` |

K2's menu-save chain matches the candidate's menu-save chain and the candidate's middle chain: MDR `0x600611e5`, then 477, then 262144, then `0x60063db4`. The boot chain uses the same PC and the same MDR, with 15260 in place of 477. K2 does not install the AF-ON hook, so its MODE byte stays 255; the generation store does not read that flag.

The candidate therefore has one extra call of the same save, at `pas-back-shoot-down`, after the EXIF 6 editor has closed and before the following half-press writer. The session log places that M save between the second `afon-store` and the bank-4 writer, which is the same place as the retained identity log.

## What it is not

It is not one step per profile-store setter. The hook's profile store calls the setter 13 times at each editor exit, and there are three exits. The generation word is written three times in the whole session, not 13 and not 39. None of the `0x8b54` position stores is a generation hit.

It is not a second menu save. The third increment is the menu save (`pas-sv-menu2-down`), the same op as K2's second increment (`pk2-sv-menu2-down`). The extra one is the earlier shooting-screen return.

STATIC, setter body `0x6006355c`–`0x6006355e` (`disasm-setter-b1.txt` lines 138–139): when a stored value differs, the setter writes the dirty byte at `0xa32bfb32`. The working-copy stores and the 13 unnamed `0x5b82` stores both take that body when the hook does not `finish()` them. The `0x5b82` stores are passthrough (that key is not in LAYOUT). They change the bank. The flush at `pas-back-shoot-down` is one save of a bank those stores have already made dirty. K2 never takes that editor path, so the same transition does not save, and its generation stays at the boot value until the menu save.

## Whether to allow it

Treat offset 4 as allowed, in the same class as the checksum at offsets 2–3, which T10 already allows. Both are header fields. The checksum moves because the payload moved. The generation moves because the dirty bank was saved once more than in K2. The final numbers, 3 and 2, are the observed save counts, not a position and not a per-setter tally.

Restoring the two position cells would not, by itself, remove this increment. The accepted profile store still writes the 13 unnamed cells through the setter, and those writes are what make the bank dirty before `pas-back-shoot-down`. The extra generation step remains for as long as that store remains.
