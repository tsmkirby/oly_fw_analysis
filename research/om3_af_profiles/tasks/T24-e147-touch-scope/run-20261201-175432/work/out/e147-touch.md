# Q2. E147's touch path

`STATIC`, from `inputs/00_0100_50000020.decoded.bin` (33,554,368 bytes). Disassembly addresses are `0x50000000 + file offset`. The reset at file+0x82 jumps to runtime `0x600210c5`, so the runtime base is `0x60021020` (`models.mjs` line 583, confirmed by `imageBase`). A runtime pointer in the data section is at file offset `runtime - 0x60021020`.

No emulator start. With `touch: false` the lab never calls the init or the task, so a start of the pinned tree cannot show where they wait.

## Addresses against E143 and E146

The port places. "same" means E147's port has no entry, and the image calls the E143 address. E146's port moves the two kernel wrappers.

| Piece | E143 | E147 | E146 |
|---|---|---|---|
| Boot call of the init | `0x50024ca6` | `0x50024cf2` | `0x50024d73` |
| Init | `0x501e3dca` | `0x501f1f31` | `0x501ea34e` |
| Task entry | `0x501e3eac` (id 83) | `0x501f2021` (id 84) | `0x501ea43e` |
| Task-id word | `0x60042dcc` | `0x60042d76` | `0x60042df6` |
| Open | `0x501e40da` | `0x501f22c8` | `0x501ea6f5` |
| Mask | `0x501e41d1` | `0x501f23df` | `0x501ea80c` |
| Mask word | `0x62a3ebc0` | `0x62a6789c` | `0x62a69b38` |
| Y flip | `0x501e44c0` | unmapped (null) | `0x501eab04` |
| I2C write | `0x501e4dfd` | `0x501f3072` | `0x501eb441` |
| I2C read | `0x501e4f2a` | `0x501f319f` | `0x501eb56e` |
| Report parser | `0x501e4fd9` | `0x501f324f` | `0x501eb61d` |
| Pin callback | `0x501e5233` | `0x501f34fd` | `0x501eb877` |
| HFW touch init | `0x50b76d47` | `0x50b8f025` | `0x50b83b64` |
| HFW callback | `0x50b76e60` | `0x50b8f13e` | `0x50b83c7d` |
| Touch flag | `0x6004306c` | `0x60043018` | `0x6004309c` |
| `OlyTaSt` | `0x5002c546` | same | `0x5002c5c0` |
| `OlyEvWt` | `0x5002bdd8` | same | `0x5002be52` |
| `OlySmWt` / `OlySmSi` | `0x5002c33e` / `0x5002c41f` | same | moved on E146 |

E146's `touch: false` (`models.mjs` line 490) has no I2C-completion comment. E146's image is not in this workspace, so the wait inside E146's write was not read. E146's facts have the same shape as E147's: `touch_int` null, `touch_regs` null, `touch_args` of the E143 form, `touch_start` and `touch_task` present (`work/out/touch-facts.txt`).

## Slave, register, bus

The report site `0x501f3249` is the bytes `80 70 85 02 95 0b` then `call 0x501f319f`.

- `80 70` is `mov 0x70, d0`. The slave is `0x70`, the E143-family controller. A scan of `0x501f1f00..0x501f4000` found no `mov 0x48, d0`. The same `mov 0x70, d0; mov 2, d1` sits at `0x501f264a`, `0x501f2685`, and `0x501f34e8`, each followed by a call of the write or the read.
- `85 02` is `mov 2, d1`. The register address is 2, in `d1`, which is what `touch_args.read_addr` records.
- `95 0b` is `mov 11, a1`. The read length is 11, in `a1`, which is what `touch_args.read_len` records. That is the E143 report length.

There is no `[TP_I2C] write start` or `[TP_I2C] read start` string, no `Touch IC` / `TP BOOTLOAD` / `TP CALIB` string, and no `Set_Touch_Panel` string. `touch_regs` is null. E147 does not have the E118/E144 version read at `0x1c14`.

The write and the read do not call the generic IIC wait `0x5004e424` (`iic.waits` has that one address). Their transfer is their own:

