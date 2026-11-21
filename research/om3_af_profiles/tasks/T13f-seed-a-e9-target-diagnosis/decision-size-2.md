# Owner decision on the AF-ON size bytes, second correction (2026-11-21)

This supersedes `decision-size.md` ("Match stock sizes") and the "Profile size must hold" part of `decision.md`.

**What was wrong with the earlier question.** The coordinator's description of stock was wrong: it said fixed-size
zones are always 1×1. Sol's review of T13d v10 (`run-20261121-170144-review`) and the T13b stock K1e records show
that the stock half-press record writer copies the `0x1dd1[0..1]` size cells into the record for every zone:
- All: `[14,2,2,0,27,0,39,0,0,0]`;
- Small, at `k1e-ke-s1-down`: `[36,1,3,0,3,0,3,0,0,0]`.

Only the later reconcile's converter gives the fixed zones 1×1. The accepted v7 hook already reproduces both steps
with the AF-ON profile's cells.

**Owner's answer: "Behave like stock".**
- The accepted v7 hook is kept unchanged, and the v10 hook change is withdrawn.
- On AF-ON takeover edges, the display checks expect the writer's record.
- While AF-ON stays the owner (after a reconcile), they expect the reconcile's 1×1.
