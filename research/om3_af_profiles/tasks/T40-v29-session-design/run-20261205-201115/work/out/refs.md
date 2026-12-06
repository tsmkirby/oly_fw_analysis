# References

`STATIC` unless marked `INFERRED`. §4 says the identity order is the T15 list, then `v-k-free`, `v-k-edges`, `v-k-bypass`, `v-k-link`, `v-k-linkpub`, `v-k-sd`, `v-k-reg`, then "the candidate sessions", so that every `ref:` names an earlier session. The candidate order is not a list. `plan_v16.mjs` does not contain these sessions, so the plan validator's "earlier in this plan" rule (`plan_v16.mjs:631-633`) has nothing to check yet.

A ref is counted when §1 or §3 names another session or another op as the source of an expected value.

| Ref as written | Earlier session in the §4 stock prefix? | Op that records the field | Field is on that op's capture? |
|---|---|---|---|
| `v-q-steps`: `ref:self`, the publication before the hold | Same session. §4's sentence requires an earlier session. An earlier op in this session can be named. | Not named. The hold's AF-ON down, or a `check` before the arrow, would hold `target`. | `target` is on every state (`state_v1.mjs:65`). |
| `edge`: "ref: session and op", the stock stop | `v-k-edges` is in the prefix. The prose does not write that id on the check. | Not named. | Stock stops are in `slots` (`0x88b2`, `0x5962`) on every session. A `move.to` is on `qmrec` only if `v-k-edges` is `v29`. |
| `v-q-bypass`: the stock bank | `v-k-bypass` is in the prefix. | Not named. | `readBank` is null when `hooks` is false (`real_v25.mjs:438-443`). The bank is which `0x5962` index changed, and those slots are captured. |
| `linkPub`: stock control with AF-ON's zone at P1, then P2 | `v-k-linkpub` is in the prefix. | "S1 down", no id. Two points need two ops. | `target` is captured. |
| `linkAll`: "the unlinked control at the same mirror" | No session id. | No op id. | `target` would be the field. Nothing names who records it. |
| `v-p-link` compared with `v-k-link` for `0x8b54[1338]` and ordered writes | `v-k-link` is in the prefix. | Not named. | `work1338` is on `qmrec` only if `v-k-link` is `v29`. Ordered writes of `0x8b54` are not in the watch ranges (`afon_hooks_v15.mjs:731-740`). |
| `v-p-open`: `v-p-save`'s after-move publication | `v-p-save` is a candidate. §4 does not order the candidates. The session does say `nvramFrom: v-p-save`, which forces `v-p-save` earlier in whatever plan contains both. | "after-move", no id. The move's arrow down is the op whose `after.target` changed. | `target` is captured. `nvramFrom` copies the earlier session's NVRAM document (`exec_v23.mjs:342-345`, passed in at `real_v25.mjs:135`), not the publication bytes. The publication still has to be a ref to an op. |
| `v-p-v3-open`: `nvramFrom: v-p-v3` | Same situation: `nvramFrom` orders them; §4's candidate list does not. | The `decodesTo` ref is the mirror of `v-p-v3`'s stored op, and that op is not named. `decodesTo` reads `mirror71` of the named op (`relations_t29_v1.mjs:193-196`). | `mirror71` is on the full state of a persistence op. |
| `v-p-new-open`: "Reload decodes link true" | No `nvramFrom`. No ref. | None. | A `decodesTo` needs `session` and `op` (`relations_t29_v1.mjs:194`). |
| `v-p-row` baseline: sealed T15 candidate page-27 texts, ignoring row 4 by id | Not a session in §4. The sealed candidate is outside this plan's ref rule. | Not an op of a v29 session. | Drawn texts exist on T15 persistence ops that set `screenText`. No relation ignores one row by id (`relations_t29_v1.mjs:123-127` compares the whole list). |
| R12: each candidate op equals `v-k-sd` at the matching op | `v-k-sd` is in the prefix, so the session is earlier. | "the matching op" needs the same op id in both sessions. The prose does not list them. | `target` and `halfTarget` are on every state. `0xc021`, `0x1e71`, and publics 25, 536, 1712 are on `qmrec` only for a `subjectFrom` session (`real_v25.mjs:532`), and only as the after-sample on `q.cells`. `0x90a1` is not recorded. |
| R13: `v-q-reg` equals `v-k-reg` on every op, except page 27 row 4 by id | `v-k-reg` is in the prefix. | Every op, so the ids have to match. Not listed. | `target` and `screen` are on every state. Texts require `persist` and `screenText`. |

`INFERRED` The stock prefix does make `v-k-free`, `v-k-edges`, `v-k-bypass`, `v-k-link`, `v-k-linkpub`, `v-k-sd`, and `v-k-reg` earlier than every candidate, once those ids are actually placed in that order. The refs that fail the §4 sentence on the page as written are:

1. `ref:self` on `v-q-steps` (same session, and no op id).
2. `linkAll` (no session, no op).
3. `edge`, the bypass bank, `linkPub`, and the `v-k-link` working-copy compare (session can be inferred from the heading, op is absent).
4. `v-p-open` and `v-p-v3-open` (ordered only by `nvramFrom`, op absent).
5. `v-p-new-open` (no `nvramFrom` and no ref).
6. The page-27 baseline (a sealed T15 capture, not an earlier session of this plan).
7. R12 and R13 (session is earlier; op ids and the row-4 exception are not a ref the current judges can evaluate).

`STATIC` `v-k-free` is the stock-step reference for `free` (`SESSIONS.md` §3). It is in the prefix. The `free` kind does not name a `session` and `op` field, so the step is a literal that the author would copy from that session's slots. The recording op is "free arrows", with no id.

`STATIC` A non-persistence stock session's state is not copied into `persistRec`. It is on the identity row (`exec_v23.mjs:225-226`). A judge that only calls `judgePersist`'s `ref()` (`relations_t29_v1.mjs:53`) sees persistence sessions. `v-k-linkpub`, `v-k-edges`, `v-k-bypass`, `v-k-link`, `v-k-free`, and `v-k-reg` are not described as persistence sessions. `v-k-sd` is ("persistence stock"). The others need the identity row, or they need `persist: true`, before a `decodesTo`-style ref can see them.
