# Q5. Specification for E147 touch in OM-Emu

`INFERRED` from Q1–Q4. This is a list of what the image and the current lab require. It is not a choice of design, and it does not change OM-Emu.

Each item is marked **established** (bytes or source, already in hand), **likely** (follows from those, not yet run), or **unknown** (only a run, or a deeper decode, can settle it).

## 1. The model field

**Established.** `models.mjs` line 596 sets E147 `touch: false`, and `play.mjs` line 1126 keeps `touch_on` false while that field is false. The image has a touch driver (`touch_panel.driver` true).

**Likely.** A session that is to deliver touch sets this field true, once the waits in items 4 and 5 are known to return.

**Unknown.** Whether true alone is enough. That is one of the things only a run shows.

## 2. Init order, and finding 88

**Established.** `touch_int` is null, so `touch_init_early` is false (`play.mjs` line 1250). H-TPINIT therefore runs after the display open, and H-TPSTART runs: open `0x501f22c8` with HFW callback `0x50b8f13e` and `a1 = 0`, then mask `0x501f23df` of `0x11f1` (`play.mjs` lines 1538–1559). Finding 88's init-before-open is the `touch_int` path (E118, and the E144 family). E147 is not on it. Finding 114 already keeps H-TPSTART for E143, E146, and E147.

**Likely.** Leave `touch_int` unset, and leave this order as it is.

## 3. Placements that already match the image

**Established.** These are in `FACTS.E147` and in the port, and the bytes agree. No new fact is required for them.

| What the lab reads | E147 address |
|---|---|
| Init `A(0x501e3dca)` | `0x501f1f31` |
| Task entry `A(0x501e3eac)` | `0x501f2021` |
| Task-id word `A(0x60042dcc)` | `0x60042d76`, halfword 84 |
| Open `A(0x501e40da)` | `0x501f22c8` |
| Mask `A(0x501e41d1)` | `0x501f23df` |
| Mask word `A(0x62a3ebc0)` | `0x62a6789c` |
| I2C write `A(0x501e4dfd)` | `0x501f3072` |
| I2C read `A(0x501e4f2a)` | `0x501f319f` |
| HFW callback `A(0x50b76e60)` | `0x50b8f13e` |
| `touch_args` | write length `sp+20`, read length `a1`, register in `d1` |
| `touch_task` | flag `0x60043018`, queue `0x6004329a`, bit 8 (the bit is the fact's record) |
| `touch_regs` | null |
| `touch_int` | null |
| Event-map index of `0x9100` | 109, at runtime `0x6150088c` |

`touchI2c` stays undefined, as on E143. The hooks use the port, not that fact.

**Likely.** Nothing in `facts.mjs` has to grow for these placements.

The completion flag in item 5 is not a fact today. **Likely:** name `0x60043014` in a stand-in only if a run shows the wait is entered.

## 4. The semaphore at the top of the init

**Established.** Init `0x501f1f31` calls `OlySmWt` (`0x5002c33e`) on the id at `0x60042f0a` at `0x501f1f68`, before `0x501f36b4`, `0x501f2a65`, and `0x501f3225`. The task loads the same word at `0x501f21fc`. One more load is at `0x501f2357`. The image has no other reference, so whoever signals it was not found. The lab's `OlySmWt` returns `d0 = 0` and does not wait (`rtos.mjs` lines 64–77).

**Likely.** Under the current kernel stand-in the init gets past this call.

**Unknown.** Whether `d0 = 0` is the success path or the path that logs `0x3700a106` at `0x501f1ff3`. The branch bytes were not decoded.

## 5. The I2C completion wait

**Established.** `0x501f35fb` loads the flag id at `0x60043014`, mask 1, and calls `OlyEvWt` at `0x501f3618`. The write calls it at `0x501f317b`, the read at `0x501f3205`, the starter `0x501f352f` at `0x501f3557`. `OlyEvWt` throws if the bit is unset (`rtos.mjs` lines 79–86). `iic.waits` (`0x5004e424`) is not on this path. `touchIntWait` does not see this function.

S-TPREG is installed on the write and the read before H-TPINIT calls the init (`play.mjs` lines 1533 and 1538). A call that enters at `0x501f3072` or `0x501f319f` does not run `0x501f35fb`.

**Likely.** Those two hooks cover the transfer, because the report, the open's neighbours, and the pin path call the write or the read at their entries.

**Unknown.** Whether any caller enters below those entries, and which ISR sets bit 0 of the flag id at `0x60043014`. The pin callback sets `0x60043018`, the task flag, which is a different word.

## 6. The controller model

**Established.** The report site programs slave `0x70`, register 2, length 11. That is the `0x70` controller in `touchpanel.mjs` (register 2, 11 bytes). There is no `0x48` version read and no register list, so S-TPREGLIST stays off.

**Established difference.** E143's flip `0x501e44c0` is unmapped on E147. E146 places it at `0x501eab04`. The parser's first 80 instructions have no small immediate that would be a 599 or 719 subtract.

**Unknown.** Whether E147's parser flips y. The lab's `0x70` model serves `raw y = 599 - y`. A tap at a known pixel, compared with the point HFW reports, is what decides. If the parser does not flip, `touchpanel.mjs` is the file that differs.

## 7. The touch message

**Established.** Index 109, message `0x9100`, with `0xf839` and `0xf83a` still at 107 and 108. S-TOUCHMAP's lookup needs no new constant.

## 8. A test, on the pattern of `test_touch.mjs`

**Established.** `TOUCH_ICON` has no E147 coordinate. E143's icon at (35, 465) is that body's, and this task found no evidence it is E147's.

**Established coordinate for a known E147 control.** UI 2017's TFT hit rect is x 586, y 525, w 8, h 62 on the 900×600 panel (Q4). A point inside it is (590, 556).

**Likely shape of the test.** One tap inside that rect, then the checks `test_touch.mjs` already makes: an HFW PRESS, a CLICK or LIFTOFF, and a frame that changed. The same for 2031 at a point inside x 586, y 461, w 306, h 62, and for 2034 inside x 586, y 141, w 306, h 62, if the first tap is the pattern that works.

**Unknown.** Whether that tap enters the cursor editor, which gesture the widget wants, and whether Partial Color's `PLANC_UNOBSERVED` (channel 2, offset `0x0624`, value `0x1100`) still hides 2034's surface. Those are the run's results, and they are the gate the owner asked the touch model to open.

## 9. Size

**Likely, if items 4 and 5 hold under a run.** Two files: `models.mjs` (the `touch` field) and `test_touch.mjs` (one E147 tap). On the order of one field and one test function.

**Likely additions, only if a run shows them.** One function that answers the `OlyEvWt` at `0x501f35fb` (flag word `0x60043014`, mask 1), in the touch bring-up beside S-TPREG, if a caller enters the wait. A y-flip change in `touchpanel.mjs` if item 6's check fails. That is two to four files, and one to three functions.

## What only a run can show

- Whether the init returns, or takes the `0x3700a106` branch, when `OlySmWt` returns 0.
- Whether every transfer enters at the hooked write or read.
- Whether HFW's point matches the tapped pixel (the flip).
- Whether a tap in the three rects produces PRESS and CLICK, and whether the cursor editor opens.
- Whether `PLANC_UNOBSERVED` still blocks the Partial Color surface once touch is on.
- The gesture the `0x8003` widget acts on.

## What this specification does not decide

Which of the likely files to edit, whether the semaphore stub is acceptable, and whether the flip stays. Those wait on the run above. The cursor editors themselves are out of this specification.
