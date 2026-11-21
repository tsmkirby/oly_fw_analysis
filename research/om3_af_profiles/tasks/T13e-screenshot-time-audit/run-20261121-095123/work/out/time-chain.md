# Screenshot-time chain for `PlaySession.frame('boundary')`

Pinned OM-Emu under `om-emu\emu`. Labels: `STATIC` (read in this source), `INFERRED` (from those reads), `PRIOR` (an accepted T13c statement, re-checked at the lines cited here). "Advances lab time" means a step after which `lab.lab_time()` can return a larger value. `lab_time()` is `this.vsc.time()` (`display.mjs` 836), a debugger read of the published lab clock (`display.mjs` 383). Publishing the clock does not change it.

The lab clock moves only inside `Vsc.doorbell`, and only for `CMD_ADVANCE`, `CMD_RUN_TO_FRAME`, and `CMD_RUN_TO_EVENT` (`timer.mjs` 10; `vsc.mjs` 485–509). `Clock.advance` is not called from a `fire` handler (`vsc.mjs` 290–296, `timer.mjs` 112–124, `dml.mjs` 113–116, `audio.mjs` 216–224). CPU instructions take no lab time (`timer.mjs` 136–138). A debugger single step does not accept an interrupt (`machine.mjs` 1–3, `machine.mjs` 359–376).

Default model is E143 (`model.mjs` 16–17). E147 (OM-3) uses that board family (`models.mjs` 695–700). Both are VSC kind 1 (`board.mjs` 43–49). Kind 2 is a different family; it is called out only where `next_boundary()` disagrees with the model.

`frame('boundary')` is `play.mjs` 1748–1769. The boundary branch is 1752–1756.

## 1. `to_boundary` reads `next_boundary`

`play.mjs` 1743–1746, `next_boundary` at 1738–1742.

`next_boundary` reads `lab.vsc.channel(channel)` and, if `running` is set, returns `frame_start + length * line_ns`. Otherwise it returns null. `VscDebug.channel` (`display.mjs` 352–356) copies 48 bytes from the VSC debug window. That window is `K_ROMD` (`vsc.mjs` 124–127). A debugger read copies bytes and does not call the device (`mem.mjs` 325–333). `PRIOR` T13c call-chains v2 §1, re-checked at these lines. **Does not advance lab time.** Maximum advance: 0.

On kind 1, `Vsc.lineNs` reads `CH.LINE_NS` (`vsc.mjs` 184, `GEN2` is false) and `Vsc.nextBoundary` is `frameStart + curLen * lineNs` (`vsc.mjs` 222). `publish` writes those three fields (`vsc.mjs` 200–208). The number `next_boundary()` returns is the model's next boundary at that instant. `STATIC`.

On kind 2 with the channel's bank equal to 1, `lineNs` reads `CH.LINE_NS_EVF` (`vsc.mjs` 184, offset `0x2C`) while `channel()` returns the word at offset `0x14` (`display.mjs` 355, `w[5]`). The harness number is then not the model's next boundary. `STATIC`. E143 and E147 do not take this path.

The value is a local `nb`. `idle_slice(nb)` runs only when `nb !== null && nb > lab.lab_time()` (`play.mjs` 1745). If that test fails, this step returns without calling `idle_slice`. Later sections still run. **When `nb <= lab_time()` (or the channel is not running): this step advances lab time by 0.**

## 2. `idle_slice` → `elapse_until` → `run_to_event`

`idle_slice` is `play.mjs` 1713–1735. It returns immediately when `target <= now` (1716). Otherwise it calls `lab.lt.elapse_until(target, () => lab.lab_time(), (t) => lab.run_to_event(t), hookLimit)` (1726).

`hookLimit` is `(this.settle_hooks ?? STEP_HOOKS) + ms * WAIT_HOOKS_PER_MS` with `ms = ceil((target - now) / 1e6)`. `PlaySession` sets `settle_hooks = 10 * STEP_HOOKS` (`play.mjs` 1071). `STEP_HOOKS` is 40000 and `WAIT_HOOKS_PER_MS` is 9 (`nav.mjs` 22–23). The limit counts HLE hooks. It is not a cap on lab time. Crossing it throws. A throw is not a returned sample.

