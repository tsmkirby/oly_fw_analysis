# T18 decision (Opus)

**Verdict: CLOSED, REJECT on the record (after the one allowed correction round). The substantive findings below were
confirmed by Sol and are accepted as established; the open items move to a later task.** Date: 2026-11-30.

Run 1 `run-20261130-073639` (three starts): REJECT in `run-20261130-093403-review`. Correction run
`run-20261130-094730` (two of five starts): REJECT in `run-20261130-113701-review` (gpt-6.2-sol, model verified; all
850 output hashes, 37 sources and 2 inputs match). The project allows one correction round per task, so T18 is not
rerun. Sol's rejection rests on an incomplete re-enable comparison, the inherited save witness, and record errors. It
does not dispute the main results.

## Established (CONFIRMED by Sol in round 2, claims 1, 2, 5–17)

- `OBSERVED-EMU`: the AF-ON-only reads outside refresh windows reproduce T13d run 4 exactly (`0x1dd1`/`0x1e01`/`0x1e71`:
  seed-a and seed-b 38/31/45, k2 32/28/45, unpatched k1 0/0/38).
- `STATIC`: they come from the stock AF target writer `0x609b3c79`, reached from the overlay's added call at
  `0x60a8f3a9` (absent, `0xFF`, in the stock image) and from `0x609b3bbc`, which T14 guards with `0xa33f2cea == 1`.
  The session-specific cause of that byte is open. The converter's custom arm reads `0x1dd1[6–7]` and feeds the
  overlay builder's dimension fields.
- `OBSERVED-EMU`: with live C3 resized to 27×19 by the stock menu and the profile saved at 3×3, the converter reads
  returned the profile's 3 (from the mirror) at AF-ON down, up and S1 down. **The held AF-ON press published the saved
  profile, `19,0,7,0,3,0,3,0,0,0`**, matching the writer events. The live size never reached the consumer. AF-ON up
  restored the shooting target, as T17 recorded.
- `OBSERVED-EMU`: no setter was logged on AF-ON down, up or S1 down (setter instrumentation survived the hook, 77
  observed returns). The only `0x1dd1[6–7]` writes were the native size-menu commits.
- `OBSERVED-EMU`, with the hook-free K1e control: native OK clearing `0x5a11[7]` moved the live zone from C3 to 2 in
  both stock and candidate. Afterwards stock S1 publishes zone 2's target, while **the AF-ON press still publishes the
  saved C3 target** (kind 7), and the record still decodes to C3.

## Sol's corrections, recorded here (the run files are not edited)

1. Claim 3: seed-a has three writer-window reads per size index (six in all), each returning mirror 3 against live 1.
   Claim 4: unpatched k1 has 40 outside-window `0x1e71[0]` reads (38 `frame`, one `link`, one `assert`), all value 0.
2. The round-2 scripts enabled the inherited save witness (`session_v5.mjs` lines 292–317), which temporarily replaces
   the shared `hle.finish` during NAND saves; the statement that `h.finish` was left alone is inaccurate for those saves.
   The setup inventory omits the pose register-buffer writes and the two profile-byte destinations.
3. `avail.md` carries the size edit into the round-2 availability sessions in error: they opened from the pre-edit
   seed, with live C3 at 3×3. Several `caller2` values are stack guesses, not verified callers.
4. The overlay reader's data flow omits the `0xa031e925 == 0` prerequisite for the cache shortcut and D3's later uses
   (`0x60a8f234`, `0x60a8f24b`, cache store `0x60a8f270`). The writer's dimension stores can be replaced when
   `0xa33f2cbe == 1` (T14). `disasm-getfn-t9d.txt` is missing from the manifest. The round-2 ledger was appended to
   the run-1 ledger rather than kept apart.
5. The re-enable comparison (bit back to 1, then candidate AF-ON down/up/S1 and stock S1) was not obtained in round 2;
   run 1 has one candidate re-enable without held edges.

## What this settles (`INFERRED`, Opus)

- **The outside-window reads are harmless for the profile on the tested routes.** They come from stock writer code
  the overlay calls; the size slots that can differ are answered from the profile, and the published AF-ON target is
  the saved profile. No owner input is needed. The T13d "Record, don't fail" rule stays as it is.
- **Design point 4 (for the pre-hardware owner summary):** a profile keeps a custom zone after the user disables that
  zone in the menu, and AF-ON keeps using it. **Recommendation:** accept. The profile is independent of the shooting
  settings by design, and the target remains a valid custom target with its saved size. An alternative (fall back to
  All, or to the shooting zone, when the bit is clear) would need a hook change.

## Open (to a later combined emulator task)

- The press after the zone is re-enabled, with held edges, against stock.
- Why a session arrives at `0x609b3bbc` with `0xa33f2cea == 1`, and the `0xa33f2cbe` override.
- Rendered frame size during the held press (screenshots were not measured).
