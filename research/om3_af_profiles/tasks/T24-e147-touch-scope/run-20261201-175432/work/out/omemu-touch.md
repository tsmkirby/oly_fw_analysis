# Q1. What OM-Emu does for touch today

`STATIC`, from the pinned OM-Emu sources. Addresses below are E143's. `A()` in `model.mjs` leaves an address unchanged when the body's port has no entry for it, and yields unmapped when the entry is null.

## The gate

`play.mjs` line 1126:

`touch_on = (opts.touch ?? 'gui') !== 'off' && MODEL_INFO.touch !== false && HAS_TOUCH`

`HAS_TOUCH` is `fact('touch_panel.driver')` (`display.mjs` line 80). A command-line touch setting does not override `touch: false`. E146 and E147 both set `touch: false` (`models.mjs` lines 490 and 596). E147's comment at line 595 is the only one that names an I2C completion.

## Shared pieces

These are one implementation for every body. The body selects among them by facts and by `A()`.

| Piece | Where | What it does |
|---|---|---|
| Controller models | `touchpanel.mjs` | Two slaves. `0x70` (E143 family): register 2 in `d1`, 11-byte report, y taken from the bottom of the panel. `0x48` (E144 and E118 families): 16-bit address in `d1` then `a1`, 10 bytes at `0x0000`, status `0x1c0a`, version `0x1c14` answered `0xc400`. |
| S-TPREG | `display.mjs` lines 77–98 and 478–481, installed in `play.mjs` `touch_bring_up` line 1533 | Hooks `A(0x501e4dfd)` (write) and `A(0x501e4f2a)` (read). The read is answered from the controller model. The length and the register address come from `touch_args`. |
| S-TPREGLIST | `display.mjs` lines 81–87 | Hooks `touch_regs.fn` only when that fact is set. E143-family bodies have none. |
| H-TPINIT | `play.mjs` lines 1520–1545, text in `playui.mjs` line 170 | Looks up the sendEvent index of message `0x9100` (indices 1..334). Calls `A(0x501e3dca)` unless `touch_init_early`. Then `act_tsk` of the halfword at `A(0x60042dcc)`. |
| H-TPSTART | `play.mjs` lines 1546–1560, text in `playui.mjs` line 171 | `A(0x501e40da)(HFW callback, 0)` then `A(0x501e41d1)` of mask `0x11f1`. Kept when `touch_init_early` is false. Finding 114: the camera app later closes the panel, opens it again with HFW's callback, and the GUI sets the mask per screen. |
| Order | `play.mjs` line 1250 | `touch_init_early = touch_on && fact('touch_int') !== null`. Finding 88: on E118 the init has to run before the display open, because that open posts a command to the queue the init joins to the task. That early path is the `touch_int` bodies (E144 and E118 families). |
| S-TOUCHMAP | `play.mjs` lines 1522–1524, `TOUCH_MESSAGE = 0x9100` at line 172 | The first event-map index whose message is `0x9100`. E143's is 109. HFW statuses 225, 226, 227, 228, 230, 229, 300 become GUI kinds 1..7 (`playui.mjs` line 169). |
| S-TPINT / S-GPIO-TP | `playui.mjs` lines 173–174, pins in `play.mjs` line 136 | `OlyEvSt` of the touch flag with bit 0, standing in for the pin callback `0x501e5233`. GPIO page `0x9b880000`, pins 48, 49, 108. Shared literals, not per-body facts. |
| Kernel waits | `rtos.mjs` lines 64–89 | `OlyEvWt` throws if the flag bit is unset ("would block forever"). `OlySmWt` and `OlySmSi` are not special-cased: the wrapper returns `d0 = 0`. |

## Per-body facts

Read from the image by `facts.mjs`, or taken from the port when a rule places them. A body that runs touch needs these, or the E143 default the lab substitutes.

| Fact | Function | E143's value, which the lab uses as the default |
|---|---|---|
| `touch_panel.driver` | `touchDriver` | the debug-callback string is loaded |
| `touch_api.open` | `touchOpen`, else `touchOpenForm` | `0x501e40da`, the function that loads `[TP]open` |
| I2C write and read | `touchI2c` on the trace strings `[TP_I2C] write start` / `[TP_I2C] read start` | E143's family has neither string. The lab hooks the port places `0x501e4dfd` and `0x501e4f2a`, not this fact. |
| `touch_args` | `touchArgs` | write length at `sp+20`, read length in `a1`, register address in `d1` |
| `touch_regs` | `touchRegList` | null on the E143 family. The E118 list is the only one. |
| `touch_int` | `touchIntWait` | null on the E143 family. Three forms, none of them this family's. |
| `touch_start` | `touchStart` | boot site: `call` init, `movhu` of the id word, `exth`, `call` `OlyTaSt`. Init `0x501e3dca`, id word `0x60042dcc` (task 83). |
| `touch_task` | `touchQueue` | flag, queue, and the bit the task waits before `OlyQeRd` |
| `touch_mask.word` | `touchMask` | `0x62a3ebc0`, the word stored by `mov (Am),d0; mov d0,(W)` |
| `iic.waits` | `iicWaits` | the generic IIC wait. S-IICWAIT answers that function. The touch read on E143 is hooked, so its body does not run. |

`rulePlaces` / `readFacts` / `readPlacedFacts` (`facts.mjs`) are what fill `FACTS` in `ports.mjs`. The lab then calls `fact()` and `A()`.

## What a body needs, in one list

1. `touch_panel.driver` true, and `models.mjs` not setting `touch: false`.
2. Places for the init, the task-id word, the open, the mask function, the I2C write, and the I2C read. The port supplies these where the trace fact does not.
3. `touch_args` so S-TPREG can read the length and the register.
4. `touch_int` only if the open waits on an INT that the init has to clear first. Otherwise H-TPINIT stays after the display open and H-TPSTART stays.
5. The event map containing `0x9100`, so S-TOUCHMAP can name the index.
6. A controller the read's slave selects: `0x70` or `0x48`.

`test_touch.mjs` taps a per-body icon coordinate (`TOUCH_ICON`) and checks an HFW PRESS and a CLICK or LIFTOFF, plus a frame change. E146 and E147 have no entry there.
