# T28 decision (Opus)

**Verdict: CLOSED, REJECT on the record after the correction round. The findings Sol confirmed are established; the
quick-move interception point is identified.** Date: 2026-12-02.

Runs: `run-20261202-012506` (four starts incl. one dry import) reviewed in `run-20261202-020426-review` (REJECT);
correction round `run-20261202-021730` (two further starts) reviewed in `run-20261202-025652-review` (REJECT on
completeness). gpt-6.2-sol, model verified; isolation clean; OM-Emu matches its pin; Ghidra read-only.

## Established (Sol: CONFIRMED unless marked)

**The free Right (stock, shooting screen).**
- UI_IN delivers the full key `0x02000008` to `0x600460ff` (return `0x601785d0`); the forwarder then calls the table
  `0x601777a4`. At `0x60046108` the byte `0xa31f1cca` is compared with `0x77` (it is `0x77` throughout); `0x60047195`
  copies an 8-byte record only when the halfword `0x6038705c` is nonzero (no copy observed). `0x6002551e` is an observed
  entry (mode byte `0xa340bf0c` = 0, status 2); its success stores were not hit.
- The GUI sends are index `0x9f` (message `0x9713`) and `0xaf` (`0x9749`), from the `sendEvent` wrapper `0x610c7fa9`
  called at `0x61081e41`/`0x61081e59` (returns `0x61081e48`/`0x61081e60`; `sendEvent` `0x611998ec` returns to
  `0x610c8013`). `0x9713` moves `0x0108` → `0x0201`, `0x9749` stays, `0x9ab9` moves `0x0201` → `0x0405`
  (SUPPORTED-NOT-INDEPENDENT). The actuator `0x6119bed3` (via `calls (A1)` at `0x6119a51c`, vtable slot `+0x4c`) and
  `right_direct_af` `0x6119bf12` are entered with D0 `0x900a`; live 526 → 529.

**The held press (stock and candidate, all four directions).**
- Every held down reaches the same front-end stages (forwarder, full-code call, table, module entry, lookup). GUI stays
  `0x0108`, the live point is unchanged; stock owner `0xff`, candidate owner 2 (SUPPORTED-NOT-INDEPENDENT, sampled).
- **The held press stops at the `sendEvent` wrapper.** It is called from `0x61081e41` and `0x61081e59` with a
  direction-correlated D0 (`0x100000a` / `0x100000e` / `0x1000012` / `0x1000016`). A1 points to `0x6246593c` and
  `0x62465954`, whose words are 1, and `0x610c7faa`/`0x610c7fae` returns when `*A1 == 1` — in all eight trials. On a
  free Right the same words are `0x9f` and `0xaf` and `sendEvent` is called. The null-slot return (`[A0+0x44] == 0`) is
  not taken. The earlier attribution to a compare inside `0x6108166e` is withdrawn.
- `STATIC`: the seven listed sites' complete byte spans and signed REL32 displacements to `0x61aa4800` match the image
  (`work/out/r2/sites.md`); encodings: `0xdd` seven-byte `call`, `fc ff` six-byte `calls`, `0xdc` five-byte `jmp`.
- The lookup `0x610831e6` returns `0x3b` for every direction; its caller returns that value untested.

**S1 from the shooting screen (K1e reference: T8 overlay, inherited H construction, pose stand-in, no
`afon_hooks_v14`).** A free Right moves 526 → 529; after returning to shooting, S1 down enters the writer
`0x609b3c79` once, the staging store at `0x609b3d3d` writes 529 to `0xa33f2ce0`, and the consumer store at
`0x60903e5f` writes 529 to `0xa33ca384`. The moved point publishes.

## Sol's round-2 corrections, recorded here (not re-run)

1. The application handoff from UI_IN to the wrapper's callers, and the shooting-state callback that links the queue to
   the actuator, are unresolved; the producer of the two argument words (1 when held, `0x9f`/`0xaf` when free) is
   unidentified.
2. Absence claims are bounded to the installed probes and the recorded windows (80 ms down, 280 ms up). `0x3000065` is
   D0 at the wrapper entry, not at `sendEvent`. Index `0xb0` (`0xf001`) is sent on AF-ON down; the cause of its later
   sends during held up/down is open.
3. The translate entry carries raw D0 codes 5–8 and its caller skips the post only on a zero result; the full-code and
   ring-entry stages have no span or reach figures; consumption claims are limited to the established downstream
   effects.
4. The candidate write inventory still omits `applyWriter`'s staging restore, dirty-byte restore and flag clear/restore
   (and aliases).
5. Records: run 1's `hash-manifest.mjs` was revised in place; some source hashes are missing.

## For the quick-move design (`INFERRED`, Opus)

- **Interception point.** The two wrapper call sites `0x61081e41`/`0x61081e59` see every held arrow with its direction
  in D0, and are exactly where stock drops it (`*A1 == 1`). A native hook there — or at the wrapper entry, filtered on
  the owner byte being 2 and `*A1 == 1` — can claim the held arrow without disturbing a free press (which carries
  `0x9f`/`0xaf` and continues to the stock path). Both are within REL32 reach of the section-10 tail.
- **What quick move then does.** Move the AF-ON point (the mirror position) by the active step, clamp to the grid, and
  republish the AF-ON target (the candidate already republishes on AF-ON down). The stock edge clamp and step are
  known from T25.
- **Open for the build.** Why the argument word is 1 while AF-ON is held (its producer); whether the `0xb0` sends need
  handling; the save point for a moved AF-ON point. These are settled by building and testing it in the harness.
