# T13c call chains

Each step cites the workspace copy of the pinned OM-Emu sources. Effect uses the brief's definition of **executes**: a step or resume of any emulated CPU, an advance of the lab or device clock, a delivery of a kernel or interrupt handler, or a re-entry of the scheduler or of the HLE call mechanism. Other effects are **guest memory** (firmware-visible DRAM or a device register file), **device** (device-model fields, IRQ lines, or the lab's VSC debug and output windows), or **reads**.

`LATER` is VSC kind 2 or 3 (`om-emu\emu\src\dev\vsc.mjs` line 31). Kind 1 uses `compose`; kinds 2 and 3 use `compose2`.

## 1. `PlaySession.frame('boundary')`

`om-emu\emu\src\lab\play.mjs` lines 1748–1769. `policy === 'boundary'` takes the first branch.

1. `to_boundary()` — `play.mjs` 1743–1746.
   - `next_boundary()` — `play.mjs` 1738–1742. `lab.vsc.channel` is a debugger read of the VSC debug window (`display.mjs` 352–357, `mem.mjs` `dbgRead` 325–348 passes `dbg` true into `vsc.read`). **Reads.**
   - When the channel is running and the next boundary is still ahead of `lab.lab_time()`, `idle_slice(nb)` — `play.mjs` 1713–1735.
     - `lab.lt.elapse_until` — `kernel.mjs` 342–364. The idle callback calls `runToEvent(target)`, which the caller passes as `lab.run_to_event` (`play.mjs` 1726, `display.mjs` 837–841).
     - `elapse_until` itself runs `this.nk.svc('twai_sem', …)` (`kernel.mjs` 359). `NativeKernel.svc` is `hle.call` (`kernel.mjs` 128–130). **Executes** (HLE call; the machine PC is left at the call's done address, section 5).
     - `run_to_event` writes the limit and `doorbell(CMD_RUN_TO_EVENT)` (`display.mjs` 837–838), which is `cpu_store` (section 5) and `Vsc.doorbell` (section 6). `CMD_RUN_TO_EVENT` calls `clock.advance(limit, true)` (`vsc.mjs` 502–509, `timer.mjs` 14–30). **Executes** (one CPU step, and the lab clock moves). Device fires include `Vsc.clockFire` (`vsc.mjs` 290–296), which calls `boundary` (`vsc.mjs` 232–248) when the time is a frame boundary: the written bank is copied into the latched mirror, `INTST1` bit 0 is set, `frames` increments. **Device.**
2. `scene_frame()` — section 7. **Reads**, and when the scene key changes, **executes** and **guest memory**.
3. `a15_apply(dev)` — section 8. **Reads**, and may write the channel's assume byte. **Device** (lab debug window only).
4. `this.lab.compose(dev, false, raw)` — section 4. **Executes.**

After the composite returns, `play.mjs` 1762–1769 copies header fields into session records and returns `[width, height, words]`. Those assignments are host fields. **Reads** of the composite object.

`lab_time()` is `this.vsc.time()` (`display.mjs` 836, 383): a debugger read of the published time. **Reads.** It does not move the clock.

## 2. `PlaySession.frame` with any other policy

`play.mjs` 1757–1760. The same `scene_frame` and `a15_apply` run. `to_boundary` does not. The composite is `this.lab.compose(dev, true, raw)` — section 3. **Executes.**

## 3. `DisplayLab.compose(device, true)`

`display.mjs` 1335–1343 calls `_compose` (`display.mjs` 1344–1367) with `next_frame` true.

1. `this.step(…, () => { run_to_frame; kernel.deliver })` — `display.mjs` 1347–1351. `step` (`display.mjs` 749–775) calls the action, then reads the VSC error and note rings and `doorbell(CMD_CLEAR)`.
   - `run_to_frame(c, …)` — `display.mjs` 597–603. `doorbell(CMD_RUN_TO_FRAME, c)` (section 6). On a running channel, `clock.advance(nextBoundary(c), false)` (`vsc.mjs` 488–492). **Executes.** The advance latches at the boundary (`boundary`, `vsc.mjs` 232–248). **Device** and **guest memory** of the latched mirror (`ch.m`).
   - `this.kernel.deliver()` — `rtos.mjs` 33 and 50–62, constructed for the lab at `osd.mjs` 160. For each pending source it `hle.calls` the firmware handler (`rtos.mjs` 59) through `ISR_CALLER` (`hle.mjs` 12, `kernel.mjs` 383–389). **Executes.** The handler is firmware, so it can write guest memory and device registers.
   - `step`'s trailing `doorbell(CMD_CLEAR)` — `display.mjs` 755. Another `cpu_store` (section 5). `CMD_CLEAR` zeros the error and note totals (`vsc.mjs` 501). **Executes.** **Device** (debug window).
2. `check_img_unchanged()` when `this.img !== null` — `display.mjs` 1353, 1043–1054. A live-view image (`img.bus`, set by `load_lv_frame` at `display.mjs` 1150) is re-read through `bus_rows` (`display.mjs` 1101–1121), which `bus_map`s (`display.mjs` 1065–1068) and `bus_unmap`s (`display.mjs` 1071). Both are `this.call` of firmware (`BUS_WINDOW` `0x50036da4`, `BUS_RESTORE` `0x50036d95`). **Executes.** The compare itself **reads** guest memory.
3. `doorbell(CMD_COMPOSE, c)` — section 6. **Executes.** The device `compose` / `compose2` then draws the bank latched by step 1.
4. `vsc.header()`, `vsc.errors()`, `vsc.notes()` — `display.mjs` 1355–1357, 428–398. Debugger reads. **Reads.**
5. `doorbell(CMD_CLEAR)` — `display.mjs` 1358. **Executes.** **Device.**
6. `img_edge` — `display.mjs` 1364, 1294–1333. Debugger reads of latched registers and arithmetic on the header. **Reads.**
7. `vsc.planes()` and `vsc.output_raw` — `display.mjs` 1365–1366, 433–446. `output_raw` is `dbgRead` of the lab output window. **Reads.**

## 4. `DisplayLab.compose(device, false)` and `_compose`

`display.mjs` 1338–1367. `next_frame` false skips the `step` that runs `run_to_frame` and `kernel.deliver` (`display.mjs` 1347). The chain from `check_img_unchanged` onward is the same as section 3 steps 2–7.

`doorbell(CMD_COMPOSE)` still reaches the device only through `cpu_store` (section 5): one byte `0x60` is written at the stub, the registers are set, packet `'s'` steps that instruction, and the saved registers are written back. The store is `st32` of `D0` to `(A0)` (`cpu.mjs` 192 and 224, PC update at 525), and `A0` is the doorbell `0x89810000` (`display.mjs` 31 and 587–590). **Executes**, one instruction, and the MMIO write runs section 6 inside that instruction.

`CMD_COMPOSE` does not call `clock.advance` (`vsc.mjs` 493–500). The bank drawn is the one already latched.

## 5. `Sim.cpu_store` and packet `'s'`

`sim.mjs` 277–286, used by `DisplayLab.cpu_store` (`display.mjs` 583–586) and by `irq.mjs` `cpu_store` (`irq.mjs` 44–48).

1. `registers()` — packet `'g'` (`sim.mjs` 225–229, 179). **Reads.**
2. `write(stub, [0x60])` — debugger write (`sim.mjs` 241–247, `machine.mjs` `dbgWrite` 383). **Guest memory** (the stub byte). No CPU step.
3. Packet `'G'` installs `pc = stub`, `d0 = value`, `a0 = address`, `fault = 0`, and the other saved registers (`sim.mjs` 280–281, 180). **Device** (register file of the CPU). No step.
4. Packet `'s'` — `sim.mjs` 187–194. `observer.beforeRun()` if a tracer is attached, then `m.step()`, then a stopping watch hit is reported to the live debugger.
   - `machine.step` (`machine.mjs` 359–376) does not call `execInterrupt`. A continue does, at the start of `_run` when `S.irqReq` is set (`machine.mjs` 316–323). The file header states that `'s'` takes no breakpoint and no interrupt (`machine.mjs` 1–3).
   - If `pendingDebug` is set, `step` returns without executing (`machine.mjs` 365). The store does not happen.
   - Otherwise `probeStep` (`interp.mjs` 83) runs when the stub PC is an exec probe, then `stepAny` (`interp.mjs` 454–456) runs one instruction. **Executes.**
   - `run` stops before an instruction at a breakpoint PC (`interp.mjs` 471–472, `RUN_BP`). `step` does not consult `BP`. An HLE hook is a stop of `sim.run`'s continue (`hle.mjs` 232–242 and 270), and `menu.mjs` `passthrough` is that continue with `step` true (`menu.mjs` 260–261, `sim.mjs` 270–272). A hook armed at the stub does not run on this `'s'`.
   - A watchpoint hit is recorded after the instruction (`machine.mjs` 373–374) and sets `pendingDebug`. The store has already completed. `setIrq` during the store sets `S.irqReq` and `S.kick` (`machine.mjs` 187–188) and does not enter `execInterrupt`.
5. Packet `'G'` writes the saved registers back (`sim.mjs` 284). **Device** (CPU registers restored). The instruction's memory and device side effects remain.

`DisplayLab.cpu_store` then requires `after.fault === 0` and `after.pc === DOORBELL_STUB + 1` (`display.mjs` 583–585). `DOORBELL_STUB` is `A(0xA2100400)` (`display.mjs` 31). On the lab model `A` is the identity (`model.mjs` 27–31).

## 6. VSC doorbell and `CMD_COMPOSE`

The doorbell is MMIO at `0x89810000` (`vsc.mjs` 38 and 133–135). A CPU store of a word calls `Vsc.doorbell` (`vsc.mjs` 472–520).

1. `chanSync(i)` for every channel (`vsc.mjs` 483, 215–221). A channel that already has a line time keeps running. A channel with a line time and a written vertical total that is not running starts at `clock.t`. **Device.** No clock advance and no CPU step of its own.
2. `tables()` on `CMD_COMPOSE` (`vsc.mjs` 496, 143–156). The first call reads the register-name tables from the firmware image into host arrays. Later calls return. **Reads** the image. Host fields `chanValid` and `chanRegs` are filled once.
3. `compose(this, c)` or `compose2(this, c)` (`vsc.mjs` 497).
   - `compose` — `vsccompose.mjs` 334–466. Reads `clock.t`, the latched mirror, and plane bytes through `bus.read` (`vsccompose.mjs` 263, 293, 315; `bus.mjs` 131–143 copies DRAM or a live-view page). Writes `v.out`, the debug header, plane records, `CH.COMPOSE`, and, on a fault or an assumption note, the error and note rings (`recordError` / `noteRecord`, `vsc.mjs` 163–181). May increment `HIST_ASSUMED` (`vsccompose.mjs` 419). **Device** (lab output and debug windows). It does not write `ch.w`, `ch.m`, `INTST`, or guest DRAM, and it does not call `clock.advance`, `execInterrupt`, `kernel.deliver`, or `hle.call`. **Does not execute.**
   - `compose2` — `vsccompose2.mjs` 107–209. Same split: plane bytes are `bus.read` (`vsccompose2.mjs` 187); pixels, header, errors, and notes are written to the lab windows. **Does not execute.**
4. Debug totals and `publish()` (`vsc.mjs` 517–519, 195–213). `publish` writes the debug time and per-channel status and calls `intc.setLine(IRQ_VSC(c), irq)` (`vsc.mjs` 205).
   - `setLine` — `intc.mjs` 127–132. When the line already holds that level it returns. When the level changes it stores the line and `recompute` (`intc.mjs` 110–126), which calls `setIrq`. That sets `S.irqReq` (`machine.mjs` 188). **Device.** It does not call `execInterrupt` or `kernel.deliver`.

`CMD_ADVANCE` and `CMD_RUN_TO_FRAME` and `CMD_RUN_TO_EVENT` call `clock.advance` (`vsc.mjs` 485–492 and 502–509). **Executes** by the clock clause, inside the one doorbell step. `CMD_CLEAR` only zeros two debug totals (`vsc.mjs` 501).

## 7. `scene_frame`

`play.mjs` 2490–2504.

1. Returns immediately when there is no live scene, or while a rec-view or play-view hold is set (`play.mjs` 2492–2493). **Reads.**
2. `scene_step` (`play.mjs` 2480–2485) reads `lab.lab_time()`. **Reads.**
3. When the scene key matches `lv.key`, it returns (`play.mjs` 2501). **Reads.**
4. Otherwise `scene_render` (`play.mjs` 2473–2477) builds a host frame and increments `sc.frame_no`. Host state.
5. `lab.load_lv_frame(…, direct)` with `direct = null` on this call (`play.mjs` 2494 and 2503; `in_event` defaults false).
   - `bus_address` — `display.mjs` 1125–1132. `this.call(MM_ADDRESS, …)`. **Executes.**
   - `bus_rows` writes the rows (`display.mjs` 1144, 1101–1121) through `bus_map` / `bus_unmap`, each a `this.call`. **Executes.** **Guest memory** (the live-view buffer).

The histogram caller passes `in_event` true (`play.mjs` 2552). Then `direct` is `lv.address` and the rows go through `bus.write` (`display.mjs` 1146–1148, `bus.mjs` 145–151). **Guest memory.** No `hle.call` on that branch (`display.mjs` 1135–1136).

## 8. `a15_apply`

`play.mjs` 1771–1778.

1. Mode `'on'` returns a host record. **Reads.**
2. Mode `'auto'` calls `lab.a15_verdict(dev)` (`play.mjs` 1774, 917–928). `vsc.bank(ch, true)` is a debugger read of the latched mirror (`display.mjs` 404–421). **Reads.** `vsc.read` with `dbg` true does not `publish` (`vsc.mjs` 366, `mem.mjs` 348).
3. `lab.vsc.set_assume(ch, bits)` (`play.mjs` 1776, `display.mjs` 381). A debugger write of one byte in the VSC debug window (`CH_ASSUME` is `0x38`, `display.mjs` 35). **Device** (the assume bit `compose` consults at `vsccompose.mjs` 409). No CPU step.

## 9. `MenuWalk.read`

`menuwalk.mjs` 111–114.

1. `this.io.frame()`. The harness session passes `() => s.frame('boundary')` (`session_v2.mjs` 385). That is section 1. **Executes.**
2. `screenTexts(this.io.draws(), frame)` — `menuwalk.mjs` 34–52. Walks the draw log the caller supplies (`session_v2.mjs` 385, `l.draw_log`). **Reads** host log entries and the frame's width and height. It does not step the CPU.

`list`, `rowsOf`, `bandColour`, and `cursorOf` (`menuwalk.mjs` 58–122) read the text list and the frame words. **Reads.** `press` calls `io.press` (`menuwalk.mjs` 129), which is outside `read()`.

## 10. `ctx.screen()` used for identity reads

`session_v2.mjs` 386–401, placed on the session context at line 493. `real_v2.mjs` `identityNow` calls it (`real_v2.mjs` 196–198).

1. `walk.read()` — section 9, so `s.frame('boundary')` — section 1. **Executes.**
2. `walk.list` for each text until a cursor row is found (`session_v2.mjs` 391–395). **Reads** the frame words (`menuwalk.mjs` 116–121 and 70–75).

`identityNow` also calls `ctx.s.screen()` (`real_v2.mjs` 198). That is `PlaySession.screen` (`play.mjs` 2255–2265): `lab.state()` (`menu.mjs` 1003–1006) is two debugger byte reads, then a host string is chosen. **Reads.** It does not call `0x60063380` and it does not compose.

## 11. Leaves that do not execute, for the passive sample

Calling `compose(v, c)` or `compose2(v, c)` on the device object skips sections 5 and 6's `chanSync` and `publish`. The drawing body is section 6 step 3. `v.tables()` is section 6 step 2. The device object is `lab.sim.m.devices.vsc` (`machine.mjs` 169 and 248). The session's lab is `ctx.l` (`session_v2.mjs` 272 and 493), and `ctx.s.lab` is that same lab. Pixels are then `ctx.l.vsc.output_raw` and the header is `ctx.l.vsc.header` (`display.mjs` 428–446), both debugger reads.
