# T20 decision (Opus)

**Verdict: ACCEPTED-WITH-CORRECTIONS (static + one emulator trial). Research only; Q7 stays (a).** Date: 2026-11-30.
Run `run-20261130-140316` was reviewed in `run-20261130-155500-review` (gpt-6.2-sol, model verified):
ACCEPT-WITH-CORRECTIONS, all 65 manifest entries matching.

## Established (confirmed by Sol)

- `STATIC`: `FUN_6006229b` makes six `FUN_60062536` registrations (`{u16 key, u16 count, u32 pointer}` slots, inline
  defaults, no flags field): the 452-record ROM table, the `0x20000` merged store (keyed merge at `0x60062ad9`), the
  `0x38` area (14 records), store E (204), store M (bank 7, 1,215 records), and the 544-record RAM blob. Live offsets
  are computed from table order and sizes. Tails: `0x38` 20 bytes, E 37,667, **M (bank 7) 27,547** (live end
  `0x62959b65`), fd1 59 records and 2,632 bytes.
- `STATIC`: M/E load checks area id and the additive halfword sum over the receiving descriptor's length, then copies
  the whole area raw. **No key-level schema, version or model check.** Defaults copy ROM payloads onto registered keys
  and leave bytes after the last key.
- `STATIC`: appending in place at the bank-7 terminator `0x6011fe20` collides with the next structure (fd1 header).
  Within the bank-7 scan, every no-UI-id key of at least 26 bytes (12 of 163) has outside references, so **no unused
  registered key was established**.
- `OBSERVED-EMU` (run 03, four-file capture): one labelled write of profile A's 26-byte codec v3 record at
  `0x62959b66`'s neighbourhood (`0x62959b65`), a menu-close save and a second session: the record is at M-image offset
  `+0x39465` (CRC `0xa7df`), image generation 2, halfword sum 0. Sol decoded all three M images independently.

## Sol's corrections, recorded here (the run files are not edited)

1. The 1,538 free key slots cover the six embedded streams only; with the 32 special records (`0x600e4b60`) and fd1's
   59, 1,447 slots are absent from the eight decoded streams. Occupancy is nominal, not availability across registry
   rebuilds. The width rule follows `FUN_60061333` (low bits `11` → 3). fd1's ROM cursor is `0x6011fe2c`.
2. Load/save paths differ: M/E (mode-1 saves at `0x60061183`), `0x38`, the merged `0x20000` store, and fd1 (its own save
   branch at `0x60063b5d`–`0x60063b63` → `0x6006126c`, so fd1 does have a save path; reachability open). Load also
   selects between copies by generation (`0x60060f69` can reject two valid copies with equal or non-adjacent
   generations), and M carries the generation across a default fallback. A changed descriptor size changes the
   validated span; compatibility across that is unverified.
3. (b2) is "none established within the bank-7 scan"; E and the merged store are unresolved. (b1) is bounded to the
   bank-7 collision. Reset, custom-mode, factory and other-firmware lifecycle claims are `INFERRED` or open.
   `options.md` misstates T16b (the cursor-editor boundary is open coverage; CRC rejection is only the corruption
   fallback) and T19 (Type 4 carries key `0x1cb4` and Type 5 names, not only UI ids).
4. The runtime slot is provisional: later registry rebuilds could clear it, bank-7 default lookup for a key absent from
   ROM is untested, and a hook store needs a save trigger. T4's 43-byte remainder stands; the added code is unsized.
   T4b orders the hook against the menu descriptor build, not the settings registry.
5. The mirror read used the wrong address (`0xA37066E5`; correct is `0xA37366E5`) and says nothing. Run 03 is the
   captured observation; run 01 lacks the four-file capture; the logger named `tools\bin\node26.cmd` explicitly.
   Initialize All Settings and orderly power-off were not tested. The manifest omits `om-emu/emu/bin/session.mjs`,
   `om-emu/emu/host/session.mjs` and `tools/bin/node26.cmd`.

## What this settles (`INFERRED`, Opus)

- **Option (b) is feasible in principle but less proven than (a).** The bank-7 tail (27.5 KB) is saved and reloaded
  with the bank, because load and save copy the whole area. But using it needs a new runtime registration (or a raw
  hook store) that must survive registry rebuilds, have a save trigger, and fit a packaging budget not yet sized; and
  its behaviour under reset, custom-mode, factory paths and future firmware is unknown. Option (a) has full emulator
  persistence evidence (T15) and a safe failure mode.
- **Q7 stays (a), as the owner decided.** The (b) evidence goes into the pre-hardware owner summary as information.
  No owner action is needed now.
- **Cheap follow-up:** Initialize All Settings on the tail (screen-matched walk), folded into the next emulator task.
