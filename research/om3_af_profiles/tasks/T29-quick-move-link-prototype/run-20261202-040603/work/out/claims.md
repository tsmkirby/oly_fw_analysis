# Claim log and quick moves

The hook keeps `{ event: 'claim', d0, site, word }` in memory and returns it from `qmLog()` (`work/scripts/afon_hooks_qm.mjs` lines 829 and 871). `work/scripts/qm_v1.mjs` never calls `qmLog()`. `session.jsonl` therefore has no claim row with site, D0 and `*A1`. The move rows and the wrapper hits are what the session wrote.

`STATIC`, same file lines 821–830. The two hooks are the call sites `0x61081e41` (first, the one that records a press) and `0x61081e59`. A call is claimed only when the owner byte is 2, MODE is not 1, and D0 is one of `0x100000a`, `0x100000e`, `0x1000012`, `0x1000016` or that code plus 1. The hook then `skip_call`. A press is pushed once, at the first site. A release is skipped and is not pushed. Any other call is `passthrough`, including every arrow while the owner byte is not 2.

The driver's `poster_call` observers sit on those same two addresses and are installed before the hook. `l.hook` replaces the observer. `q11` and `q12` have no `poster_call` hits. `q13`, which does not install the hook, has 30 of each. The candidate's D0 at the call site is not in `hits.json`.

## Quick moves in the session

`work/out/qm/q11-cand/session.jsonl` lines 14, 16, 18, 20, 22, 24, 26, 28 and 30. The emit at line 866 sets the key `step` twice, so the saved row keeps the step pair and not the name `qm-move`. Bank is 0. Step is `[3, 3]` on every row.

| from | to | step |
| --- | --- | --- |
| 400 | 403 | 3, 3 |
| 403 | 406 | 3, 3 |
| 406 | 523 | 3, 3 |
| 523 | 406 | 3, 3 |
| 406 | 403 | 3, 3 |
| 403 | 400 | 3, 3 |
| 400 | 397 | 3, 3 |
| 397 | 394 | 3, 3 |
| 394 | 391 | 3, 3 |

The last two Lefts leave the point at 391. They have no move row. Line 849 returns without an emit when the position does not change. The edge note stays in `qm.log`, which is not written.

`work/out/qm/q12-cand/session.jsonl`:

- Line 14. `step` is `qm-move-linked`, `from` 526, `to` 529. The emit at line 856 does not include bank or the step pair. The index change is +3, one column of the step `[3, 3]` recorded on the other moves.
- Line 17. Bank 0, `from` 400, `to` 397, `step` `[3, 3]`. This is the own-point move after the standard zone is All.

No other behaviour row in either session is a quick move. The free Right does not emit one.

## What reached the wrapper

Arrow D0 at `wrap_entry` (`0x610c7fa9`) in `hits.json`.

`q13` stock, owner 255, every held direction, both call arrivals: press and release as in `stock.md`, `*A1` 1. The free Right down, owner 255, is `0x1000016` with `*A1` `0x9f` then `0xaf`.

`q11` candidate. The only arrow D0 values at the wrapper are the free Right, and the QM step for that press has owner 0: down `0x1000016` with `*A1` `0x9f` then `0xaf`, up `0x1000017` with `*A1` `0x13` then 1. Every held window still runs the front end (`forward`, `fullcode`, `table`). The wrapper entries inside those windows are `D0` `0x3000065` with `*A1` `0xb0` or 1. That D0 is not an arrow code, so the hook does not claim it. The press codes `0x100000a`, `0x100000e`, `0x1000012`, `0x1000016` and the release codes `0x100000b`, `0x100000f`, `0x1000013`, `0x1000017` do not appear at the wrapper in any held window.

`q12` candidate. `a1-held-right` is the same shape: front end runs, wrapper sees only `0x3000065`, and the session records the linked move 526 → 529 while owner is 2. The free Right again reaches the wrapper with `0x1000016` / `0x9f` / `0xaf` while the QM step owner is 0, and live moves 529 → 532 with no quick-move row.

`a2-held-left` is the hold after the four dials, owner 2, screen staying on shooting, own point 400 → 397. Both the down and the up run `translate`, `forward`, `fullcode`, `table` and `lookup`. Neither has a `wrap_entry` and neither has a `send`. The release went through the front end and did not enter the wrapper.

## What that confirms

The per-call triple (site, D0, `*A1`) is not in the saved session, so it is not listed as a measured triple. The runs still separate the two questions the brief asks.

The release codes were claimed while the owner byte was 2. In stock those codes arrive at the wrapper with `*A1` 1. In both candidate sessions the same held-up windows run the front end and do not arrive at the wrapper with those codes, and the point moves only from the presses. The hook source is the skip that removes an arrow code, press or release, before the wrapper, and only while the owner byte is 2.

No claim ran while the owner byte was not 2. The free Right in both candidate sessions has owner 0 on its QM step, reaches the wrapper with the right press and its release, moves the live point on the stock path, and writes no quick-move row. The hook source passes the call through when the owner byte is not 2.