- Write `0x501f3072` opens with `add -252, sp` (the E143-family frame). It calls `OlySmWt` on the semaphore id at `0x60042e68` (`0x501f310c`), then `0x501f352f`, then `0x501f35fb`, then `OlySmSi` on `0x60042e68` (`0x501f3190`).
- Read `0x501f319f` calls the write (`0x501f31b2`), then does the same semaphore pair on `0x60042e68` (`0x501f31c3`, `0x501f321a`) and calls `0x501f35fb` at `0x501f3205`.

`0x501f352f` calls `0x5005bd03` (the port of E143 `0x5005f0f7`) with `d0 = 5`, then `OlyTaSS` (`0x5002c6e5`) with `d0 = 0x14`, then `0x501f35fb`. That is the start of the transfer. The peripheral base programmed inside `0x5005bd03` was not decoded. The lab's GPIO page `0x9b880000` (pins 48, 49, 108) is a shared literal in `play.mjs`; this task did not re-read those pin loads in E147's driver.

## Register list and version

No register list. `touchRegList` returns undefined on this write/read pair (the fact is null; the E118 transport-open form is absent). No version read of the `0x48` kind.

## INT wait

`touchIntWait` returns undefined. The string `TP INT TIME OUT` is absent, and neither of the byte forms the function scans is present. `touch_int` is null.

The pin callback `0x501f34fd` loads the task flag word `0x60043018` and calls `iOlyEvSt` (`0x501f3525`). That is the same shape as E143's pin callback, which sets the touch task's flag. The bit it writes was not decoded off that call.

## Open and gesture mask

