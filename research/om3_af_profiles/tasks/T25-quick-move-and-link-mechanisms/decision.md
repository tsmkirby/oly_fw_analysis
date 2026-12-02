# T25 decision (Opus)

**Verdict: CLOSED, REJECT on the record after the correction round. The findings Sol confirmed or supported are
established, scoped as below. No further round (one per task).** Date: 2026-12-02.

Runs: `run-20261201-231857` (round 1, four starts) reviewed in `run-20261201-235800-review` (REJECT);
`run-20261202-002024` (correction round, two further starts) reviewed in `run-20261202-005543-review` (REJECT).
gpt-6.2-sol, model verified; isolation clean; OM-Emu and the run-11 harness match their pins and seal.

## Established (Sol: CONFIRMED or SUPPORTED-NOT-INDEPENDENT; `OBSERVED-EMU` unless marked)

**Arrows (owner item 7)**
- From the stock shooting screen (stills, P), the first arrow press opens the direct target screen and moves the
  point in the same press (Small: ±3 columns, ±117 = ±3 rows). Single uses step 3,3. C1 sets step 1,1 (T17).
- Right is message `0x900A`. The move reaches the actuator, wrapper, commit, and three setter writes:
  - working copy `0x8b54[1338]`;
  - `0x5962[0]`;
  - `0x88b2[0]`.
  All three carry the new index (`A1 = 0x211`, 529). The route between `right_direct_af` and `0x603fc320` is not
  fully traced.
- `STATIC`: the fixed arrow event indices and messages match `playui.mjs` and the image's event map. Whether another
  GUI state or button assignment gates dispatch is open.
- AF-ON held, all four directions, stock and candidate: no change to the sampled live state, no entry at the
  instrumented movement functions, and zero CPU data accesses at the owner byte's two aliases. Where the held press
  goes is not identified.
- Candidate (`afon_hooks_v14`): owner byte `0xa031ed04` goes `0xFF → 2 → 0` over AF-ON down and up. The consumer
  position goes `526 → 400` (the mirror point) `→ 526`. A free Right afterwards moves live `526 → 529`. The display
  getter reads the owner byte (hook source). The owner byte is a candidate hold signal. Whether the held-arrow path can
  read it is open.

**Position (owner item 6)**
- One live grid index serves every preset zone. The active-bank seek reaches All in one detent. The index is kept
  through All and back to Single (sequence `424 → 307 → 190`, then All and Single keep 190; run 1's ring keeps 409
  across six presets). Kind is 2 only while the zone is All. C1 uses the same live cell (C2–C4 not exercised).
- Edge: Single and Large walks both stop at column 37 of the 39-column row. `STATIC`: bound-and-snap code exists
  (`0x603f42e5`), and `0x603f4223` adjusts only zone types 6–9. Whether a size-dependent limit coincides with the step
  grid is open.
- Standard-position source, landscape, Orientation Linked: the live `0x88b2[0]`, equal to saved `0x5962[0]`. The bank
  map reconciles T7's change indices (1/5/3 linked, 1 unlinked) with T8c's saved indices (0/4/2 linked, 0 unlinked).
- `STATIC`: the `0x1dc1[0]` portrait gate is confirmed. The T3m copy roles are preserved: entry snapshots are restored
  to the shadow and global record, and object `+0x42` gets the half-press position.
- `STATIC`: the half-press writer reads live `0x88b2[0]` (526 for kind 2) and stores into staging `0xa33f2ce0`. The
  consumer is `0xa33ca384`.
- Five S1-down captures, all started in the direct editor (they also dismiss it): no writer entry and no watched
  consumer store. Publication on a press from the shooting screen, and under the overlay-backed hook-free K1e
  reference (which T8c found does publish), is not measured here.

**Codec (`STATIC`, `codec_v3.mjs`)**
- 200 of 208 bits are used. The 8 spare bits are byte 25, outside the CRC. The 4 pad bits are CRC-covered and must be
  zero. Version 3 only.
- A set spare bit keeps the CRC valid but triggers the current `null` ("no profile") fallback. A link flag there needs
  a decoder change.

## Sol's round-2 corrections, recorded here (not re-run)

1. Q1–Q2: the firmware dispatch for each held direction, the display refresh path, and staging versus consumer are
   incomplete. Scope button-assignment and owner-access conclusions to what was measured.
2. S1: all five traced downs began in the direct editor. Publication from the shooting screen and in K1e stays open.
   The common column-37 stop and C2–C4 coverage are qualified.
3. **Selector (WRONG as a complete rule).** At `0x603f408f`, UI `0x2c` or `0x3b69` returning 1 bypasses the portrait
   branches and uses `0x59a1[1]` for the landscape change test. The other branch uses `0x59a1[0]`. `0xe1f1[0] = 0`
   supports the observed saved choice. The source of the `0x3ba0` value is open. Item 6's mapping must state that AF-ON
   keeps its own zone type at the standard position.
4. Records: round 2 changed three run-1 files in place (to be restored from the archive). The inherited write
   inventory omits the pose-injection buffer and the candidate writer hook's staging, flag and consumer writes.

## Mapping to the owner's items (`INFERRED`, Opus; no design chosen)

- **Item 7, quick move.** Stock already moves the standard point on a free arrow press. While AF-ON is held, the press
  reaches none of the movement functions in stock or candidate. The AF-ON side must therefore claim the held arrow
  somewhere before or at dispatch and move the AF-ON point, with the owner byte as the candidate signal. The
  interception point is the main open design question.
- **Item 6, position link.** Linked: AF-ON uses its own zone type at the standard live index `0x88b2[0]` (one index
  for every preset zone). Standard All: kind 2 with the index kept, so AF-ON uses its own saved point, and quick move
  moves that point. Back to a point zone, the kept index resumes the link with nothing lost. The link flag needs a
  codec change (spare byte 25 plus decoder acceptance, or a version 4).
- **Next.** These open points are measured by building the behaviour in the emulator harness (Opus writes it, as for
  `afon_hooks_v14`), not by another survey task.
