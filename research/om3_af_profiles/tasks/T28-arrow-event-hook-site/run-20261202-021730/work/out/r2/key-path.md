# Free Right chain (r2)

Sessions: stock `04` (`work/out/r2/04-stock/`, stdout `work/out/r2/cmd/04-stdout.txt`) and candidate `05` (`work/out/r2/05-cand/`, stdout `work/out/r2/cmd/05-stdout.txt`). The candidate presses the free Right after AF-ON has been released. Both free-Right downs follow the same chain. Probes are passthrough `observe` hooks. `hits.json` holds the recorded hits; `counts.json` holds the per-window counts, including windows where a name is absent.

UI_IN delivery, as the probes record it: a Right down arrives at `0x600460ff` with D0 `0x02000008`. The low byte is UI code 8. Up, down, and left use `0x02000005`, `0x02000006`, and `0x02000007`. The Right release uses `0x02010008`.

## Both calls out of the forwarder

`STATIC` `work/out/r2/ghidra-r2.txt` and `work/out/r2/static-bytes.txt` lines 497–498. Forwarder `0x601785a4`:

- at `0x601785c9` it calls `0x600460ff` with the full key code (observed return `0x601785d0`);
- at `0x601785d1` it calls `0x601777a4` (the table).

On the stock free-Right down both calls run. `fullcode` is entered once with D0 `0x02000008`, D1 0, A0 0, MDR `0x601785d0`, and the byte at `0xa31f1cca` equal to `0x77`. `table` and `module_entry` run once in the same window.

## Full-code function `0x600460ff`

`STATIC` `work/out/r2/ghidra-r2b.txt` lines 196–208. Inside `0x600460ff` the byte `0xa31f1cca` is compared with `0x77` at `0x60046108`.

- The not-equal return at `0x6004610c` (`fullcode_early`) has no count in session 04 or 05.
- `fullcode_past` at `0x6004610f` runs, with D1 `0x77`.
- `fullcode_hand` at `0x60046167` runs and calls `0x60047195`. `calls.tsv` gives `0x600460ff` as the only caller of `0x60047195` (`static-bytes.txt` line 497).

`0x60047195` is the handoff of the full key code. `STATIC` at `0x60047195` it loads the halfword at `0x6038705c`, compares it with 0 at `0x6004719d`, and on zero jumps to `0x60047292`, past the copy. The copy itself is `0x60047156(0x3fe, 8)` at `0x6004728c`, into the ring at `0x63ce001c`. `ring_copy` at `0x6004728c` has no count in either session, including the free Right that does move the point. The halfword was not sampled. The ring post is an entered function whose copy was not taken. It is not the GUI queue.

## Table and module

`0x601777a4` matches the press code against the table at `0x60240510` and calls `0x6002551e` at `0x601777cf`. Releases are `0x02010000|code` and are not table entries: the free-Right up enters `fullcode` with D0 `0x02010008` and does not enter `module_entry`.

`0x6002551e` is an observed entry. It reads mode byte `0xa340bf0c` (`STATIC`, the `movbu` immediate `fcaa0cbf40a3` at the entry, `static-bytes.txt` line 419). On the free Right, mode is 0 and the status at `0x601777d6` is D0 2. The success stores at `0x60025563` and `0x60025576` have no count in either session. Mode 0 does not take the mode-8 update, and this press does not show a successful return from `0x6002551e`.

## GUI send

The direction index 17 (`0x11`, message `0x900a` in the event map at `0x6150088c`) is not what this press passes to `sendEvent`. A run-1 `sendIndex: 0` summary counts only that nominal index. The sends that do run are the two below.

`calls.tsv` places the only direct callers of wrapper `0x610c7fa9` at `0x61081e41`, `0x61081e59`, and `0x61081e78`, inside the decompiled body of `0x6108166e` (`static-bytes.txt` line 501). The entry address `0x6108166e` has no count. The third call site `0x61081e78` has no count on this press. The first two sites do run.

`STATIC` `work/out/r2/ghidra-r2b.txt` lines 70–83. Each site sets A1 from the pointer returned by `0x610b9ea1` or `0x610b9ea6`, then calls `0x610c7fa9`.

