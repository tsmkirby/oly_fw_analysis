# T20 options (questions 3, 4, and 6)

Codec v3 is 26 bytes, 25 used (`codec_v3.mjs` `RECORD_BYTES`, `encode`). Profile A's encoding is `0fa703620110210a892626ea82c4b61951280602041c04dfa700`. Nothing here is chosen or built.

## (b1) A new key appended to an existing bank

Bank 7 is the bank that already holds `0x5b82`. Its terminator is `0x6011fe20`. The next bytes are fd1's header: `00 00 00 00 06 00 00 00` (`work/out/registry-data.txt` lines 52–53 and 401–403). A 13×u16 record needs 32 ROM bytes at that address and would overwrite the fd1 header. The same collision holds for 16×u16, 26×u8, and 7×u32. An in-place append does not fit.

Inserting a record in the middle of the ROM table would move every later key, because live offsets are computed from table order and sizes, and a successful load copies the whole area with no per-key relocation.

Appending after the stock end does not move earlier keys. The live address of a 13×u16 record placed at the current end is `0x62959b66..0x62959b80`, inside the `0x40000` area, with 27520 bytes of slack after it. The ROM stream cannot grow there without overwriting fd1, so the form that leaves the stock tables alone is a runtime slot:

- a free slot (1538 exist in 1..4095; examples in `registry-data.txt` line 78);
- low nibble 2, so the stock width rule yields a u16;
- count 13 for 26 bytes;
- data pointer = `align2(0x62959b65)` = `0x62959b66`.

`FUN_60062536` writes only the slots it walks. A free slot is untouched. `FUN_6006266e` zeros every slot's data pointer at `0x600622fa`, before the walks, so a pointer written earlier in boot is cleared. The install has to run after `FUN_6006229b` returns.

