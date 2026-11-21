# e8 after-state to e9 after-state

Session `disp-seed-a`, tag `t13d2-identity`. Row ids are `log.jsonl` line numbers and `session-disp-seed-a.jsonl` line numbers. Times are `lab_time` nanoseconds.

Edge 9 is `s1 down` while the owner is already 2 (`lib_valid_t9d.mjs` `EDGES[9]`, `OWNERS[9]`). The gate captures `before`, delivers the key, runs the edge window, then captures `after` (`gate_v3.mjs` lines 52–75).

## Anchor: e8 after-state

`log.jsonl:354` `after`. Owner 2. Target `[17,2,3,0,3,0,3,0,0,0]`. Half-press buffer `[14,2,2,0,1,0,1,0,0,0]`. Frame sha256 `af6eb966a3ebdee29457d6ac1e5f405536a92102f8d99f1760821de3655e2457`, four boxes 19×21, 444 pixels.

The writer row that produced this target is `session-disp-seed-a.jsonl:34` (`step` `writer`, bytes `[17,2,3,0,3,0,3,0,0,0]`, bank 0). It is emitted from the key delivery, before this after-capture. The session log has no `settle-late-return` row for `seed-a-e8`.

## Events between the two after-states

1. `log.jsonl:355` `before`. Same owner, target, half-press buffer, and frame sha256 as `log.jsonl:354` `after`. This capture is before the `s1 down` delivery.
2. Key delivery `s1` `down`. The session log has no row for this delivery. It has no `writer` row and no `writer-skip` row after line 34.
3. Edge window. `log.jsonl:355` `settle.t0` is `10245251480`, `boundNs` is `599607940`. The sixteen sample times are:

| # | lab_time | session row |
| --- | --- | --- |
| 1 | 10278617120 | |
| 2 | 10311982760 | |
| 3 | 10362031220 | |
| 4 | 10395396860 | |
| 5 | 10428762500 | |
| 6 | 10462128140 | |
| 7 | 10495493780 | |
| 8 | 10528859420 | |
| 9 | 10578907880 | `session-disp-seed-a.jsonl:35` `settle-late-return`, predicted `10562225060`, `overNs` `16682820`, `cap` `10844859420` |
| 10 | 10612273520 | |
| 11 | 10645639160 | |
| 12 | 10679004800 | |
| 13 | 10712370440 | |
| 14 | 10745736080 | |
| 15 | 10779101720 | |
| 16 | 10812467360 | |

Sample 9 is the only e9 sample whose return time differs from the predicted frame boundary. It is still below `t0 + boundNs`.

`log.jsonl:355` `after.readBank` is 0. `before.readBank` is null. The profile reader’s zone or position notes during this operation all named bank 0.

## Anchor: e9 after-state

`log.jsonl:355` `after`. Owner 2. Target `[17,2,3,0,1,0,1,0,0,0]`. Half-press buffer still `[14,2,2,0,1,0,1,0,0,0]`. Frame sha256 still `af6eb966a3ebdee29457d6ac1e5f405536a92102f8d99f1760821de3655e2457`, same four boxes.

Bytes that differ from the e8 after-state: index 4, `3` to `1`; index 6, `3` to `1`. Indices 0, 1, 2, 3, 5, 7, 8, and 9 are unchanged.

`log.jsonl:355` `pass` is false. The only problem is the target relation. `session-disp-seed-a.jsonl:36` is `step` `done`, `ok` false, and it is written after this after-state, when the executor throws.

## Writer rows in the whole session

| session line | bytes | next session row |
| --- | --- | --- |
| 30 | `[17,2,3,0,3,0,3,0,0,0]` | line 31 `settle-late-return` `seed-a-e2` |
| 32 | `[17,2,3,0,3,0,3,0,0,0]` | line 33 `settle-late-return` `seed-a-e7` |
| 34 | `[17,2,3,0,3,0,3,0,0,0]` | line 35 `settle-late-return` `seed-a-e9` |

Three writer rows, three edges where the owner enters 2 (e2, e5, e8). None of them falls between the e8 after-state and the e9 after-state.

## Refresh and getter records

`out/t13d2-identity/` has no `refresh-disp-seed-a.jsonl`. The executor writes that file after the operation loop (`exec_v3.mjs` lines 181–194) and throws on the failing operation before that (`exec_v3.mjs` line 170). The operation row’s keys are `id`, `session`, `pass`, `problems`, `commit`, `sourceMap`, `settle`, `before`, `after`, `ident`. It does not carry getter calls.
