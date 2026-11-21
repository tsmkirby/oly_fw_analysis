# Owner decision on the AF-ON size bytes, corrected (2026-11-21)

This supersedes the "Profile size must hold" part of `decision.md`.

**Why the question was asked again.** While preparing the hook fix after T13g, the coordinator found that the first
question had left out the stock rule:
- **Converter.** The stock converter `0x609b3ecd` always sizes the fixed zones 1×1: 0 All, 1 Single, 2 Small,
  3 Cross, 5 Mid and 10 Large. Only the custom zones 6–9 read `0x1dd1` cells, at indices 2k and 2k+1 (T5
  `target-bytes.md`; T14 `listings/converter.txt`).
- **Seed.** The seeded profile A is a Small zone.
- **Hook.** The v7 hook's 3,3 at takeover came from the profile cells, which stock firmware ignores for Small.

**Owner's answer: "Match stock sizes".**
- Fixed-size zones keep the stock 1×1 at every edge.
- Custom zones use the profile's sizes.
- The hook's writer must not put the profile's size cells into fixed-size zones.
- Display checks expect the T9d record (`SMALL` for seed-a, owner 2).
