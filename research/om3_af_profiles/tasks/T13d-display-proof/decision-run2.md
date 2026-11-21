# T13d run 2 decision (Opus)

**CLOSED-PARTIAL.** Run 2 (Grok, v9, freeze `14414d46…df5b`, tags `t13d2-*`) stopped in the identity process at
`disp-seed-a:seed-a-e9`.

**What passed** (`OBSERVED-EMU`, from `work/out/t13d2-identity/log.jsonl`):
- **Core sessions.** Every operation of k1e, k2, candidate, zk1e and zcand passed.
- **`disp-seed-a`, e0 to e8.** All nine edges passed on owner, target, frame and the real-time deadline. The last
  samples were at 567.2–583.9 ms against the 599.61 ms bound. There were no `settle-late-return` rows.

**Where it stopped.** `seed-a-e9` is `s1 down` while AF-ON is held; e8 was `afon down`.
- **Target relation failed.** Owner 2, want `WRITER_A` `[17,2,3,0,3,0,3,0,0,0]`, got `[17,2,3,0,1,0,1,0,0,0]`.
  Bytes 4 and 6 fell from the seeded 3 to 1, the value of `ALL` and of the half-press target.
- **Unchanged.** The drawn frame (four boxes, sha `af6eb966…`) was the same as at e8.

**Decision.** The T13d correction round is already spent (v8/v9), so this is a second failure. The different approach
is **T13f**: a read-only diagnosis of the retained run, the accepted hook and the T9d reference, by Grok, reviewed by
Sol. It decides whether this is a harness defect, a wrong reference expectation, or a real behaviour of the
candidate. No harness change before T13f is decided.
