# Stock control, q13

`node26 work/scripts/qm_v1.mjs stock q13`, `QM_LINK` unset, exit 0, stderr empty. Summary `work/out/qm/q13-stock/summary.json`: `ok: true`, 408 hits, 16 samples, 11554 ms. T28 stock session 04 (`ref/tasks/T28-arrow-event-hook-site/run-20261202-021730/work/out/r2/cmd/04-stdout.txt` line 43) was `ok: true`, 408 hits, 16 samples, 11521 ms.

The body is the T28 stock body: boot, free Right, return to shooting, AF-ON down, then up, down, left, right, then AF-ON up. There is no hook.

## Held rows

Samples are `work/out/qm/q13-stock/samples.json`. The stdout lines are `work/out/cmd/q13-stdout.txt` lines 23–41. `gui.id` 264 is `0x0108`. The name string is `0x0108 SS_COMMON/ID_ST_CA_REQ_DISP`.

| row | live | screen | GUI | owner | pressed |
| --- | --- | --- | --- | --- | --- |
| afon-held | 529 | shooting | `0x0108` `SS_COMMON/ID_ST_CA_REQ_DISP` | 255 | `["afon"]` |
| held-up-before | 529 | shooting | same | 255 | `["afon"]` |
| held-up-after | 529 | shooting | same | 255 | `["afon"]` |
| held-down-before | 529 | shooting | same | 255 | `["afon"]` |
| held-down-after | 529 | shooting | same | 255 | `["afon"]` |
| held-left-before | 529 | shooting | same | 255 | `["afon"]` |
| held-left-after | 529 | shooting | same | 255 | `["afon"]` |
| held-right-before | 529 | shooting | same | 255 | `["afon"]` |
| held-right-after | 529 | shooting | same | 255 | `["afon"]` |
| afon-up | 529 | shooting | same | 255 | `[]` |

Stdout press lines: held up, down, left and right each print `live 529 -> 529 screen shooting`. The free Right before the hold is `526 -> 529` and `direct` (`0x0405 SS_MENU_LV/ID_ST_MENU_DIRECT`), which is why the hold sits at 529 rather than 526.

## Against T28 stock

T28 `held.md` lines 9–18, stock session 04 stdout lines 23–41: GUI `0x0108` `SS_COMMON/ID_ST_CA_REQ_DISP`, screen stays shooting, live stays 529, owner 255, byte `0xa31f1cca` is 119, mode 0, `pressed` is `["afon"]` on every held sample and `[]` after AF-ON up. `q13` matches those rows. The free Right is first in both sessions, so both holds are at 529.

`q13` hits also match the T28 wrapper account. Each held down and each held up enters `0x610c7fa9` twice with `*A1` 1 (`work/out/qm/q13-stock/hits.json`, `wrap_entry`):

| direction | press D0 | release D0 | `*A1` |
| --- | --- | --- | --- |
| up | `0x100000a` | `0x100000b` | 1 |
| down | `0x100000e` | `0x100000f` | 1 |
| left | `0x1000012` | `0x1000013` | 1 |
| right | `0x1000016` | `0x1000017` | 1 |

The free Right down uses the same right D0 `0x1000016` with `*A1` `0x9f` then `0xaf`, and the screen becomes `direct`.

## Against the prototype's claim

`design.md` lines 24–26: in a point zone, stock drops the held arrow at the wrapper because `*A1` is 1; with the standard zone All, stock sends it (`*A1` `0x9f` / `0xaf`) and opens the direct editor.

`q13` is the point-zone hold. The four held arrows leave live at 529, leave the screen on shooting, leave the GUI at `0x0108`, and reach the wrapper with `*A1` 1. That is the point-zone half of the claim, and it is the same result T28 recorded.

`q13` does not put the standard zone on All, so it does not re-test the All half of that sentence. The All half is the behaviour the candidate is built to suppress. In `q12`, after the four dials, the held Left while owner is 2 moves the own point 400 → 397, live stays 532, and the screen stays shooting (`work/out/qm/q12-cand/qm-steps.json`, row `a2-held-left`).
