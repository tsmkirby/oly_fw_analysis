# Candidate hook sites

Each site below is a stage the held press enters, on stock and on the candidate (OBSERVED-EMU, `held.md`). The owner byte `0xa031ed04` is 2 during that entry on the candidate and is not read by these functions (no watchpoint hits). A hook can read that byte and consume the press only while it is 2. Displaced bytes are the first instruction, from `work/out/static-listing.txt` and `work/out/gate-listing.txt` (STATIC).

REL32 is the displacement in a 7-byte `calls` (`0xdd`, signed 32-bit displacement at +1). `callAt` in `facts.mjs` defines the target as the instruction address plus that displacement. The figure is `0x61aa4800 - site`. Every value fits in a signed 32-bit displacement, so the section-10 tail candidate is in range. This is reach, not a route.

## `0x60178ac3` translate

Displaced bytes: `f1 d2` (`mov A0, D2`). Direction is D0: 5 up, 6 down, 7 left, 8 right. D1 is 2, the key type. A0 and A1 hold the polarity and the bit; the function compares them.

Stock continuation: the caller at `0x60178a81` does `mov D0, A2` and skips `call 0x60178b0c` when the result is 0. Returning 0 consumes the press. The post, the forward, the module event, and the direct screen do not run.

REL32: `0x192bd3d` (26393917).

## `0x60178b0c` post

Displaced bytes: `83` (`mov D0, D3`). Direction is D0 as `0x02000000 | code` on the down (`0x02000005` through `0x02000008`).

Stock continuation: an arrow's low 16 bits fall through to `call 0x601785a4` at `0x60178c3a`. Returning at the entry skips that call. The module event is not published and the point does not move.

REL32: `0x192bcf4` (26393844).

## `0x601785a4` forward

Displaced bytes: `fc a9 a4 9c 2d a3` (`movbu (0xa32d9ca4), D1`). Direction is D0, the same full code. The next instruction copies it to D2. The sink word `0xa32d9d08` was 6, so stock calls `0x601777a4` at `0x601785d1`.

Returning at the entry skips that call. The table match and the module post do not run.

REL32: `0x192c25c` (26395228).

## `0x601777a4` table

Displaced bytes: `82` (`mov D0, D2`). Direction is D0, the full press code. DATA: slots 7–10 of `0x60240510` are the four press codes, and a match calls `0x6002551e` with slot + 1 (8, 9, `0x0a`, `0x0b`).

Returning at the entry skips the table walk and that call. The release codes are not in the table, so a free release never reaches `0x6002551e` either.

REL32: `0x192d05c` (26398812).

## `0x6002551e` module post

Displaced bytes: `fc aa 0c bf 40 a3` (`movbu (0xa340bf0c), D2`). Direction is D0: 8 up, 9 down, `0x0a` left, `0x0b` right. This is the last UI_IN stage that still holds the direction. On a held down, nothing after it posts index `0x9f` or `0xaf` or enters a direct-target method.

Returning at the entry skips the module syscall. Stock's free arrow also goes through this call (free Right down, D0 = `0x0b`, then `sendEvent` `0x9f` and `0xaf`). A hook that returns only while `0xa031ed04` is 2 leaves the free path intact. A hook that always returns stops the free move as well.

REL32: `0x1a7f2e2` (27783906).

## `0x610831e6` button lookup

Displaced bytes: `83` (`mov D0, D3`). D0 is `0x55` for every direction. The direction is D1 at entry: `0x32`, `0x33`, `0x34`, `0x35` (50–53, the stills arrow setting ids). The function overwrites D1 on its first row read, so the direction is only available at the entry. STATIC: it walks 16-byte rows at `0x612f20a8` and compares D0 with the row's first word.

The lookup runs on a free Right as well (D0 `0x55`, D1 `0x35`), so it is not the stage where the held press stops. The caller is `0x61083065`, and the instructions after `0x6108306a` continue with the value the lookup returned. Returning a constant from the entry skips that walk and hands the caller that constant instead of the row's function id.

REL32: `0xa2161a` (10622490).

## What these sites do not decide

The GUI poster `0x6108166e` is where a free press becomes messages `0x9713` and `0x9749`, and where a held press does not. No instruction inside it was observed with the direction still in a register, so it is not listed as a claim site. None of the sites above is a recommendation. The tail address is the T26 candidate for a `calls` target, and each displacement says the target is in range from that instruction.
