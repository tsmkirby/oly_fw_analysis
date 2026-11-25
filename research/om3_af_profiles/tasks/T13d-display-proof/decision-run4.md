# T13d run 4 decision (Opus)

**ACCEPTED WITH CORRECTIONS: the display stage is accepted on the emulator.** Sol's review `run-20261124-200357-review`
(ACCEPT-RUN-WITH-CORRECTIONS) verified the records independently:
- all 308 manifest entries and the 517-file freeze `28226bd5…d6cb`;
- the identity seal `3d82b502…c748`;
- every inventory chain and every refresh record.

**Which decisions it is accepted under.** Grok's run `run-20261124-192825` (v12, tags `t13d4-*`) is accepted under the owner's
decisions "Judge real times", "Behave like stock" and "Record, don't fail". No rerun is needed.

**What passed** (`OBSERVED-EMU`):
- **All six processes** ended `ok`, `valid` and `real`, with no problems.
  - **Identity** ran 436 of 436 operations against 1,862 relations, with 0 failed, and sealed the identity.
  - **Proof** reproduced 324 of 324 operations, with 1,096 relations and 0 failed.
  - **The four display processes** (seed-a, seed-b, k2, k1) reproduced 30, 30, 29 and 23 operations.
- **The display edges (48 in all).** Owner, target, frame, preservation and the actual-time deadline all hold. The
  latest sample came at 583.9 ms against the 599.6 ms bound.
  - 78 shots returned later than predicted, and every one was still within the bound.
  - Seed-a shows the stock writer record on takeover edges 2, 5 and 8, and the stock reconcile record on held edges
    9 and 10.
- **The refresh records (8 files).** Every window is closed and stamped. There are no orphans, no null returns and no
  refused returns, and only declared categories appear. Each display process's record is byte-identical to the
  identity's record for that session.

**Report corrections** (recorded here; there is no Grok correction round, since T13d's correction round is spent):
1. **Finding 5 and section 8.** The identity edge rows and the display-process edge rows are not whole-object
   JSON-equal. The observations, timing, identities and relation sources agree. `sourceMap.fields` differs by design:
   the identity records `"recorded (identity pass)"`, while reproduction records a field-source object.
2. **Deviation from brief section 0.** Grok wrote a short-lived summary script, used it, and deleted it. Its
   transcript says this happened after all six processes had exited, while it was writing the report. The location
   and timing of those files are not recorded.
   - **What the records show.** The workspace isolation audit shows 0 violations and no remaining change, and every
     run output was written by the launcher and verified by Sol.
   - **What remains unproven.** That no other process ran is supported by the records, not independently proven.
   - **Status.** This is a brief violation and is recorded as one. It does not touch the run's evidence.

**What this does not establish** (Sol, "Alternative explanations"):
- **Out-of-window reads that stock does not make.** The run does not show an absence of AF target/display reads
  outside the refresh windows.
  - In the edges, `0x1dd1` and `0x1e01` are read outside windows in all three AF-ON sessions (38/31, 38/31, 32/28).
    Stock `disp-k1` reads them 0 times. All four read `0x1e71`.
  - **Possible cause, unverified (`INFERRED`).** The stock writer runs for AF-ON outside the refresh function, and
    the hook's writer window answers exactly these keys.
- **Wider scope.** The run does not establish hardware behaviour, the stock AF-ON press reference, the lifecycle or
  persistence requirements, or completion condition A.

**Next:** the remaining requirements for condition A, persistence and lifecycle first.