`MenuLab.native_init` already calls `make_settle_sem` (`menu.mjs` 286), so a play session's `elapse_until` does not create the semaphore again. `elapse_until` is `kernel.mjs` 342–364.

### 2a. What one `run_to_event` does

`DisplayLab.run_to_event` (`display.mjs` 837–841) doorbells `CMD_RUN_TO_EVENT`. `Vsc.doorbell` (`vsc.mjs` 502–509) rejects a limit below `clock.t`, then calls `clock.advance(limit, true)`.

`Clock.advance` (`timer.mjs` 14–30), `firstOnly` true:

- Let `at` be the earliest `next()` of the registered sources (`machine.mjs` 169–185: VSC, timer, and, when the board has them, audio, DML, PDT, EMS1, imgpro, imgpipe).
- If there is no event, or `at > limit`, the loop stops and, because nothing fired, sets `clock.t = limit`.
- If `at <= limit`, it sets `clock.t = at`, fires every source whose `next()` is still `at` (registration order), and stops. It does not then move `t` up to `limit`.
- It never sets `t` past `limit`. A source `fire` does not call `advance`.

So one `run_to_event(target)` returns with `lab_time() <= target`. It stops on the earliest event at or before the limit, or on the limit if no event is due that early. It does not stop on the first event after the limit, and it does not add an instruction quantum, a multi-timestamp batch, or a cross-CPU step. `STATIC`.

`idle_again_limit` is 1000 (`kernel.mjs` 175). It counts idle callbacks that return `'again'`. It does not limit how far one burst of guest code can move the clock between two idle observations.

### 2b. Where `elapse_until` actually stops

The idle callback (`kernel.mjs` 345–352) reads time **before** `runToEvent`:

- If `t < target`, it calls `runToEvent(target)` and returns `'again'` without reading time again.
- If `t >= target`, it logs ``past ${t - target}`` when `t !== target`, signals the settle semaphore, and returns true.

`_idle` (`kernel.mjs` 259–277) handles a presented interrupt **before** `on_idle`. A presented mask causes `_idle` to return so the CPU can take the interrupt. `on_idle` runs only on a later entry, after that guest execution has blocked again, and only when no interrupt is presented and no idle step claims the point (`kernel.mjs` 281–293).

A normal boundary shot is the case where `nb` is the channel's next boundary. `run_to_event(nb)` then fires that boundary (`vsc.mjs` 290–296 calls `boundary` at 232–247): the written bank is latched, `INTST1` bit 0 is set, `frameStart` becomes `nb`, and `curLen` is reloaded from the written vertical total. Kind 1 with a nonzero `SYNC4` alternates `curLen` between the two lengths (`vsc.mjs` 244–246). `publish` raises the channel IRQ when `INTST1 & INTEN1 & irq_mask` is nonzero (`vsc.mjs` 199–205; kind 1 `irq_mask` is `0x103`, `board.mjs` 49). The callback has already returned `'again'`. The next `_idle` iteration takes that interrupt before it can observe `t == nb` and stop.

Guest code that then runs is still inside `elapse_until` (`settling` is true, `kernel.mjs` 355). The callback stops the wait only at the next quiet idle, and it keeps whatever time that guest code left behind. **Maximum advance of the whole `elapse_until`: not bounded by `target`.** `STATIC` for the stop rule; the size is `INFERRED` from the hooks below.

### 2c. Hooks that move time while the wait is in progress

`route_rtos` wraps `OlyEvWt` (`menu.mjs` 329–379, `hle.mjs` 110–114). For a flag in `VSYNC_FLAG_IDS` or `VSYNC_ALIAS_IDS` the wrapper calls the previous stub (`menu.mjs` 323–330). That stub is the kernel RTOS hook (`rtos.mjs` 70–72), which calls `kernel._wait`. `DisplayLab` has replaced that with `display._wait` (`display.mjs` 501–503). This selection does **not** depend on `in_display_run`. During `elapse_until`, `in_display_run()` is false (`menu.mjs` 304) and `lab_task_call()` is false because `settling` is true (`menu.mjs` 310). The vsync stub still runs.

