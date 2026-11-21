# T13c call chains (v2)

Correction of `work\out\call-chains.md` after Sol's review `audit\previous-review.md` item 8. v1 is unchanged. Each step cites the workspace copy of the pinned OM-Emu sources. Effect uses the brief's definition of **executes**: a step or resume of any emulated CPU, an advance of the lab or device clock, a delivery of a kernel or interrupt handler, or a re-entry of the scheduler or of the HLE call mechanism. Other effects are **guest memory** (firmware-visible DRAM or a device register file), **device** (device-model fields, IRQ lines, or the lab's VSC debug and output windows), or **reads**.

`LATER` is VSC kind 2 or 3 (`om-emu\emu\src\dev\vsc.mjs` line 31). Kind 1 uses `compose`; kinds 2 and 3 use `compose2`.

A play session's lab is a `PlayLab`, which extends `NavLab`, which extends `MenuLab` (`play.mjs` 557, `nav.mjs` 99, `menu.mjs` 212). `MenuLab.native_init` replaces `kernel.deliver` (`menu.mjs` 417–418). Calls below that say `kernel.deliver` on that lab go through that wrapper.

## 1. `PlaySession.frame('boundary')`

`om-emu\emu\src\lab\play.mjs` lines 1748–1769. `policy === 'boundary'` takes the first branch.

1. `to_boundary()` — `play.mjs` 1743–1746.
   - `next_boundary()` — `play.mjs` 1738–1742. `lab.vsc.channel` is a debugger read of the VSC debug window (`display.mjs` 352–357). The debug window is `K_ROMD`, so `dbgRead` copies the bytes and does not call the device (`mem.mjs` 325–333). **Reads.**
   - When the channel is running and the next boundary is still ahead of `lab.lab_time()`, `idle_slice(nb)` — `play.mjs` 1713–1735.
     - `lab.lt.elapse_until` — `kernel.mjs` 342–364. The idle callback calls `runToEvent(target)`, which the caller passes as `lab.run_to_event` (`play.mjs` 1726, `display.mjs` 837–841).
     - If `settle_sem` is still null, `elapse_until` calls `make_settle_sem` (`kernel.mjs` 343, 307–313). That is `nk.svc('acre_sem', …)` and `NativeKernel.svc` is `hle.call` (`kernel.mjs` 128–130). **Executes.** **Guest memory** (the semaphore the kernel creates).
     - `elapse_until` then runs `this.nk.svc('twai_sem', …)` (`kernel.mjs` 359). **Executes** (HLE call; the machine PC is left at the call's done address, section 5's call note).
     - While that wait is idle and lab time is still behind the target, the idle callback calls `runToEvent(target)` and returns `'again'` (`kernel.mjs` 346–347). `run_to_event` writes the limit and `doorbell(CMD_RUN_TO_EVENT)` (`display.mjs` 837–838), which is `cpu_store` (section 5) and `Vsc.doorbell` (section 6). `CMD_RUN_TO_EVENT` calls `clock.advance(limit, true)` (`vsc.mjs` 502–509, `timer.mjs` 14–30). **Executes** (one CPU step, and the lab clock moves). The advance fires every clock source whose `next()` equals that instant, then stops (`firstOnly` true). Sources and their fires are section 1a. The returned bitmask is stored at `D.EVENT_SOURCES` (`vsc.mjs` 509).
     - When lab time has reached the target, the idle callback runs `in_interrupt(lt, () => isr_call(lt, SVC.isig_sem, { d0: this.settle_sem }))` (`kernel.mjs` 349).
       - `in_interrupt` (`kernel.mjs` 370–381) writes the kernel nesting byte and the flags byte, calls the body, and writes the saved bytes back. **Guest memory.** It does not step the CPU itself.
       - `isr_call` (`kernel.mjs` 383–389) plants a 7-byte `0xDD` at `ISR_CALLER`, resets PC to that trampoline, and `hle._loop`s until `ISR_CALLER + 7`. **Executes.** The callee is firmware `isig_sem`, so it can write guest memory and device registers.
     - After `elapse_until` returns, `idle_slice` calls `this.camapp.tick()` when the camera application has been started (`play.mjs` 1731, `camapp.mjs` 1990–2012). `tick` calls `pump` (`camapp.mjs` 1437–1467), which can `lab.call` firmware and `s.settle`. `NavSession.settle` (`nav.mjs` 260–265) is `lt.settle` (`kernel.mjs` 315–340): another `twai_sem` HLE call, and its idle callback can `in_interrupt` → `isr_call` and can call `_deliver_raw`, which is `Kernel._deliver` (`rtos.mjs` 50–62) and `hle.calls` the firmware handler. **Executes** when a reply, a long timer, a boot-done dispatch, a CPU-3 drain, a due post, or a subject tick has work.
       - A due long timer is `lab.call(MODULE_EVENT_PUBLISH, …)` and `s.settle` (`camapp.mjs` 1993–1999). **Executes.**
       - `boot_done` (`camapp.mjs` 1862–1878) can `dispatch`, and `dispatch` is `lab.calls` plus `s.settle` (`camapp.mjs` 1852–1860). **Executes** when a boot object is still in state 3 or the camera base is in state 11.
       - `drain_cpu3` (`camapp.mjs` 1805–1840) reads the inter-CPU ring, can `mdet.serve`, and can `dispframe_turn` (`camapp.mjs` 1067–1083), which `lab.call`s the display-frame state, erase, and draw functions and then `s.settle`. **Guest memory** of the ring. **Executes** when a posted function is served or a display-frame turn runs.
       - `mdet.tick` (`mdet.mjs` 455–470) can `request`, and `request` is `lab.call` plus `s.settle` (`mdet.mjs` 472–480). **Executes.** Otherwise `subject.tick` (`subject.mjs` 97–113) calls the property reader and the aspect getter through `lab.call` (`subject.mjs` 93–95, 103, 120) and can `sim.write` the subject table (`subject.mjs` 151–159). **Executes** and **guest memory** when the scene key changes.
     - `this.audio_hw?.drain()` (`play.mjs` 1732, `audiohw.mjs` 170–193) copies played blocks into the host audio sink. **Reads** the port's block list. It does not step the CPU.
     - `check_sends` and `check_xcpu` (`play.mjs` 1733–1734, 1228–1239) read pending-send and cross-CPU records and throw if they are bad. **Reads.**
2. `scene_frame()` — section 7. **Reads**, and when the scene key changes, **executes** and **guest memory**.
3. `a15_apply(dev)` — section 8. **Reads**, and may write the channel's assume byte. **Device** (lab debug window only).
4. `this.lab.compose(dev, false, raw)` — section 4. **Executes.**

After the composite returns, `play.mjs` 1762–1769 copies header fields into session records and throws unless `comp.status === 'NONE'` and every error is `PAL_UNWRITTEN` (`play.mjs` 1766–1767). Those assignments are host fields. **Reads** of the composite object. The throw is how an uncleared VSC error ring from an earlier direct compose can fail this wrapper (section 11).

`lab_time()` is `this.vsc.time()` (`display.mjs` 836, 383): a debugger read of the published time. **Reads.** It does not move the clock.

### 1a. Clock sources a `clock.advance` can fire

`Clock.advance` (`timer.mjs` 14–30) sets `clock.t` to the next due instant, calls `fire` on every source whose `next()` equals that instant, and at the end calls `publish` on sources that have one. Moving `clock.t` **executes** by the brief's clock clause. None of the `fire` bodies call `hle.call` or `kernel.deliver`. Several raise an IRQ line. A later `kernel.deliver` is what runs the firmware handler.

Sources are registered in this order (`machine.mjs` 169–185):

1. `Vsc.clockFire` (`vsc.mjs` 138, 290–296). A line compare sets `INTST1`'s line bit (`vsc.mjs` 294). A frame boundary calls `boundary` (`vsc.mjs` 232–248): `tables()` (section 6 step 2), a copy of the written bank into the latched mirror `ch.m`, `INTST1` bit 0, `frames`, and the next frame length. **Device** and **guest memory** of the latched mirror. If a kind-1 histogram run is in `HIST_RUNNING`, `boundary` calls `histEnd` (`vsc.mjs` 235, 268–280), and `histEnd` calls `this.histSource(c)` before it counts bins. The play session sets that hook to `() => this.scene_frame(true)` (`play.mjs` 2552). That is section 7 with `in_event` true: a changed scene key writes the live-view buffer through `bus.write` and does not `hle.call`. **Guest memory.** `histMeasure` (`vsccompose.mjs` 484–506) reads the latched bank and plane bytes with `quiet` set, so its `zeroReg` does not `note` (`vsccompose.mjs` 141–142, 486).
2. `Timer.clockFire` (`timer.mjs` 73, 112–124). Sets status bits and `updateLines` → `intc.setLine` (`timer.mjs` 88–94, `intc.mjs` 127–132). **Device.** No firmware call.
3. `AudioPort.slotEnd`, when the board has audio (`audio.mjs` 107, 216–225). Updates play state, may `bus.read` the next slot (`audio.mjs` 210), and `setLine`. **Device** and a **read** of guest memory. No firmware call.
4. `Dml.complete`, when the board has a DML (`dml.mjs` 63, 113–117). Sets the done bit and `setLine`. The image bytes were written at the start of the run, not here. **Device.**
5. `Pdt.complete`, when the board has a PDT (`pdt.mjs` 72, 141–148). Sets done and `update` → `setLine`. **Device.**
6. `Ems1.complete`, when the board has an EMS1 (`ems1.mjs` 88, 156–162). Sets per-channel status and `setLine`. **Device.**
7. `Imgpro.complete`, when the board has an imgpro (`imgpro.mjs` 88, 167–178). `bus.write` of the fill, then `setLine`. **Guest memory. Device.**
8. `ImgPipe.complete`, when the board has an image pipe (`imgpipe.mjs` 170, 315–325). `bus.write` of the destination rows, then `setLine`. **Guest memory. Device.**

`Vsc.publish` and `Timer.publish` run at the end of the advance (`vsc.mjs` 195–212, `timer.mjs` 97–105). `publish` calls `intc.setLine`. **Device.** `setLine` sets `S.irqReq` when the level changes (`intc.mjs` 127–132, `machine.mjs` 188) and does not call `execInterrupt`.

## 2. `PlaySession.frame` with any other policy

`play.mjs` 1757–1760. The same `scene_frame` and `a15_apply` run. `to_boundary` does not. The composite is `this.lab.compose(dev, true, raw)` — section 3. **Executes.**

## 3. `DisplayLab.compose(device, true)`

`display.mjs` 1335–1343 calls `_compose` (`display.mjs` 1344–1367) with `next_frame` true.

1. `this.step(…, () => { run_to_frame; kernel.deliver })` — `display.mjs` 1347–1351. `step` (`display.mjs` 749–775) calls the action, then reads the VSC error and note rings and `doorbell(CMD_CLEAR)`.
   - `run_to_frame(c, …)` — `display.mjs` 597–603. `doorbell(CMD_RUN_TO_FRAME, c)` (section 6). On a running channel, `clock.advance(nextBoundary(c), false)` (`vsc.mjs` 488–492). **Executes.** The advance latches at the boundary (`boundary`, `vsc.mjs` 232–248) and fires every source in section 1a whose time falls at or before that boundary, because `firstOnly` is false (`timer.mjs` 26). **Device** and **guest memory** of the latched mirror (`ch.m`), and of any source in section 1a that writes memory.
   - `this.kernel.deliver()` — on a `PlayLab`, the wrapper `menu.mjs` 417–418: `in_interrupt` (`kernel.mjs` 370–381) around the saved `Kernel._deliver` (`rtos.mjs` 33 and 50–62; the kernel object is constructed at `osd.mjs` 160). For each pending source `_deliver` `hle.calls` the firmware handler (`rtos.mjs` 59) through `ISR_CALLER` (`hle.mjs` 12, `kernel.mjs` 383–389 is the sibling `isr_call` shape; `_deliver` uses `hle.calls` directly). **Executes.** The handler is firmware, so it can write guest memory and device registers.
   - `step` then reads `vsc.errors()` and `vsc.notes()` (`display.mjs` 753–754, methods at 389–393 and 394–398) and `doorbell(CMD_CLEAR)` (`display.mjs` 755). Another `cpu_store` (section 5). `CMD_CLEAR` zeros `ERR_TOTAL` and `NOTE_TOTAL` only (`vsc.mjs` 501). **Executes. Device** (those two debug words). It does not clear `v.noted`, `CH.COMPOSE`, `HIST_ASSUMED`, or the ring slot bytes.
   - `step` throws if the error total exceeds the returned records (the ring holds 64 slots, `display.mjs` 35 and 768), if a note total exceeds `NOTE_SLOTS` (512, `display.mjs` 772), if an error is not in `allow_errors`, if the firmware error log has an unexpected code, or if the stub denied an access (`display.mjs` 759–773).
2. `check_img_unchanged()` when `this.img !== null` — `display.mjs` 1353, 1045–1053. **Executes only when `this.img.bus` is set.** That branch re-reads through `bus_rows` (`display.mjs` 1048, 1101–1121), which `bus_map`s (`display.mjs` 1065–1068) and `bus_unmap`s (`display.mjs` 1071). Both are `this.call` of firmware (`BUS_WINDOW` `0x50036da4`, `BUS_RESTORE` `0x50036d95`). The compare itself **reads** guest memory. When `img` is set and `img.bus` is not, the other branch is `sim.read` of the IMG region and a host hash (`display.mjs` 1049, 1030–1033). **Reads.** It does not call firmware. `load_lv_frame` is what sets `bus: true` (`display.mjs` 1150). `load_img` sets `img` without `bus` (`display.mjs` 1041).
3. `doorbell(CMD_COMPOSE, c)` — section 6. **Executes.** The device `compose` / `compose2` then draws the bank latched by step 1.
4. The reads after that doorbell, in this order (`display.mjs` 1355–1366). v1 cited `428–398`, which is not a range, and it placed `output_raw` after `img_edge`. The source order is:
   - `vsc.header()` — `display.mjs` 1355, method 428–431. Debugger read of the debug header. **Reads.**
   - `vsc.errors()` — `display.mjs` 1356, method 389–393. **Reads.**
   - `vsc.notes()` — `display.mjs` 1357, method 394–398. **Reads.**
   - `doorbell(CMD_CLEAR)` — `display.mjs` 1358. **Executes. Device** (the two totals only, `vsc.mjs` 501).
   - If `ntotal > NOTE_SLOTS`, throw — `display.mjs` 1359. The total was captured before the clear.
   - `vsc.output_raw(width, height)` when the header width is non-zero — `display.mjs` 1362, method 446. `dbgRead` of the lab output window. **Reads.** This runs before `img_edge`.
   - `img_edge` when `status` is 0 — `display.mjs` 1364, 1294–1333. Debugger reads of latched registers and arithmetic on the header. **Reads.**
   - `vsc.planes()` while the result object is built — `display.mjs` 1365, method 433–442. **Reads.**

## 4. `DisplayLab.compose(device, false)` and `_compose`

`display.mjs` 1338–1367. `next_frame` false skips the `step` that runs `run_to_frame` and `kernel.deliver` (`display.mjs` 1347). The chain from `check_img_unchanged` onward is section 3 steps 2–4, including the same image-check split: firmware runs only when `img.bus` is set.

`doorbell(CMD_COMPOSE)` still reaches the device only through `cpu_store` (section 5): one byte `0x60` is written at the stub, the registers are set, packet `'s'` steps that instruction, and the saved registers are written back. The store is `st32` of `D0` to `(A0)` (`cpu.mjs` 224; `0x60` has `src` and `dst` 0, so `D0` and `A0`; PC update at `cpu.mjs` 525; `st32` is imported at `cpu.mjs` 5). `A0` is the doorbell `0x89810000` (`display.mjs` 31 and 587–590). **Executes**, one instruction, and the MMIO write runs section 6 inside that instruction.

`CMD_COMPOSE` does not call `clock.advance` (`vsc.mjs` 493–500). The bank drawn is the one already latched. Section 1a does not run on this doorbell.

## 5. `Sim.cpu_store` and packet `'s'`

`sim.mjs` 277–286, used by `DisplayLab.cpu_store` (`display.mjs` 583–586) and by `irq.mjs` `cpu_store` (`irq.mjs` 44–49).

1. `registers()` — packet `'g'` (`sim.mjs` 225–229, 179). **Reads.**
2. `write(stub, [0x60])` — debugger write (`sim.mjs` 241–247, `machine.mjs` `dbgWrite` 383). **Guest memory** (the stub byte). No CPU step.
3. Packet `'G'` installs `pc = stub`, `d0 = value`, `a0 = address`, `fault = 0`, and the other saved registers (`sim.mjs` 280–281, 180). **Device** (register file of the CPU). No step.
4. Packet `'s'` — `sim.mjs` 187–194. `observer.beforeRun()` if a tracer is attached, then `m.step()`, then a stopping watch hit is reported to the live debugger.
   - `machine.step` (`machine.mjs` 359–376) does not call `execInterrupt`. A continue does, at the start of `_run` when `S.irqReq` is set (`machine.mjs` 316–323). The file header states that `'s'` takes no breakpoint and no interrupt (`machine.mjs` 1–3).
   - If `pendingDebug` is set, `step` returns without executing (`machine.mjs` 365). The store does not happen.
   - If `S.limit` is set and the next instruction would pass it, `step` records a limit stop and does not call `stepAny` (`machine.mjs` 367). The store does not happen.
   - Otherwise `probeStep` (`interp.mjs` 83) runs when the stub PC is an exec probe, then `stepAny` (`interp.mjs` 454–456) runs one instruction. **Executes.**
   - `run` stops before an instruction at a breakpoint PC (`interp.mjs` 471–472, `RUN_BP`). `step` does not consult `BP`. An HLE hook is a stop of `sim.run`'s continue (`hle.mjs` 232–242 and 270), and `menu.mjs` `passthrough` is that continue with `step` true (`menu.mjs` 260–261, `sim.mjs` 270–272). A hook armed at the stub does not run on this `'s'`.
   - A watchpoint hit is recorded after the instruction (`machine.mjs` 373–374) and sets `pendingDebug`. The store has already completed. `setIrq` during the store sets `S.irqReq` and `S.kick` (`machine.mjs` 188) and does not enter `execInterrupt`.
5. Packet `'G'` writes the saved registers back (`sim.mjs` 284). **Device** (CPU registers restored). The instruction's memory and device side effects remain.

`DisplayLab.cpu_store` then requires `after.fault === 0` and `after.pc === DOORBELL_STUB + 1` (`display.mjs` 583–585). `DOORBELL_STUB` is `A(0xA2100400)` (`display.mjs` 31). `A` returns an address the port table does not list (`model.mjs` 27–31). `PORTS.E147` is `ports.mjs` 7–527 and does not list `0xa2100400`; the first such key in that file is line 1061, inside `E144` (line 528). On the harness model `OM_EMU_MODEL = 'E147'` (`session_v2.mjs` 80) the stub address stays `0xa2100400`.

`l.call`'s done address is the same kind of fact. `CALLER` is `A(0xA2100000)` (`hle.mjs` 12). `PORTS.E147` does not list `0xa2100000` either (first key at `ports.mjs` 1059, inside `E144`). `hle.call` plants a 7-byte `0xDD` there and loops until `CALLER + 7` (`hle.mjs` 210–216). The `0xDD` stores that next PC in `MDR` (`cpu.mjs` 239–248). On E147 that PC is `0xa2100007`.

## 6. VSC doorbell and `CMD_COMPOSE`

The doorbell is MMIO at `0x89810000` (`vsc.mjs` 38 and 133–135). A CPU store of a word calls `Vsc.doorbell` (`vsc.mjs` 472–520).

1. `chanSync(i)` for every channel (`vsc.mjs` 483, 215–221). A channel that already has a line time keeps running. A channel with a line time and a written vertical total that is not running starts at `clock.t`. **Device.** No clock advance and no CPU step of its own. The direct `compose` / `compose2` call in section 11 does not call `chanSync`.
2. `tables()` on `CMD_COMPOSE` (`vsc.mjs` 496, 143–156). The first call reads the register-name tables from the firmware image into host arrays `chanValid`, `outValid`, and `chanRegs`. Later calls return. **Reads** the image. No guest write.
   - `vscTables` (`vscregs.mjs` 53–60). Kind 3 returns `boardTable` (`vscregs.mjs` 46–49) and does not use the cache. Other kinds look up a module-level `WeakMap` keyed by the image. A miss calls `readTable` (`vscregs.mjs` 20–40), which walks the image's name table and checks ASCII, the `:` terminator, the entry count, and strictly increasing offsets, then `cache.set`. The cache is host memory. It is not cleared by `CMD_CLEAR`.
3. `compose(this, c)` or `compose2(this, c)` (`vsc.mjs` 497). Leaves are below. Both write the lab output window only after the geometry checks pass, write `CH.COMPOSE`, and can append errors and notes. Neither writes `ch.w`, `ch.m`, `INTST`, or guest DRAM, and neither calls `clock.advance`, `execInterrupt`, `kernel.deliver`, or `hle.call`. **Does not execute.**
4. Debug totals `LAST_CMD`, `LAST_RESULT`, `COMMANDS`, and `publish()` (`vsc.mjs` 517–519, 195–213). `publish` writes the debug time and per-channel status and calls `intc.setLine(IRQ_VSC(c), irq)` (`vsc.mjs` 205). The direct path in section 11 does not call `publish`.
   - `setLine` — `intc.mjs` 127–132. When the line already holds that level it returns. When the level changes it stores the line and `recompute` (`intc.mjs` 110–126), which calls `setIrq`. That sets `S.irqReq` (`machine.mjs` 188). **Device.** It does not call `execInterrupt` or `kernel.deliver`.
   - `CMD_COMPOSE` also adds host `stats.composeMs` (`vsc.mjs` 495–498). The direct function call does not.

`CMD_ADVANCE` and `CMD_RUN_TO_FRAME` and `CMD_RUN_TO_EVENT` call `clock.advance` (`vsc.mjs` 485–492 and 502–509). **Executes** by the clock clause, inside the one doorbell step, and fires section 1a. `CMD_CLEAR` only zeros `ERR_TOTAL` and `NOTE_TOTAL` (`vsc.mjs` 501). It does not clear `v.noted`, the ring bytes, `CH.COMPOSE`, or `HIST_ASSUMED`.

### 6a. `compose` leaves (`vsccompose.mjs` 334–466)

1. `new Compose` (`vsccompose.mjs` 126–133) holds the latched mirror `ch.m`, the mirror-flag base, and `v.out`. Host object.
2. Zeros the 16 header words and the 48 plane-record words (`vsccompose.mjs` 339–340) before validation. **Device** (debug window). This runs even when the compose later fails or throws.
3. `need` (`vsccompose.mjs` 137–139) reads a latched word. An unwritten register calls `cerror` → `recordError` (`vsc.mjs` 163–168), which appends an error-ring slot, increments `ERR_TOTAL`, and reads `ctx.pc()`. **Device.** Not deduplicated.
4. `zeroReg` (`vsccompose.mjs` 141–143). An unwritten register returns 0. Unless `quiet` (only `histMeasure` sets that, `vsccompose.mjs` 486), it calls `v.note(NOTE.COMPOSE_RESET, …)`.
   - `note` (`vsc.mjs` 176–180) builds the key `kind,channel,offset,ctx.pc()`. If `v.noted` already has the key, it returns. Otherwise `noted.add(key)` and `noteRecord`.
   - `noteRecord` (`vsc.mjs` 170–174) writes a note-ring slot and increments `NOTE_TOTAL`. **Device.**
   - `v.noted` is constructed once (`vsc.mjs` 111) and nothing in `doorbell`, including `CMD_CLEAR` (`vsc.mjs` 501), clears it. A `COMPOSE_RESET` note for that key is recorded once for the life of the machine. The same unwritten register at a different stopped PC is a different key.
5. The feature walk (`vsccompose.mjs` 379–418) iterates `v.chanRegs`. Those arrays are null until `tables()` has run (`vsc.mjs` 110, 143–145). A direct `compose` before `tables()` throws at this `for-of` after step 2 has already zeroed the header and the plane records. `regClassOf` (`vsccompose.mjs` 52–55) and `registerClass` (`vsccompose.mjs` 46–50) are pure table lookups. Assumption hits call `v.noteRecord` directly, not `v.note`, so they are not entered in `v.noted` (`vsccompose.mjs` 393, 400, 406, 411). `cnote` (`vsccompose.mjs` 136) is also `noteRecord` directly: `PLANC_ZERO` and `SPOS_A18` repeat on every call.
6. `HIST_ASSUMED` increments when the A-VSCHIST-3 bit was set in this call's header (`vsccompose.mjs` 419). **Device.** Not deduplicated.
7. `if (status) break run` (`vsccompose.mjs` 425) happens before `out.fill` (`vsccompose.mjs` 444). A refused compose does not write `v.out`. The previous pixels stay. The function still writes the header and `CH.COMPOSE` on the way out (`vsccompose.mjs` 461–465) when it returns rather than throws.
8. On the success path, `out.fill` then the planes. `planeGeometry` (`vsccompose.mjs` 163–247) reads latched words and `bus.span` (`bus.mjs` 120–124). **Reads.** `drawImg` → `imgRows` (`vsccompose.mjs` 252–281) → `bus.read` (`bus.mjs` 131–143) and `imgRow` / `ycComp` (`vsccompose.mjs` 110–123). **Reads** of DRAM or a live-view page. `drawFace` (`vsccompose.mjs` 287–302) and `drawOsd` (`vsccompose.mjs` 304–331) also `bus.read`. `drawOsd` calls `blendLut` (`vsccompose.mjs` 94–101): the module-level `LUT` is built once and then reused. That allocation is host memory. `CMD_CLEAR` does not drop it. `osdCol` (`vsccompose.mjs` 108) is arithmetic.
9. `v.dset(chanDbg(c, CH.COMPOSE), …)` (`vsccompose.mjs` 465, `CH.COMPOSE` is `0x28`, `vsc.mjs` 54). **Device.** Every return writes it. The stored value is this call's status, or `0x200 | k.errors`, or `0x100`. `k.errors` is the count this call recorded, not the ring total.

### 6b. `compose2` leaves (`vsccompose2.mjs` 107–209)

Same shape, without `zeroReg` and without `v.chanRegs`. `cerror` is `recordError` (`vsccompose2.mjs` 111). `noteRecord` is called directly for a view mask, a zero level, and an assumed level (`vsccompose2.mjs` 142, 161–162), so those notes are not deduplicated. Header and plane records are zeroed first (`vsccompose2.mjs` 115–116). `out.fill` is at line 144, after the window, background, DMA, mix, order, and `OSD1` checks (`vsccompose2.mjs` 118–138). A refusal before that leaves `v.out` as it was. Plane draws use `osdCol`, `blendLut` (the same module cache, `vsccompose2.mjs` 74 and 145), `bus.span`, and `bus.read` (`vsccompose2.mjs` 176–187). `CH.COMPOSE` is written at line 208.

## 7. `scene_frame`

`play.mjs` 2490–2504.

1. Returns immediately when there is no live scene, or while a rec-view or play-view hold is set (`play.mjs` 2492–2493). **Reads.**
2. The `through_off` branch (`play.mjs` 2495–2498) is another load. A changed key calls `load_lv_frame` of a black frame. **Executes** and **guest memory** on the `direct === null` path; **guest memory** only when `in_event` passes `direct`.
3. `scene_step` (`play.mjs` 2480–2485) reads `lab.lab_time()`. **Reads.**
4. When the scene key matches `lv.key`, it returns (`play.mjs` 2501). **Reads.**
5. Otherwise `scene_render` (`play.mjs` 2473–2477) builds a host frame and increments `sc.frame_no`. Host state.
6. `lab.load_lv_frame(…, direct)` with `direct = null` on the ordinary call (`play.mjs` 2494 and 2503; `in_event` defaults false).
   - `bus_address` — `display.mjs` 1125–1132. `this.call(MM_ADDRESS, …)` inside `step`. **Executes.**
   - `bus_rows` writes the rows (`display.mjs` 1144, 1101–1121) through `bus_map` / `bus_unmap`, each a `this.call`. **Executes.** **Guest memory** (the live-view buffer).
   - `img` is then stored with `bus: true` (`display.mjs` 1150), which is what makes the next `check_img_unchanged` take the firmware branch (section 3 step 2).

The histogram caller passes `in_event` true (`play.mjs` 2552). Then `direct` is `lv.address` and the rows go through `bus.write` (`display.mjs` 1146–1148, `bus.mjs` 145–151). **Guest memory.** No `hle.call` on that branch (`display.mjs` 1135–1136).

## 8. `a15_apply`

`play.mjs` 1771–1778.

1. Mode `'on'` returns a host record. **Reads.**
2. Mode `'auto'` calls `lab.a15_verdict(dev)` (`play.mjs` 1774, 917–928). `vsc.bank(ch, true)` is a debugger read of the latched mirror (`display.mjs` 404–421). **Reads.** `vsc.read` with `dbg` true does not `publish` and does not `note` (`vsc.mjs` 358–366, `mem.mjs` 348).
3. `lab.vsc.set_assume(ch, bits)` (`play.mjs` 1776, `display.mjs` 381). A debugger write of one byte in the VSC debug window (`CH_ASSUME` is `0x38`, `display.mjs` 35). **Device** (the assume bit `compose` consults at `vsccompose.mjs` 409). No CPU step.

## 9. `MenuWalk.read`

`menuwalk.mjs` 111–114.

1. `this.io.frame()`. The harness session passes `() => s.frame('boundary')` (`session_v2.mjs` 385). That is section 1. **Executes.**
2. `screenTexts(this.io.draws(), frame)` — `menuwalk.mjs` 34–52. Walks the draw log the caller supplies (`session_v2.mjs` 385, `l.draw_log`). **Reads** host log entries and the frame's width and height. It does not step the CPU.

`list` (`menuwalk.mjs` 116–121) reads the text list and the frame words and assigns `this.bar = r.bar` (`menuwalk.mjs` 120). That assignment is host cursor-learning state. **Reads** of the frame, and a host write of `this.bar`. `press` calls `io.press` (`menuwalk.mjs` 129), which is outside `read()`.

## 10. `ctx.screen()` used for identity reads

`session_v2.mjs` 386–401, placed on the session context at line 493. `real_v2.mjs` `identityNow` calls it (`real_v2.mjs` 196–198) inside `assertRead` (`real_v2.mjs` 123–126).

1. `walk.read()` — section 9, so `s.frame('boundary')` — section 1. **Executes.** Firmware getter entries that happen during that advance keep the firmware call's `MDR`. They are not the `l.call` trampoline.
2. `walk.list` for each text until a cursor row is found (`session_v2.mjs` 391–395). **Reads** the frame words (`menuwalk.mjs` 116–121) and may store `this.bar` (`menuwalk.mjs` 120).

`identityNow` also calls `ctx.s.screen()` (`real_v2.mjs` 198). That is `PlaySession.screen` (`play.mjs` 2255–2265): `lab.state()` (`menu.mjs` 1003–1005) reads the GUI pointer and then two state bytes, then a host string is chosen. **Reads.** It does not call `0x60063380` and it does not compose.

## 11. Leaves that do not execute, for the passive sample

Calling `tables()` and then `compose(v, c)` or `compose2(v, c)` on the device object skips sections 5 and 6's `chanSync`, `publish`, `setLine`, and `clock.advance`. The drawing body is section 6a or 6b. `v.tables()` is section 6 step 2. The device object is `lab.sim.m.devices.vsc` (`machine.mjs` 169 and 248). The session's lab is `ctx.l` (`session_v2.mjs` 272 and 493), and `ctx.s.lab` is that same lab. Pixels are then `ctx.l.vsc.output_raw` and the header is `ctx.l.vsc.header` (`display.mjs` 428–431 and 446), both debugger reads, and only after the function returns 0 (section 6a step 7 and section 6b: a non-zero return has not filled `v.out`).

Residual writes of that direct call, all **device** or host, none of them a CPU step:

- The lab output window `v.out`, only if the call returns 0 (`vsccompose.mjs` 444, `vsccompose2.mjs` 144).
- The debug header and plane records, including a failure that returns (`vsccompose.mjs` 339–340 and 464, `vsccompose2.mjs` 115–116 and 207). A throw on a null `chanRegs` leaves the header and plane records already zeroed.
- `CH.COMPOSE` (`vsccompose.mjs` 465, `vsccompose2.mjs` 208).
- Error-ring slots and `ERR_TOTAL` through `recordError` (`vsc.mjs` 163–168). Not deduplicated.
- Note-ring slots and `NOTE_TOTAL` through `noteRecord`. `COMPOSE_RESET` goes through `note` → `v.noted.add` and is recorded once per `(kind, channel, offset, stopped PC)`. Other notes (`ASSUMED`, `VIEW`, `PLANC_ZERO`, `SPOS_A18`) are `noteRecord` directly and repeat.
- `HIST_ASSUMED` when A-VSCHIST-3 applied (`vsccompose.mjs` 419).
- Host `v.noted`, the `blendLut` `LUT`, and the `vscTables` `WeakMap` plus `chanValid` / `chanRegs` on first use.

`CMD_CLEAR` (`vsc.mjs` 501) zeros the two totals and leaves `v.noted` in place, so a later compose of the same unwritten register at the same PC does not append another `COMPOSE_RESET` note. `DisplayLab.step` throws when the uncleared error total exceeds 64 or the note total exceeds 512, or when an uncleared error is not allow-listed (`display.mjs` 768–773). `_compose` throws when the note total it read, before its own clear, exceeds 512 (`display.mjs` 1359). `PlaySession.frame` throws when the composite status is not `NONE` or an error other than `PAL_UNWRITTEN` is in the list it just read (`play.mjs` 1766–1767).