Open `0x501f22c8` loads `[TP]open`. The string is at file address `0x502caa3c`; the open loads the runtime address `0x602eba5c` and calls the trace at `0x501d5be4`. It then calls `0x501f2a89`, `0x501f2a65`, and `0x501f2c92`, and returns at `0x501f2324`. Callers include `0x501d9bc0`, `0x501daaff`, and `0x5042fb8a` (the API side, beside HFW's init `0x50b8f025`).

Mask `0x501f23df` stores through `0x72` (`mov (Am), d0`) at `0x501f23ff` and `fc 81 9c 78 a6 62` (`mov d0, (0x62a6789c)`) at `0x501f2400`. That is the word `touchMask` records. The value `0x11f1` is not an immediate in `0x501f1f00..0x501f4500`. On E143 the value comes from the caller (H-TPSTART passes `0x11f1`; the GUI passes a per-screen mask). E147's mask function stores whatever the caller points at.

## The task, and the wait the model comment names

Static task 84, entry `0x501f2021` (the row's id is the word at +0 and the entry is the word at +12, the layout `taskRows` uses). The id halfword at runtime `0x60042d76` is 84. The boot at `0x50024cf2` is the standard `touchStart` pattern: `call 0x501f1f31`, `movhu (0x60042d76), d0`, `exth`, `call 0x5002c546` (`OlyTaSt`). The init's only caller is that boot site. The init's body does not call `OlyTaSt`.

The task's first kernel call is `OlyEvWt` at `0x501f2067` on the flag id at `0x60043018`. `touch_task` records that flag, queue `0x6004329a`, bit 8. The init's first calls bind those two words: it loads both and calls `0x5002c285` (the queue-to-flag bind the rest of the tree uses).

Two further waits:

1. Semaphore id at `0x60042f0a`, taken with `OlySmWt` (`0x5002c33e`). Loads of that word: the init at `0x501f1f60` (call at `0x501f1f68`, before the init's later calls), the task at `0x501f21fc`, and `0x501f2357` (call at `0x501f2360`). No other reference to the word is in the image, so the signal site is not in this file. The lab's `OlySmWt` returns `d0 = 0` without waiting (`rtos.mjs` lines 64–77). The init can log `0x3700a106` through `errlog` at `0x501f1ff3`; that branch was not decoded.

2. The transfer completion, function `0x501f35fb`. It loads the flag id at `0x60043014`, sets the mask to 1 (`85 01`), and calls `OlyEvWt` at `0x501f3618`. Callers: the write at `0x501f317b`, the read at `0x501f3205`, and the starter `0x501f352f` at `0x501f3557`. The lab's `OlyEvWt` throws if that bit is unset. The generic IIC wait is a different function and a different flag. Code just before `0x501f35fb` also loads `0x60043016` and calls into the kernel; that word is the neighbour, and the wait itself uses `0x60043014`.

The init's own later calls (`0x501f36b4`, `0x501f2a65`, `0x501f3225`) do not call `0x501f35fb` or the write. `0x501f36b4` calls `0x50054f53`, `0x50055645` (the port of E143 `0x500589d7`), `0x50054f9c`, and `0x501f43a6`. None of those first-level calls is `OlyEvWt`.

What sets the completion flag on hardware: an interrupt the lab's `OlyEvWt` is written to require. No load of `0x60043014` outside the write, the read, the starter, and `0x501f35fb` was identified, so the ISR itself was not named. The pin callback sets the task flag `0x60043018`, which is the touch INT, a different word.

`INFERRED` from those bytes, against the comment at `models.mjs` line 595: the completion the transfer waits for is `OlyEvWt` of the flag id at `0x60043014`, mask 1. The init and the task both also take the semaphore at `0x60042f0a`. The init does not start the task; the boot sequence does, after the init returns, which is the sequence H-TPINIT repeats.

## sendEvent index

The event map `A(0x614b5a14)` is runtime `0x6150088c`, file offset `0x014df86c`. The record is 8 bytes with the message at +4.

| Index | Message |
|---|---|
| 107 | `0xf839` |
| 108 | `0xf83a` |
| 109 | `0x9100` |
| 110 | `0x9200` |

E147 keeps E143's index 109. The shift that puts `0x9100` at 107 on the bodies missing `0xf839`/`0xf83a` does not apply.

## Y flip

E143's flip `0x501e44c0` is unmapped on E147 and placed on E146 at `0x501eab04`. The first 80 instructions of the report parser `0x501f323d` contain no immediate below `0x10000` (no literal 599). Whether the parser flips y is unread past that window.

# Q3. What the fact functions do on this image

The exported functions were run on the file (`work/scripts/touch_facts.mjs`). The others are not exported; their results are the `FACTS.E147` record, checked against the bytes above. Throws named below are the ones in `facts.mjs`.

| Function | Result | Verdict |
|---|---|---|
| `touchDriver` | `true` | Finds the driver. The debug string is at `0x502c19e8` and is loaded. No throw. |
| `touchI2c` | `undefined` | The two trace names are absent, so it returns before any site. It does not find `0x501f3072` or `0x501f319f`. It does not throw: the throw is a name held more than once, or traced more than once. The port places those two functions. This is a miss of the sites, and it is the same miss as on E143. |
| `touchOpen` | `0x501f22c8` | The function that loads `[TP]open`. Matches the port and the bytes. |
| `touchOpenForm` | not used | The name is held, so the form fallback does not run. |
| `touchIntWait` | `undefined` | No timeout string and no scanned form, so no site, and the "more than one" throw does not run. It does not see `0x501f35fb`, which is an `OlyEvWt` and not one of its forms. |
| `touchRegList` | `undefined` (`touch_regs` null) | The write does not open with the E118 transport form, so the function returns at the "no opening" check. It does not throw. |
| `touchArgs` | write length `sp+20`, read length `a1`, address `['d1']` | The rule accepted the port-placed write and read. The report site puts the slave in `d0`, the register in `d1`, and 11 in `a1`. |
| `touchStart` | init `0x501f1f31`, id word `0x60042d76` | The boot bytes match the pattern, the halfword is 84, and task 84's entry is `0x501f2021`. |
| `touchQueue` | flag `0x60043018`, queue `0x6004329a`, bit 8 | The flag and the queue are the two words the init binds. Bit 8 is the fact's record. This walk saw `f8 ec 01` at `0x501f2081` and did not reach the `OlyQeRd`, so the bit was not re-decoded here. |
| `touchMask` | word `0x62a6789c` | The store at `0x501f23ff..0x501f2400` is the pattern the rule scans. |
| `iicWaits` | `[0x5004e424]` | That function is the generic IIC wait. The touch driver does not call it. |

`rulePlaces` therefore places the open from `touchOpen`, and places nothing from `touchI2c`. The start, the task, the mask word, and the args are the placed rules' output, and they match the bytes. No fact returns a wrong address on this image.
