# T15a decision (Opus)

**ACCEPTED WITH CORRECTIONS.**

| Round | Review | Verdict |
|---|---|---|
| 1 | `run-20261124-211033-review` | REJECT: the generic writer-window coverage was omitted; the command records were reconstructed |
| 2 (correction) | `run-20261125-132857-review` | ACCEPT-WITH-CORRECTIONS |

The correction round is spent. Sol's three remaining corrections are recorded here, and they override the result:
1. **`gap.md` line 24.** Seven of the changed bytes are encoded, and five are not, including the two
   substitution-exception bytes.
2. **"Smallest" and "not derivable".** These claims are withdrawn. What is supported:
   - the simple equalities tested do fail;
   - a general reconstruction is not established;
   - 16, 24 and 40 bits are raw-storage budgets, not proven minima;
   - reconstruction fits hold only for the nine demonstrated exits.
3. **Execution evidence.** Capture in the correction round was incomplete, as disclosed. The round-1 command records
   are reconstructed, not captured.

**Established** (`OBSERVED-EMU` from the accepted run-4 identity; `STATIC` hook source and listings):
- **Encoded bytes.** Codec v2 stores the zone, size, per-bank position, dimension and step bytes that the editor
  changes.
- **The gap under the native writer.** The stock writer reads two changed bytes that codec v2 does not store:
  - `0x84d1[0]`, the target kind, with 0, 2, 3, 6 and 7 observed. Kind 2 forces position 526.
  - `0x1df1[0]`, the priority. It is copied when the conditional clear does not apply.
- **What else the hook can answer.** The hook's writer window can answer any `LAYOUT` cell, which adds
  `0x90d1[0]` (changed, not encoded).
- **Editor-only reads.** `0x88b2[0]` is read only by the editor (`MODE === 1`) and `initMirror`. The AF-ON paths
  substitute the bank position `0x5962[bank()]`.

**Owner decision (2026-11-25): "Store all four"** (`decision-owner.md`). Codec v3 stores `0x84d1[0]`, `0x1df1[0]` and
`0x90d1[0]` as raw bytes and `0x88b2[0]` as an 11-bit position, in the same 26-byte record. Next: T15 design v5 with
codec v3.
