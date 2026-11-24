# T13d run 3 decision (Opus)

**CLOSED-PARTIAL.** Run 3 (`run-20261124-161518`, Grok, v11, freeze `80e9f493…2a49`, tags `t13d3-*`) stopped in the identity
process on the session-end recorder check `disp-seed-a-refresh`. The other five processes were not started, as the
brief requires.

**What passed** (`OBSERVED-EMU`, `work/out/t13d3-identity/log.jsonl`):
- **Core sessions.** Every operation of k1e, k2, candidate, zk1e and zcand passed (326 rows).
- **`disp-seed-a`, all twelve edges e0 to e11.** They passed on owner, target, frame and the real-time deadline,
  including e9 and e10 under the "Behave like stock" expectation. There were 20 `settle-late-return` rows, and every
  sample was within the bound.

**Where it stopped.** `disp-seed-a-refresh` failed the `refresh_v4` rules with 84,904 problem strings. The persisted
record (`refresh-disp-seed-a.jsonl`) has 33 windows, 779 calls inside windows, 1,754 categorized outside calls and
63,967 orphans (firmware getter calls outside any window with no declared category). About 20,900 calls have a null
return, including calls inside windows. No return hook was refused.

**Why this is new.** No earlier real run completed a display session. T13 faulted, run 1 stopped at e1 and run 2 at
e9, so the recorder's rules (from T11: null and orphan records fail) had never met live firmware. T13c finding 3 says
non-sentinel getter entries are firmware calls and are kept.

**Decision.** This is the third failure of T13d. The different approach is **T13h**: a diagnosis by Grok of the
retained refresh record, with limited read-only emulator observation, reviewed by Sol. It finds what the orphan and
null-return records are and why they occur. Then it describes recorder rules that keep the rules' intent and that live
firmware can meet. No harness change before T13h is decided. Any relaxation of an acceptance rule goes to the owner.