`FUN_60062d93` publishes the end at `0xa32bf934` only when defaults run. A hook on the success path computes the end itself (walk the ROM stream, or take the last key `0xfff1`'s pointer and add 12). Calling `FUN_60062fe5` would rebuild the bank from defaults.

The stock getter `FUN_60063380` looks up the slot and reads through `FUN_60063a20`. A registered u16 key is readable that way. The whole-key default `FUN_6006398b` copies a ROM payload. A runtime-only slot has no ROM payload. What that writer does with a slot that has a pointer and no ROM record was not traced here.

## (b2) A registered key nothing uses

Bank 7 has 1215 records: 1019 fully named, 33 partial, 163 with no UI id (`registry-data.txt` line 84). The only partial key with at least 26 unnamed bytes is `0x5b82` (26). `0x5b52` has 24 unnamed bytes. `0xf5f1` has 22. No other partial key has 20 or more unnamed bytes. That is option (a)'s cell, already chosen, and it has UI ids 2017, 2031, and 2034.

Every bank-7 key with no UI id and at least 20 bytes has halfword hits outside the registration tables (`registry-data.txt` lines 386–399). The scan caps at 400 hits and does not classify each hit as a reader. The samples sit in code, including addresses beside the mapped setter (`0x604192xx` next to `0x6041937f`). The large ones are already in use on other evidence: `0x8b54` (9200 bytes, the working copy T15f's reset changes at index 163), `0x8b64` (18400), `0xfa64` (108), `0x1cb4` (304, T19's type-4 myset key). None has an elsewhere-hit count of 0. The keys under 20 bytes, including the five 12-byte keys `0xffb1`–`0xfff1` at the end of the bank, cannot hold 26 bytes.

The 452-record and 544-record streams are almost entirely absent from the four UI maps. The 452-record pointers aim at ROM, so a write would patch firmware. The 544-record blob is copied from ROM to `0x628cc700` on every settings init (`FUN_60062ac1`). Neither is a spare user setting.

No bank-7 key of codec size meets "registered, no UI id, no reader or writer outside boot, save, and default."

## (b3) Slack no key covers

Bank 7's value cursor ends at `0x62959b65`. The area runs to `0x62960700`. The 27547 bytes in between are covered by no key. Alignment padding inside the registered span is 100 bytes in gaps of at most 3, so it is not a 26-byte home.

Save and load carry the tail. `FUN_60061148` checksums and copies the descriptor size `0x40000`. `FUN_6006148f` copies the same size back. The checksum covers the tail. Defaults (`FUN_60062d93`) write registered keys only and leave the tail as it was.

Store E has the same shape: value end `0x629173dd`, slack 37667 bytes, full-area checksum and copy of `0x30000`. It was not the trial target. The `0x38` area's slack is 20 bytes, short of the record. The `0x20000` flat-cursor slack is not on the raw-copy path (question 1).

The trial (`work/out/trial.md`) stored profile A's 26 bytes at `0x62959b65`, closed the menu, and read them back after a second session open. The host M image at offset `0x39465` is those bytes, and the image's halfword sum is 0.

A checksum-invalid load does not copy the old image. The tail is then whatever RAM holds. In the emulator, a blank boot's tail was 26 zero bytes. Hardware contents after a failed checksum are not established. A later save would persist those contents, because the save copies the whole area and recomputes the checksum.

## (b4) Any other owned area

fd1 is a separate `0x80000` checksummed region, flash-loaded by `FUN_600628f3` (mode `0x10200` into `0xa351d280`), then validated or zeroed by `FUN_6006291e`. It has 59 packed keys and 2632 bytes of slack at `0x6359c838`. The lab's S-NVRAM file has keys `version`, `model`, `E`, `scpu`, and `M`. fd1 is not among them. Its string `[prm]fd1_ini` sits at the packed terminator. This is a flash region with its own load, not the menu settings save.

The `0x2690`-byte copy at `0x628cc700` is rebuilt from ROM at settings init. The SCPU B store is 56 bytes and is not a settings key (`menu.mjs` lines 112–120). T19 found no in-camera card save/load of these settings; this task did not repeat that search.

## Reset, custom mode, myset, factory, other firmware

Saved and restored across the emulator's menu-close save and the next session open: the M tail, yes (`trial.md`). A runtime key aimed at that tail would be the same bytes.

Initialize All Settings was not driven on the tail. T15f established that the stock Yes path leaves a planted `0x5b82` cell and does not enter `FUN_6006398b`, and that the path which does call the whole-key default is a list of 14 UI ids that does not include `0x5b82`. A location with no UI id is outside that list. That is reasoning from T15f, not a new observation of the tail.

Custom mode: T2 observed that C1 Assign/Recall does not snapshot `0x5b82`. This task did not remeasure whether custom-mode assign copies the whole M image or a UI-id list. A whole-image copy would make the tail per-mode. A UI-id copy would leave the tail global, as `0x5b82` is.

Myset and PTP: T19, UI ids only. `0x5b82`'s three ids are on no export list. A tail with no UI id is absent from those backups. A new key with no UI id would be absent the same way.

Factory routes `0x6183dcee` and `0x6183cc7d` are behind adjustment flag `0x62d31d10` and are key-based (T2). A tail that is not a key has no id for those routes to name. A registered key would be reachable by any path that can name an arbitrary key. Those paths are classified as outside normal operation.

Older firmware that lacks the change: a checksum-valid `0x40000` image loads by raw copy, so tail bytes are kept and earlier keys stay at their offsets. A checksum failure runs defaults, which do not write the tail. Newer official firmware that appends its own key at the old end would occupy `0x62959b65` onward. A hook that stores at the fixed address `0x62959b66` would share that space. A hook that recomputes the end after the stock walk would land after that firmware's keys only when it runs on that firmware's table.

## Question 4: packaging

The viable firmware change is a runtime slot written after `FUN_6006229b`, aimed at `0x62959b66`, plus the hook's load and store of 26 bytes at that address. The codec stays `encode` / `decode` of those 26 bytes. The table in ROM is not edited. The walk is not patched in place.

T4's budget, as already decided: 376 data bytes inside a 452-byte span, a 48-byte helper whose only hole is already used, installer and stubs unsized, 349 of 368 addresses colliding with the archived installer, 43 bytes left in the section-4 tail (`T4-afon-packaging/decision.md` lines 39–45). A new registration does not fit in that 43-byte remainder. This task did not remeasure a site for it.

T4b, in the emulator's staged bring-up: `0x6017a5fc` runs after menu-descriptor builder `FUN_60405865` and before the first menu walk (`T4b-afon-boot-order/decision.md` lines 13–21). T4b did not trace `FUN_60062691`. Physical reset order is not established there. A slot install has to be after `FUN_6006266e` (`0x600622fa`). Whether `0x6017a5fc` is after that call on hardware is open.

## Question 6: rank by risk, no decision

Option (a) is the persistence already measured: 26 unnamed bytes of `0x5b82` at `0x62920ca6`, guarded by codec v3's CRC, surviving the reset and reboot T15f ran. Ownership of those cells was not proved (T2, T2b). The cursor-editor boundary remains a CRC failure (T16b).

Among (b), from the evidence in this task:

1. The M tail (b3) is bytes the menu save and the next boot already carry, with no change to OM-Emu and no shift of any key. It has no stock getter. It is the space a future official append would also use. Initialize All Settings was not observed on it.
2. A runtime key aimed at that same tail (b1 as a hook, storage physically the b3 tail) is the form that is a real registered key and does not move stock offsets. It adds boot code after the settings walk, a write inside the checksummed area, and the same collision with a future append. The whole-key default has no ROM payload for it.
3. An in-place ROM append (b1 as a table edit) overwrites the fd1 header. It is not available in this image.
4. (b2) has no codec-sized candidate whose halfword scan is clean.
5. fd1 (b4) is a different flash region, absent from the lab's settings file, with a validate-or-zero lifecycle. The E tail is the same kind of slack as the M tail, not a separate lifecycle, and it was not trialled.

Questions only hardware can answer: whether an older or newer official firmware preserves the tail across its own save and its own Initialize All Settings; the physical NAND (the lab file is the host image, not the camera's flash); whether custom-mode assign copies the whole M image; secondary-CPU or DMA use of the tail (PROJECT-STATE Q6); the tail's contents after a checksum-invalid load; whether a card path exists that T19's scan did not find.

No option is selected.