`display._wait` (`display.mjs` 605–617), for a flag in `VSYNC_FLAG_IDS`: `kernel.deliver()`, then, if that flag is clear in the lab map, `run_to_frame(c)`. `run_to_frame` (`display.mjs` 597–602) doorbells `CMD_RUN_TO_FRAME`, which is `clock.advance(nextBoundary(c), false)` (`vsc.mjs` 488–492). `firstOnly` false processes every event at or before that boundary and then sets `t` to that boundary exactly (`timer.mjs` 26–28). The boundary is whatever `nextBoundary` is **at the call**. After section 2b has consumed `nb`, that is `nb + curLen * lineNs` for the same channel, with `curLen` just reloaded (`vsc.mjs` 243–246). It is not clipped to the `elapse_until` target.

`run_to_frame` does not itself deliver the new IRQ. The following `_orig_wait` is `Kernel._wait` (`display.mjs` 502, `rtos.mjs` 79–88): `deliver()` again, then if the lab flag is set the wait returns to the guest, and if it is still clear the wait throws. A successful return therefore comes back into the guest at the new boundary. Nothing in this hook counts waits or stops at the outer target. Another call does the same thing to the boundary after that. `STATIC`.

`OlyTaSS` is the other way around. Its wrapper uses the stand-in only when `in_display_run() || lab_task_call()` (`menu.mjs` 383). Both are false during `elapse_until`, so the call is native passthrough (`menu.mjs` 323–326). The stand-in `_sleep` (`display.mjs` 619–625), which does `advance(d0 * 1e6)` with `d0` unmasked, does **not** run in this section. Native sleep does not call `clock.advance`. `STATIC`.

`S-FRAMEWAIT` and `S-HISTEND` call `run_to_frame` only when `in_display_run()` is true (`menu.mjs` 349–354, `camapp.mjs` 1232–1254). They do not run in this section. `STATIC`.

These do run if the guest reaches them, and their targets are not the elapse target:

- `MdetDl.engine_wait` calls `lab.advance(this.dml.due - lab.lab_time())` when a DML run is busy (`mdet.mjs` 354–366). A run completes `RUN_NS` = `10e6` ns after it starts (`dml.mjs` 39–41, `dml.mjs` 110). `advance` is `CMD_ADVANCE` of that many nanoseconds (`display.mjs` 592–595, `vsc.mjs` 485–486), not clipped to `nb`.
- `ShoeStandIn.run(ms)` and the lens equivalent nest another `elapse_until` to `now + ms * 1e6` (`shoe.mjs` 144–147). The inner wait replaces `on_idle` until it finishes (`kernel.mjs` 354–360).
- While the audio port is playing, `run_to_frame` and `advance` are replaced (`audiohw.mjs` 110–135). The replacement walks `run_to_event` up to the same boundary or the same delta, and `kernel.deliver`s when the port is pending. A delivered handler can re-enter the hooks above. The walk itself does not pass its own target (`audiohw.mjs` 113–118). `TIME_STEPS_MAX` is 100000 (line 54); exceeding it throws.

Idle steps (`kernel.mjs` 176–181, 281–288) run before `on_idle` when no interrupt is presented. `cpu2.idle_step` executes the other core (`cpu2.mjs` 310–319) and does not call `clock.advance`. Shoe, power, and the other idle steps can `lab.calls` a guest handler (`shoe.mjs` 135–141, `power.mjs` 118–121). That handler is back on the paths in this section.

Histogram end during `boundary`, if a kind-1 run is in `HIST_RUNNING`, calls `histSource` (`vsc.mjs` 235, 268–269), which the play session sets to `scene_frame(true)` (`play.mjs` 2552). That path writes the live-view buffer through the bus device and does not `hle.call` (`play.mjs` 2494, `display.mjs` 1145–1148). It does not move the clock. `PRIOR` T13c §1a and §7, re-checked.

**Maximum advance of this step: unbounded by any quantity `next_boundary()` or `vsc.channel(...)` returns before the call.** One successful vsync `OlyEvWt` after `nb` has been consumed adds the frame `boundary()` just opened. Further successful waits add further frames. A DML engine wait adds up to 10 ms measured from the run's start, which can lie past `nb`. The hook budget aborts the wait; it does not force the successful return back to `nb`.

