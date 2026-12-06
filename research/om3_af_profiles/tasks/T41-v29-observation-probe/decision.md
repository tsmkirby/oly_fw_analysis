# T41 decision (Opus)

**Verdict: CLOSED. Design draft 2 (A) REJECT; the probe (B) ACCEPT-WITH-CORRECTIONS. Draft 3 waits for T42, which
establishes the stock routes and the consumer layout that draft 2 assumed.** Date: 2026-12-05.

Run `run-20261205-211258` was reviewed in `run-20261205-220410-review` (gpt-6.2-sol, model verified).

## Adopted reads (Sol: supported)

- **Row ids.** The AF Button page's row source: entry 27 at `0x61529ce8`, its pointer and count.
  - Candidate: `0x086A`, `0x086B`, `0x3D6F`, `0x3D70`.
  - Stock: `0x086A`, `0x086B`.
  - This is a firmware table read, stable across boots.
- **Chooser identity.** The chooser object (`slot = A1+4` at `0x611f7f6d`, object `slot - 0x28`) gives the parent UI,
  the title pointer and id, and the help list.
- **EVF.** The drawn help id (`0x063D` On, `0x0CB0` Off) is the selection witness. The committed value is
  `readGetter(0x4671, 0)`. `s.get(1947)` does **not** follow the setting.

## Not usable as designed (Sol: supported)

- **Chooser selection.** The byte at chooser +`0x4` is cursor movement, not Off/On. A Position Link highlight witness
  is still needed.
- **Stock seeding.** A `setKey` seed of the standard point is not what S1 publishes, and the direct editor replaces
  it. Stock references must use a route that publishes: editor navigation.
- **Custom zones.** With `0x5a11[5] = 1`, the dial reaches zone 6 but not 7–9. C2–C4 need another enabling setup.
- **Bypass.** `0x2c` does not take a setter write. The R4 selector cases stay OPEN unless a route is found.
- **The T33 skip.** It was not active in the probe, because the saved point was unset and the screen was not open. The
  producer comparison needs the active route.

## Sol's corrections, recorded

1. **A1–A4** are carried into draft 3:
   - composite checks, event identity and count, and actual starting state;
   - independent, discriminating consumer expectations;
   - the `test_v30` contract for the three R5 drops;
   - publishing stock routes, the T34 edge starts, and an R7 control or a plan amendment;
   - the R12 anchor fix and positive evidence of the T33 skip;
   - EVF drawn help with `0x4671[0]`;
   - Position Link highlight and commit/reopen witnesses;
   - page 27 against genuine stock and the T15 candidate;
   - R9, R10 and R11 persistence binding;
   - the T15 cascade and the authenticated run-4 comparison.
2. **B5–B6** concern the report's scope, labels and provenance, as Sol listed. They are recorded here, not re-run.
