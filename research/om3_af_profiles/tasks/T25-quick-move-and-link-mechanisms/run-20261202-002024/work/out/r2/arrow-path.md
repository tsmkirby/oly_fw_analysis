# Arrow path, correction round (questions 1 and 2)

Run-1 records stay in `work/out/arrow-path.md`. This file adds the dispatcher above the two setter wrappers and the four held directions. Sessions: stock `work/out/r2/05-stock/`, candidate `work/out/r2/06-cand/`. Screenshots: `work/out/r2/screens/`.

## Button function (STATIC)

`om-emu/emu/src/lab/playui.mjs` gives the arrow keys fixed UI_IN tuples and fixed GUI indices, and no button-setting sid:

| key | GUI press, long, release | E147 event-map message |
| --- | --- | --- |
| up | 8, 9, 10 | `0x9004`, `0x9036`, `0x9005` |
| down | 11, 12, 13 | `0x9006`, `0x9037`, `0x9007` |
| left | 14, 15, 16 | `0x9008`, `0x9034`, `0x9009` |
| right | 17, 18, 19 | `0x900A`, `0x9035`, `0x900B` |

The message halfword is at E147 `EV_MAP` `0x6150088c + 8*index + 4` (`work/out/r2/static-extract.txt`). AF-ON's row has sid 1936 and a null GUI triple. The arrow rows do not. No button-function cell was written in session 05 or 06. The selector `FUN_603f3fee` reads UI `0x673`, `0x3ba0`, `0x217`, `0x53e` and `0x822`. It does not read a button-function id. This run did not reassign a button, so a GUI state that might swap the actuator under some other assignment was not opened.

## Event to handler (STATIC and OBSERVED-EMU, session 05 `free-right`)

One right from the shooting screen, while zone index 0 is still Small (2): live `0x88b2[0]` 526 → 529, screen becomes `direct`. The same chain runs on the candidate after AF-ON release (`06-cand/hits.json`, `cand-free-right-down`). `right_direct_af`, `wrap_53a`, `adjust_53a`, `working_copy`, `commit_mapped` and `mapped_wrap` have the same D0 and the same return address on both images. On the candidate, `0x60063431` and `0x6041937f` are probed rather than observed, because `afon_hooks_v14` and the H construction already hook them. A probe does not replace a hook, and those rows have no registers.

| step | address | evidence |
| --- | --- | --- |
| GUI press message | `0x900A` | D0 of `right_direct_af`. Matches event-map index 17. |
| `AF_Target_Actuator::right` | `0x6119bed3` | Return address `0x6119beed` is inside this function. It calls the virtual at object `+0x74` (`6119bed3.c`). |
| `right_direct_af` | `0x6119bf12` | Entered once on the key down. Its address is the fourth pointer of the method table at `0x61502ae0` (`0x6119b920`, `0x6119bd22`, `0x6119be1a`, `0x6119bf12`: up, down, left, right). |
| move dispatcher | `0x603fc320` | Calls `0x603f4ccb` at `0x603fc378`. Observed return into `0x603fc37a` (`wrap_53a` MDR). D0 of that call is UI `1338` (`0x53a`). |
| saved-index adjuster | `0x603f46cb` via wrapper `0x603f4ccb` | Runs only when `FUN_603f3fee` returns `0x53a` (`603f46cb.c`, `cmp 0x53a` at `0x603f46df`). Observed once. The change-index twin `0x603f4732` (`cmp 0x53b`) did not run. |
| selector, clamp, custom adjust | `0x603f3fee`, `0x603f42e5`, `0x603f4223` | Probe counts 4, 2 and 2 on this down. |
| working copy | `0x6041985d` | Second entry: D0 = 1338, D1 = 529, MDR `0x603f2035`. Cell setter then writes key `0x8b54` index 1338, return `0x6041987e`. |
| commit | `0x603f1f9d` | D0 = 1338 then 85 (`0x55`), D1 = 529, MDR `0x603f175c` (inside `0x603f1715`). |
| mapped wrapper | `0x60419368` | MDR `0x603f1fd9`. It calls `0x6041937f`; that call returns to `0x6041937c`. |
| cells | `0x60063431` | Key `0x5962` index 0, then key `0x88b2` index 0. Both return to `0x604193c7`. The commit's D1 is 529, and the live cell reads 529 afterwards. The setter's value register was not captured. |