## 3. `camapp.tick`

`play.mjs` 1731, only when `this.camapp !== null && this.camapp.started`, and only after `elapse_until` has returned. `tick` is `camapp.mjs` 1990–2012.

`elapse_until`'s `finally` has cleared `settling` (`kernel.mjs` 360) before `tick` runs. `lab.call` / `lab.calls` increment `call_depth` for the call (`hle.mjs` 225–227). `lab_task_call()` is then true when the current task is the lab task (`menu.mjs` 310). The `OlyTaSS` stand-in is armed: `_sleep` adds `d0 * 1_000_000` ns with `d0` the full register (`display.mjs` 619–623). Vsync `OlyEvWt` still calls `run_to_frame` (section 2c). Neither target is `nb`.

Paths inside `tick` that enter the guest, all `STATIC`:

- `pump` (`camapp.mjs` 1437–1467) `lab.call`s and `settle`s for display replies, display-sync releases, and module acks when those queues are nonempty.
- A due long timer `lab.call`s `MODULE_EVENT_PUBLISH` and `settle`s (`camapp.mjs` 1993–1999).
- `boot_done` (`camapp.mjs` 1862–1870) can `dispatch`, which is `lab.calls` plus `settle` (`camapp.mjs` 1852–1860), while a boot object is still in state 3 or the camera base is in state 11.
- `drain_cpu3` (`camapp.mjs` 1805–1840) can `mdet.serve` or `dispframe_turn` when ring 3 has a post or display-frame bits are pending.
- Due release-sequence posts call `post_all` (`camapp.mjs` 2004–2009, 1895–1902): `lab.call` per callback, then `settle`.
- `mdet.tick` (`mdet.mjs` 455) can `request`, a `lab.call` plus `settle`, and can reach `engine_wait`'s `lab.advance` (section 2c).
- Otherwise `subject.tick` (`subject.mjs` 97–104) `lab.call`s the property reader when the live scene is shown.

`settle` sets `settling` again (`kernel.mjs` 332), so `OlyTaSS` is native **during** `settle` and the stand-in is armed **during** the `lab.call` that precedes it. `PRIOR` T13c §1 for the call list, re-checked; the time consequence is `STATIC` from the stand-in rules.

If `camapp` is null or not started, this step is skipped. Advance 0. If it runs and every queue is empty, `subject.tick` or `mdet.tick` can still enter the guest. **Maximum advance when it enters the guest: unbounded** (`d0` milliseconds, plus any vsync `run_to_frame` and any DML jump). Those quantities are not on `vsc.channel(...)`.

## 4. `audio_hw.drain`

`play.mjs` 1732, `audiohw.mjs` 170–193. `port.take()` swaps out the played block list (`audio.mjs` 227) and the method copies samples to the host sink. No `clock.advance`, no `hle.call`, no `run_to_event`. If `audio_hw` is null the call is skipped. **Maximum advance: 0.** `STATIC`.

## 5. `check_sends`

`play.mjs` 1733, body 1232–1239. Reads `tsnd_pending` and `blocked_sends()`. Throws or returns. No clock call and no guest call. **Maximum advance: 0.** `STATIC`.

## 6. `check_xcpu`

`play.mjs` 1734, body 1228–1230. Reads `xcpu_problems()` and throws or returns. **Maximum advance: 0.** `STATIC`.

## 7. `scene_frame`

`play.mjs` 1754, body 2490–2504. `in_event` is false on this call.

Returns with no guest call, and therefore no clock motion, when there is no live scene (`2492`), a rec-view or play-view hold is set (`2493`), the through-image key is already black (`2496`), or the scene key matches `lv.key` (`2501`). `scene_step` only reads `lab_time()` (`2480–2484`). **Maximum advance on those returns: 0.** `STATIC`.