Stock free-Right down, `hits.json`:

| call return | `*A1` | slot `[A0+0x44]` | `sendEvent` index | `sendEvent` MDR |
| --- | --- | --- | --- | --- |
| `0x61081e48` | `0x9f` | `0x624566b0` | `0x9f` | `0x610c8013` |
| `0x61081e60` | `0xaf` | `0x624566b0` | `0xaf` | `0x610c8013` |

`STATIC` `work/out/r2/ghidra-r2.txt` lines 270–280. The wrapper loads D1 from `(A1)` at `0x610c7fa9`, compares it with 1 at `0x610c7faa`, and returns at `0x610c7fae` when equal. These two calls are not equal to 1, so they continue. `[A0+0x44]` is the nonzero slot `0x624566b0`, so the return at `0x610c7fbc` is not taken (`wrap_slot` has no count). The `calls (A2)` at `0x610c8011` is `sendEvent` `0x611998ec`; the observed return is `0x610c8013`.

Event-map messages for those indices: `0x9f` → `0x9713`, `0xaf` → `0x9749`. The candidate free Right, after AF-ON release, repeats the same two sends (`05-cand/hits.json`).

## Dispatch, then the actuator

`STATIC` `work/out/r2/ghidra-r2b.txt` lines 124–143. Dispatch `0x610fd05c` calls the state logger `0x61293070` at `0x610fd138`. The observed return is `0x610fd13f`. D0 is the message from stack slot `0x18c`. A0 and A1 are the words at `0x603713b8` and `0x603713bc` (old state, new state).

Stock free-Right down, state log, all with MDR `0x610fd13f`:

| order | D0 | A0 | A1 |
| --- | --- | --- | --- |
| 1 | `0x9713` | `0x0108` | `0x0201` |
| 2 | `0x9749` | `0x0201` | `0x0201` |
| 3 | `0x9ab9` | `0x0201` | `0x0405` |
| 4 | `0xa308` | `0x0405` | `0x0405` |
| 5 | `0x9749` | `0x0405` | `0x0405` |
| 6 | `0x9749` | `0x0405` | `0x0405` |

`0x9713` moves `0x0108` (`SS_COMMON/ID_ST_CA_REQ_DISP`) to `0x0201`. `0x9749` stays in `0x0201`. `0x9ab9` then moves `0x0201` to `0x0405` (`SS_MENU_LV/ID_ST_MENU_DIRECT`). The candidate free Right records the same six lines. `sendEvent` is entered twice in the window, for `0x9f` and `0xaf`. The later log lines, including `0x9ab9`, are not matched to a further `sendEvent` entry in that window.

The actuator is the next observed movement call. `0x6119bed3` is entered with D0 `0x900a` and MDR `0x6119a51e`. That address is the instruction after `calls (A1)` at `0x6119a51c` (`ghidra-r2b.txt` lines 175–186). The `calls` uses the virtual at `[A0+0x4c]`. The `bne` at `0x6119a512` is not taken on this press: the word at `0x60379d40` compared equal to 0. `0x6119c01d`, the only direct caller of `0x6119bed3` in `calls.tsv`, has no count. `FUN_61257424`, which compares a parameter with `0x9713`, has no count.

Inside the actuator, `right_direct_af` `0x6119bf12` is entered with D0 `0x900a` and MDR `0x6119beed`, the return from `calls (A1)` at `0x6119beeb` (virtual at `[A2+0x74]`).

Samples (`04-stdout.txt` lines 15–17, `05-stdout.txt` lines 38–40): live point 526 → 529, screen shooting → direct, GUI `0x0405`. The byte at `0xa31f1cca` stays `0x77` and the mode byte stays 0.

## Release

Stock free-Right up: `fullcode` D0 `0x02010008`, no `module_entry`. One wrapper call has `*A1` `0x13` and `sendEvent` index `0x13` (message `0x900b`). A second wrapper call has `*A1` 1 and returns at `0x610c7fae`. The state log records D0 `0x900b` with A0 and A1 both `0x0405`.