Five hits precede `right_direct_af` on the same key down. They commit UI `0x2aa`: working copy D0 `0x2aa` returns to `0x603f15a4`, the cell setter writes key `0x8b54` index `0x2aa` and returns to `0x6041987e`, and a second cell write uses key `0xeee1` index 0 and returns to `0x604193c7`. That commit is not the position move. The position move is the chain in the table, which starts when `right_direct_af` is entered.

The key-up enters `invidual_act_direct_af` at `0x6119c0c0` with D0 = `0x900B`. Its return address is `0x6119c0ae`. The string `Inside invidual_act_direct_af` is at `0x61505b13`, and the function pointer sits at `0x61502af8` (`static-extract.txt`). This entry does not write `0x5962` or `0x88b2` again.

Siblings, not re-entered in this round: `up_direct_af` `0x6119b920`, `down_direct_af` `0x6119bd22`, `left_direct_af` `0x6119be1a`. Run 1 already moved all four directions through the same two setter returns. The vtable order above is the matching four methods.

The half-press consumer `0xa33ca384` is not written by this chain. It stays `14,2,2,0,27,0,39,0,0,0` across `free-right`. The display update is the direct screen itself (`t25r2-05-free-right.png`).

## Arrows while AF-ON is held

### Stock (OBSERVED-EMU, session 05)

AF-ON down leaves the screen on shooting. Owner `0xa031ed04` and the cached alias `0x6031ed04` stay `0xFF`. Live stays 529. Then up, down, left and right, each from shooting:

| key | screen | live | handlers entered | accesses of either owner alias |
| --- | --- | --- | --- | --- |
| up | shooting | 529 → 529 | none of the table above | 0 |
| down | shooting | 529 → 529 | none | 0 |
| left | shooting | 529 → 529 | none | 0 |
| right | shooting | 529 → 529 | none | 0 |

`held.json`. The direct-af methods, the `0x53a` adjuster, both setter wrappers and the cell setter do not run. The watch covered `0xa031ed04` and `0x6031ed04` for the whole press, read and write. No access. Screens: `t25r2-05-held-up.png`, `held-down`, `held-left`, `held-right`.

The stock image still has no immediate of `0xa031ed04` (`work/out/scan.md`). The owner value on this image is not a flag the arrow path can read, and the press does not touch that byte.

### Candidate (OBSERVED-EMU, session 06, `afon_hooks_v14` unchanged)

Mirror seed is the trial write in `06-cand/trial-writes.json`. AF-ON down enters `halfpress_writer` (`0x609b3c79`, two entries, D0 1 then 0) and sets `0xa031ed04` to 2 and the consumer to `144,1,0,0,255,0,255,0,0,0` (first halfword 400). That publication is the AF-ON down, not an arrow. Release enters the writer again and sets the owner byte to 0 and the consumer to `14,2,3,0,3,0,3,0,0,0`.

| key | owner during the press | live | consumer halfword | handlers | owner-alias accesses |
| --- | --- | --- | --- | --- | --- |
| up | 2 | 526 → 526 | 400 | none | 0 |
| down | 2 | 526 → 526 | 400 | none | 0 |
| left | 2 | 526 → 526 | 400 | none | 0 |
| right | 2 | 526 → 526 | 400 | none | 0 |

`06-cand/held.json`. Release sets the owner byte to 0 and the consumer halfword back to 526 (`14,2,3,0,3,0,3,0,0,0`), which is the release sample above. The following free right enters `right_direct_af` with D0 `0x900A` and MDR `0x6119beed`, and moves live 526 → 529.

Owner value 2 is an observed signal of the candidate hold. The arrow press does not read `0xa031ed04` or `0x6031ed04`, and it does not enter the direct-af path. Those are separate facts. `afon_hooks_v14.mjs` reads the owner byte at the display getter `0x6041935b` (line 761) and the size getter `0x6041a1fb` (line 786), not in `right_direct_af`.

Where the held key is taken, short of this path, is open. The four directions agree that it is not the direct-af dispatcher.