When the key changes, `load_lv_frame` (`2503`, `display.mjs` 1137–1151) calls `bus_address` because `direct` is null. `bus_address` is `this.step` around `this.call(MM_ADDRESS)` (`display.mjs` 1125–1127). `step` increments `display_runs` (`menu.mjs` 425–427), so `in_display_run()` is true for that call and the `OlyTaSS` stand-in is armed (`menu.mjs` 383), as is `S-FRAMEWAIT` (`menu.mjs` 349–354). `bus_rows` then `call`s `bus_map` and `bus_unmap` (`display.mjs` 1101–1120, 1065–1071). Those calls increment `call_depth` while `settling` is false (`hle.mjs` 225–227). `lab_task_call()` is true for them when the current task is also the lab task (`menu.mjs` 310), which is the condition under which a harness `lab.call` arms the same stand-in outside `step`. **Maximum advance when a frame is loaded: unbounded** (unmasked `d0` milliseconds, or a `run_to_frame` if the callee waits on a vsync or frame flag). `STATIC` for the arming; whether these particular callees execute the hooks is guest code, `INFERRED` only as a possibility the source does not forbid.

The `in_event` true path used from `histSource` does not take this branch (section 2c).

## 8. `a15_apply`

`play.mjs` 1755, body 1771–1777. Mode `'on'` returns a host record. Mode `'auto'` calls `a15_verdict` (`play.mjs` 917–928), which reads the latched bank through `vsc.bank` (`display.mjs` 404–421), a debugger read. `set_assume` writes one debug-window byte (`display.mjs` 381). No doorbell and no guest call. **Maximum advance: 0.** `STATIC`. `PRIOR` T13c §8, re-checked.

## 9. `lab.compose(dev, false)` and its doorbell

`play.mjs` 1756. `compose` (`display.mjs` 1338–1342) calls `_compose` (`1344–1367`) with `next_frame` false.

`next_frame` true is the branch that `step`s `run_to_frame` and `kernel.deliver` (`1347–1351`). **This call does not take that branch.** `STATIC`.

Before the compose doorbell, if `this.img !== null`, `_compose` calls `check_img_unchanged` (`1353`, `1045–1053`). When `img.bus` is set (section 7's load, `display.mjs` 1150), that re-reads the rows through `bus_rows`, hence `bus_map` / `bus_unmap`, the same armed `lab.call`s as section 7. **Maximum advance of the check: 0 when `img` is null or `img.bus` is false; unbounded when `img.bus` is true.** `STATIC`.

The compose itself is `doorbell(CMD_COMPOSE, c)` (`1354`, `587–590`). `cpu_store` (`583–585`, `sim.mjs` 277–285) plants one `0x60` at the stub, single-steps it (`machine.mjs` 359–376; `'s'` takes no interrupt, `machine.mjs` 2–3), and restores the saved registers. The store hits the doorbell MMIO. `CMD_COMPOSE` (`vsc.mjs` 494–499) calls `chanSync` on every channel (`483`, `215–221`), `tables()`, and `compose` or `compose2`. `chanSync` can start a channel at the current `clock.t`; it does not change `clock.t`. `PRIOR` T13c §4 and §6: `compose` / `compose2` do not call `clock.advance`. Re-checked by the absence of any `clock.advance` outside `Vsc.doorbell`'s three time commands (`vsc.mjs` 485–509). The single step does not accept the interrupt the store might raise (`machine.mjs` 188 is referenced from T13c §5; this audit re-checked that `step` does not call `execInterrupt`, `machine.mjs` 359–372).

**Maximum advance of the doorbell step: 0.** `STATIC`.

After the doorbell, `_compose` reads the header, errors, notes, and pixels, clears the rings, and may run `img_edge` (`1355–1366`). Those are debugger reads and host arithmetic (`1294–1333`). They do not move the clock. `frame` then copies host fields and may throw on the composite status (`play.mjs` 1762–1767). That throw does not move the clock either.

## What the returned lab time can be

`frame` returns the pixel triple, not a timestamp. The harness reads `lab_time()` after `frame` returns (`brief.md` §0). That value is the clock after sections 1–9.

Section 1 adds 0. Section 2 can pass `nb`. Sections 3 and 7 and the image check in section 9 can pass it further whenever they enter the guest with the stand-ins armed. Sections 4, 5, 6, 8, and the compose doorbell add 0.
