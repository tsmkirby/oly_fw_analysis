# Held arrow presses (r2)

Stock session `04` and candidate session `05`. AF-ON is held, then up, down, left, and right are pressed and released. The candidate uses `afon_hooks_v14` unchanged. The same `work/scripts/t28-r2.mjs` probes both sessions.

## Hold state, both sessions

Samples are taken before and after each arrow, while AF-ON stays down. `pressed` is `["afon"]` on every held before and after sample, and is `[]` only after the AF-ON up.

| | stock `04-stdout.txt` lines 23–41 | candidate `05-stdout.txt` lines 19–37 |
| --- | --- | --- |
| GUI | `0x0108` `SS_COMMON/ID_ST_CA_REQ_DISP` | same |
| screen | shooting, and it stays shooting | same |
| live point | 529, unchanged by any held arrow | 526, unchanged by any held arrow |
| owner `0xa031ed04` | 255 (`0xff`) | 2 while held, 0 after AF-ON up |
| byte `0xa31f1cca` | 119 (`0x77`) | 119 (`0x77`) |
| mode `0xa340bf0c` | 0 | 0 |

The candidate live point is 526 because the free Right in that session comes after the hold. The stock free Right comes first and leaves the point at 529. Neither hold moves the point or the screen.

The candidate owner write is in `05-cand/watches.json`, window `afon-down`: PC `0x60a8f213` stores byte 2 at `0xa031ed04`. The four held-arrow windows record no owner, consumer, or mirror access.

## What still runs on every held down

Each of the four downs, in both sessions, enters each of these once. Counts are `counts.json` keys `held-<dir>-down|<name>`.

| stage | address | stock D0 | candidate D0 |
| --- | --- | --- | --- |
| forwarder | `0x601785a4` | the full key | the full key |
| full code | `0x600460ff` | up `0x02000005`, down `0x02000006`, left `0x02000007`, right `0x02000008` | same |
| past the `0x77` test | `0x6004610f` | D1 `0x77` | same |
| call to `0x60047195` | `0x60046167` | the full key | same |
| table | `0x601777a4` | the full key | same |
| module entry | `0x6002551e` | up 8, down 9, left `0x0a`, right `0x0b`; mode 0 | status path matches |
| module status | `0x601777d6` | D0 2 | D0 2 |
| lookup | `0x610831e6` | D0 `0x55`, D1 `0x32` `0x33` `0x34` `0x35` | the wrapper path matches; lookup return is quoted from stock |
| lookup return | `0x6108306a` | D0 `0x3b` | same shape in stock |

`fullcode_early` (`0x6004610c`), `ring_copy` (`0x6004728c`), `module_zero` (`0x60025563`), and `module_count` (`0x60025576`) have no count in either whole session. The module call is an observed entry with status 2. The success stores do not run. The ring copy does not run. Both facts are true of the free Right as well, so neither one is the held-press divert.

The lookup return `0x3b` is the same for all four directions and for the free Right. `STATIC` `ghidra-r2.txt` lines 352–355: the caller at `0x6108306a` does `mov D0,D2; mov D2,D0; ret` and does not compare that return value.

## Last stage, and the condition

The poster entry `0x6108166e` has no count in either session. Its call sites do run. On every held down, both sessions enter the wrapper from `0x61081e48` and from `0x61081e60`.

Stock and candidate, both call sites, `*A1` is 1 and `[A0+0x44]` is `0x624566b0`:

| direction | D0 at the wrapper | `*A1` | early return |
| --- | --- | --- | --- |
| up | `0x100000a` | 1 | `0x610c7fae` |
| down | `0x100000e` | 1 | `0x610c7fae` |
| left | `0x1000012` | 1 | `0x610c7fae` |
| right | `0x1000016` | 1 | `0x610c7fae` |

The free Right uses the same D0 `0x1000016` at those sites, with `*A1` `0x9f` then `0xaf`, and it does call `sendEvent`. D0 still carries a direction-correlated value while AF-ON is held. The word at A1 is what differs.

`STATIC` `ghidra-r2.txt` lines 270–280:

- `0x610c7fa9` `mov (A1),D1`
- `0x610c7faa` `cmp 0x1,D1`
- `0x610c7fac` `bne 0x610c7fb1`
- `0x610c7fae` `ret` when D1 is 1

That return is the divert. The second early return, `[A0+0x44] == 0` at `0x610c7fba` / `0x610c7fbc`, is not taken: the slot is `0x624566b0` and `wrap_slot` has no count in either session.

`STATIC` `ghidra-r2b.txt` lines 70–83. A1 at the two call sites is the pointer returned by `0x610b9ea1` and `0x610b9ea6`. The word is already 1 when the wrapper loads it. The store that writes that 1 was not isolated.

The third wrapper call, `0x61081e78`, has no count on these presses.

## `0xb0` / `0xf001` traffic

This traffic is real, and it is not the arrow path.

`sendEvent` index `0xb0` (event-map message `0xf001`) also occurs on AF-ON down, before any arrow, in both sessions. The GUI state stays `0x0108`. On AF-ON down the wrapper also has calls with `*A1` 1 and D0 `0x10000cc`, which take the return at `0x610c7fae`, and separate calls with `*A1` `0xb0`.

During the hold:

- up-down and down-down each have one `sendEvent`, index `0xb0`, D0 `0x3000065`, MDR of the `calls` site `0x610c8013`. The state log in that window is message `0xf000`, A0 `0x0108`, A1 `0x0108`, MDR `0x610fd13f`.
- left-down and right-down have no `sendEvent` and no state log.
- `STATIC` `ghidra-r2b.txt` lines 116–119. When a compared value equals `0xa` at `0x610fd0c8`, dispatch stores `0xf000` and `0xf001` as a pair. The logged message in these windows is `0xf000`.

No held-down window sends index `0x9f` or `0xaf`. No held-down window enters `0x6119bed3`, `0x6119bf12`, `0x6119c01d`, or `0x61257424`.

Arrow-up windows, still inside the AF-ON hold, log `0xf000` with both states `0x0108` (left-up logs it twice). The samples after each arrow up still show `pressed ["afon"]`.

## Absence claims

Probes are installed before boot. `counts.json` increments for every operation window. A missing key is zero hits. Hits are stored only while `record` is true, which is the key down (idle 80 ms) and the key up (idle 280 ms). The names below have no key in the whole of session 04 and no key in the whole of session 05:

| probe | address |
| --- | --- |
| `fullcode_early` | `0x6004610c` |
| `ring_copy` | `0x6004728c` |
| `module_zero` | `0x60025563` |
| `module_count` | `0x60025576` |
| `wrap_slot` | `0x610c7fbc` |
| `poster` | `0x6108166e` |
| `poster_call2` | `0x61081e78` |
| `handler` | `0x61257424` |
| `act_caller` | `0x6119c01d` |

Held-left-down and held-right-down, both sessions: zero `send`, zero `wrap_calls`, zero `state_log`, zero `actuator`, zero `right_direct`. Held-up-down and held-down-down: the only `send` is index `0xb0`.

## Where the press stops

The held press is translated. Both forwarder calls run. The module entry runs and returns status 2. The GUI call sites run, and the wrapper returns at `0x610c7fae` because the word at A1 is 1, so `sendEvent` is not called with a direction index. The direction message is not posted. The `0xb0` sends are a separate index, already present on AF-ON down, and they do not run on the left or right downs.
