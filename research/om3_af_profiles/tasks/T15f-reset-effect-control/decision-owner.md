# T15f owner decision: factory reset and the AF-ON profile

**Decision (owner, 2026-11-28):** keep, like stock. `Initialize All Settings` keeps the AF-ON profile, as the stock reset
keeps `0x5b82` and its unnamed cells (T15e, T15f).

**Options put to the owner:**
1. **Keep, like stock.** Chosen.
2. **Erase on reset.** This would need the dialog's handler traced, then hook code.
3. **Defer the reset check.**

**Consequences for T15** (Opus):
- **The reset check.** The `resetCells` relation (all 16 cells zero) is replaced by `resetKept`. It checks two things:
  - the cells and the mirror equal their state before the reset;
  - the reset ran. The C1 witness `0x8b54[163]` must be back at its fresh-boot value and differ from its value before
    the reset.
- **The wait.** It is now 1,500 ms, as in T8c.
- **After the reset.** `pao-rs-back` checks that nothing changed. The presses after the reset expect profile A, and
  `p-a-reopen` expects profile A to reload.
- **The hook is unchanged.**
- **For the user.** The profile is cleared through the AF-ON menu, not by a factory reset.
