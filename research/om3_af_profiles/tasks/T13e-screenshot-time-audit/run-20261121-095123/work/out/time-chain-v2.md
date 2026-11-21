# Screenshot-time chain for `PlaySession.frame('boundary')` (v2)

Correction of `work/out/time-chain.md` after Sol's review `audit/previous-review.md`. v1 is unchanged. Labels follow brief §0: `STATIC` (read in this source), `INFERRED` (from those reads, including callee reachability where only a hook's arming was read), `PRIOR` (an accepted T13c or T13d statement, re-checked at the lines cited). "Advances lab time" means a step after which `lab.lab_time()` can return a larger value. `lab_time()` is `this.vsc.time()` (`display.mjs` 836), a debugger read of the published lab clock (`display.mjs` 383).

Every step below is split into three statements:

- **Possible advancement.** Whether the step can make `lab_time()` larger.
- **Maximum.** A number this reading derives, or **unknown** when a successful return can add time and this reading does not derive a least upper bound.
- **Mathematical unboundedness.** Whether, for every finite candidate, some successful `frame('boundary')` return is later. Unproved unless this reading exhibits that successful return. A throw is not a successful return.

The lab clock moves only inside `Vsc.doorbell`, and only for `CMD_ADVANCE`, `CMD_RUN_TO_FRAME`, and `CMD_RUN_TO_EVENT` (`timer.mjs` 10; `vsc.mjs` 485–509). A source `fire` does not call `advance` (`vsc.mjs` 290–296, `timer.mjs` 112–124, `dml.mjs` 113–116). CPU instructions take no lab time (`timer.mjs` 136–138). A debugger single step does not accept an interrupt (`machine.mjs` 1–3, `machine.mjs` 359–376). Times are JavaScript numbers, exact as integers below 2^53 ns (`timer.mjs` 2–3).

## Session and model conditions

The brief's correction names the sessions: E147 harness display sessions, menu screens, no live view started by the harness. The harness source is not in this workspace. What follows is what the OM-Emu source does when `MODEL === 'E147'`, plus which of the brief's session facts this source can and cannot settle.

`MODEL` is `OM_EMU_MODEL` or else `E143` (`model.mjs` 10–19). `MODEL_INFO` is `MODELS[MODEL]`. E147 is the OM-3 entry (`models.mjs` 579–701): board family `E143` (`models.mjs` 695–700), so VSC kind 1, `irq_mask` `0x103`, `display_wait_stand_ins: false` (`board.mjs` 43–49, 180). `ON_LAB_MODEL` is false on E147 (`model.mjs` 16–17).

Settled from that entry and the constructors it feeds:

- `subject` and `mdet` are fields of the E143 entry (`models.mjs` 330–338, 442–449), not of E147. `CamApp` therefore sets `this.subject` and `this.mdet` to null (`camapp.mjs` 876–879). `tick` does not call `mdet.tick` or `subject.tick` (`camapp.mjs` 2011–2012).
- `audio` is a field of the E143 entry (`models.mjs` 173). E147 has none. Default `opts.audio` is `'auto'` (`play.mjs` 1040–1043), so `audio_hw` stays null and `H-AUDTIME` does not wrap `advance` or `run_to_frame`.
- `vsync_alias_flags` is on E144 (`models.mjs` 726). E147 leaves `VSYNC_ALIAS_IDS` empty (`display.mjs` 73).
- `--take probe` throws unless `ON_LAB_MODEL` (`play.mjs` 1051–1053). `TakeProbe` is constructed only for that option (`camapp.mjs` 1433). On E147 the probe, its hot shoe, and `shoe.run` are not installed.
- `--cpu2 native` throws unless `ON_LAB_MODEL` (`play.mjs` 1058–1059). CPU 2's idle step is not installed.
- E147's power note says S-IOEXP does not run (`models.mjs` 649–651). This reading did not re-walk every installer; the display-shot path below does not call `PowerOff.idle_step`.

`NativeLens.run` is reachable only from `NativeLens.bring_up` (`lens.mjs` 107–117). `frame` does not call `bring_up`. The lens object may exist: `lens_native` is true (`models.mjs` 598–600) and the default lens option is `'native'` when storage runs (`play.mjs` 1153–1159, 1188–1190). Its `run` is the bring-up start loop, which has returned before a later `frame('boundary')`. No other call site of `NativeLens.run` or `HotShoe.run` exists (`lens.mjs` 108, `take.mjs` 525). `STATIC` for that call graph.

Not settled from source, because the harness is absent:

- That the process model is E147, that the screen is a menu, and that nothing called `PlaySession.scene` with `liveview: true` (`play.mjs` 2423–2436). `this.scene` starts null (`play.mjs` 1137). Under the brief's condition the live-view branches below do not run. This reading cannot see the calls that would violate the condition.
- Whether, at the shot, `camapp` queues, long timers, release-sequence timers, the CPU 3 ring, or `media.busy()` are empty. Those are session history.
- Whether `opts.camapp_components` was set. The constructor default is false (`camapp.mjs` 864), and `boot_done` returns immediately then (`camapp.mjs` 1864).

`frame('boundary')` is `play.mjs` 1748–1769. The boundary branch is 1752–1756. The quoted harness calls it from host JavaScript (`brief.md` §0). That call is not inside `MenuLab.step` or `DisplayLab.task_message`, which are what raise `display_runs` and `depth` (`menu.mjs` 425–427, `display.mjs` 723–733).

## 1. `to_boundary` reads `next_boundary`

`play.mjs` 1743–1746, `next_boundary` at 1738–1742.

`next_boundary` reads `lab.vsc.channel(channel)` and, if `running` is set, returns `frame_start + length * line_ns`. Otherwise null. `VscDebug.channel` (`display.mjs` 352–356) copies 48 bytes from the VSC debug window. That window is `K_ROMD` (`vsc.mjs` 124–127). A debugger read copies bytes and does not call the device (`mem.mjs` 325–333). `PRIOR` T13c call-chains v2 §1, re-checked. **Possible advancement: none. Maximum: 0. Unboundedness: no.**

On kind 1, `Vsc.lineNs` reads `CH.LINE_NS` (`vsc.mjs` 184; `GEN2` is false) and `Vsc.nextBoundary` is `frameStart + curLen * lineNs` (`vsc.mjs` 222). `publish` writes the running flag, the frame start, and the length (`vsc.mjs` 200–208). The number `next_boundary()` returns is the model's next boundary at that instant. `STATIC`. Kind 2 with bank 1 reads a different line-time word (`vsc.mjs` 184, `display.mjs` 355). E147 does not take that path.

`idle_slice(nb)` runs only when `nb !== null && nb > lab.lab_time()` (`play.mjs` 1745). Later sections still run. **When `nb` is null or `nb <= lab_time()`: this step's advance is 0.**

## 2. `idle_slice` → `elapse_until` → `run_to_event`

`idle_slice` is `play.mjs` 1713–1735. It returns immediately when `target <= now` (1716). Otherwise it calls `lab.lt.elapse_until(target, () => lab.lab_time(), (t) => lab.run_to_event(t), hookLimit)` (1726).

`hookLimit` is `(this.settle_hooks ?? STEP_HOOKS) + ms * WAIT_HOOKS_PER_MS` with `ms = ceil((target - now) / 1e6)`. `PlaySession` sets `settle_hooks = 10 * STEP_HOOKS` (`play.mjs` 1071). `STEP_HOOKS` is 40000 and `WAIT_HOOKS_PER_MS` is 9 (`nav.mjs` 22–23). For a boundary shot the limit is `400000 + 9 * ceil((nb - lab_time()) / 1e6)`. The harness can compute that from `next_boundary()` and `lab_time()` plus those constants. It counts HLE stubs. Crossing it throws (`hle.mjs` 275). A throw is not a returned sample.

`MenuLab.native_init` calls `make_settle_sem` (`menu.mjs` 286), so this `elapse_until` does not create the semaphore. `elapse_until` is `kernel.mjs` 342–364. It passes `hookLimit` to `nk.svc('twai_sem', …)` (359). `svc` is one `hle.call` (`kernel.mjs` 128–130).

### 2a. One `run_to_event`

`DisplayLab.run_to_event` (`display.mjs` 837–841) doorbells `CMD_RUN_TO_EVENT`. `Vsc.doorbell` (`vsc.mjs` 502–509) rejects a limit below `clock.t`, then calls `clock.advance(limit, true)`.

`Clock.advance` (`timer.mjs` 14–30) with `firstOnly` true:

- `at` is the earliest `next()` of the registered sources (`machine.mjs` 169–185).
- If there is no event, or `at > limit`, the loop stops and, because nothing fired, sets `clock.t = limit`.
- If `at <= limit`, it sets `clock.t = at`, fires every source whose `next()` is still `at`, and stops. It does not then move `t` up to `limit`.
- It never sets `t` past `limit`.

**Possible advancement: up to the limit, from the time at the call. Maximum: `lab_time()` on return is `<= limit`. It stops on the earliest event at or before the limit, or on the limit if none is due. An event strictly after the limit stays pending. No instruction quantum, multi-timestamp batch, or cross-CPU time step is inside the command. Unboundedness: no.** `STATIC`.

### 2b. Where `elapse_until` returns

The idle callback (`kernel.mjs` 345–352) reads time **before** `runToEvent`:

- If `t < target`, it calls `runToEvent(target)` and returns `'again'` without reading time again.
- If `t >= target`, it logs ``past ${t - target}`` when `t !== target`, signals the settle semaphore, and returns true.

That log is the time at the quiet idle. It is not the time at which `elapse_until` returns to `idle_slice`. The signal is `isr_call` of `isig_sem` (`kernel.mjs` 349, 383–388). `_idle` then dispatches when the callback returned true (`kernel.mjs` 299–303). `twai_sem`'s `hle.call` returns only when that SVC reaches its done pc (`hle.mjs` 245–249, `kernel.mjs` 359–363). Guest and hook code on the way from the signal to that pc still runs inside the same `_loop1`, and a hook there can move the clock before the JavaScript assignment `out = elapse_until(...)` completes. **Possible advancement past `target`: yes, both before the stopping idle and between that idle and the JavaScript return. Maximum: unknown. Unboundedness: unproved.** The stop rule itself is `STATIC`. The size is `INFERRED` from §§2e–2g.

`idle_again_limit` is 1000 (`kernel.mjs` 175). `_idle` increments `moves` for each `'again'` and throws when `moves > 1000` (`kernel.mjs` 293–297). A successful wait therefore completes at most 1000 `'again'` callbacks and then one stopping callback. The counter is local to one `_idle` invocation. It does not count nanoseconds, and it does not count stubs inside the guest burst between two idle observations. A nested `elapse_until` would run another `_idle` with its own `moves`.

### 2c. IRQ presentation at the boundary

`run_to_event(nb)` fires `boundary` when that boundary is the earliest event at or before `nb` (`vsc.mjs` 290–296 calls `boundary` at 232–247). `boundary` sets `INTST1` bit 0, sets `frameStart` to that time, and reloads `curLen` from the written vertical total masked by `LINE_MASK`. Kind 1 `LINE_MASK` is `0x7FFF` (`vsc.mjs` 32, 245–246). A nonzero `SYNC4` alternates `curLen` with the second field, also masked to 15 bits (`vsc.mjs` 245–246). If `curLen` or `lineNs` is then 0, `running` becomes false (`vsc.mjs` 247).

`publish` drives the channel IRQ line only when `(INTST1 & INTEN1 & irq_mask) !== 0` (`vsc.mjs` 199–205). Kind 1 `irq_mask` is `0x103`, which includes bit 0 (`board.mjs` 49). `INTEN1` is a firmware register. This reading does not show it set. `Intc.setLine` recomputes `LEVEL_MASK` (`intc.mjs` 110–132). `presented` requires the IRQ's level word to equal `1 << level` and the line to be high (`intc.mjs` 83–89). `_idle` returns so the CPU can take an interrupt only when `level_mask()` is nonzero (`kernel.mjs` 265–277, `irq.mjs` 66). It does that **before** `on_idle` (`kernel.mjs` 266–277).

**Possible advancement from the IRQ path: yes, when the line is raised and the level word makes `level_mask` nonzero, the next `_idle` runs the guest before it can observe `t == nb` and stop.** That guest is still inside `elapse_until` (`settling` is true, `kernel.mjs` 355). **Maximum: unknown. Unboundedness: unproved.** Reaching the captured boundary does not by itself present the IRQ. `STATIC` for the predicates; the firmware's `INTEN1` and level word at shot time are unread, so whether this shot presents the IRQ is `INFERRED` as open.

### 2d. Primary versus alias vsync

`route_rtos` wraps `OlyEvWt` (`menu.mjs` 329–379). The wrapper calls the previous stub when `d0` is in `VSYNC_FLAG_IDS` or `VSYNC_ALIAS_IDS` (`menu.mjs` 312, 330). The stub chain is the kernel RTOS hook (`rtos.mjs` 70–72) and then `display._wait`, which replaced `kernel._wait` (`display.mjs` 501–503). This selection does not read `in_display_run` or `settling`.

`display._wait` (`display.mjs` 605–617) special-cases only `VSYNC_FLAG_IDS`, not the aliases. For a primary id it counts a wait, calls `kernel.deliver()`, and, when that flag is clear in the lab map, calls `run_to_frame`. `run_to_frame` (`display.mjs` 597–602) doorbells `CMD_RUN_TO_FRAME`: `clock.advance(nextBoundary(c), false)` (`vsc.mjs` 488–492). `firstOnly` false processes every event at or before that boundary and then sets `t` to that boundary (`timer.mjs` 26–28). The boundary is `nextBoundary` **at the call**. After §2c has consumed `nb`, that is `frameStart + curLen * lineNs` with `curLen` just reloaded (`vsc.mjs` 243–246). It is not clipped to the `elapse_until` target. One such jump adds at most `0x7FFF * line_ns` ns when `line_ns` is the debug-window word already published: `lineNs` reads that word (`vsc.mjs` 184), `publish` does not rewrite it, and the writers are `set_line_ns`, `set_line_ns_evf`, and `hdmi_line` (`display.mjs` 372–375, 956–975). None of those is on the E147 `frame('boundary')` path (§3.3). `curLen` is masked to `0x7FFF` at the boundary even if the guest stored a larger vertical total (`vsc.mjs` 216, 245).

`run_to_frame` does not itself deliver the new IRQ. The following `_orig_wait` is `Kernel._wait` (`display.mjs` 617, `rtos.mjs` 79–88): `deliver()` again, then if the lab flag is set the wait returns to the guest, and if it is still clear the wait throws. A successful primary wait that found the flag clear therefore returns into the guest at the boundary it just jumped to. Another successful call can do the same to the boundary after that. The source does not count those calls against `nb`.

An alias id is routed to the stub by `menu.mjs` 330 and then falls through `_wait` into `Kernel._wait`. That path delivers and throws while the flag is clear (`rtos.mjs` 84–85). It does not call `run_to_frame`. E147's alias list is empty (§ session). On a body that has aliases, alias waits and primary waits are different.

**Possible advancement: one primary wait with the host flag clear can jump to that channel's then-current next boundary, which can be the frame after `nb`. Maximum of one such jump: `0x7FFF * line_ns` under the line-time stability above, or unknown if a host writer changes `line_ns` during the shot. How many successful primary waits run before `frame` returns: unknown. Unboundedness of the aggregate: unproved.** The routing and the one-jump rule are `STATIC`. That the guest completes any particular number of waits is `INFERRED` and open.

`S-FRAMEWAIT` calls `run_to_frame` only when `in_display_run()` is true and the frame-wait word exists (`menu.mjs` 349–354). `standIns` is false on this board, so `frameFlag` is null (`menu.mjs` 320–321) and that branch does not run. `S-HISTEND` calls `run_to_frame` only under `native_tra` and `in_display_run()` (`camapp.mjs` 1232–1254). `native_tra` requires `camapp_components` (`camapp.mjs` 867). Default components are false.

### 2e. Sleep-hook gating during the wait

`OlyTaSS`'s wrapper uses the stand-in only when `in_display_run() || lab_task_call()` (`menu.mjs` 383).

- `in_display_run()` is `(depth ?? 0) > 0 || display_runs > 0` (`menu.mjs` 304). `settling` does not appear.
- `lab_task_call()` is `call_depth > 0 && !settling && current() === tcb(tid)` (`menu.mjs` 310). `settling` true makes this false.

`elapse_until` sets `settling` true for the `twai_sem` (`kernel.mjs` 355) and clears it in `finally` (360). While that flag stays true, `lab_task_call()` is false. It does not by itself make `in_display_run()` false. The host `frame('boundary')` call does not enter `step` or `task_message`, so at entry `display_runs` and `depth` are 0. This reading found no assignment on the idle-slice path that raises them before `camapp.tick`. A guest handler reached from `deliver` (`rtos.mjs` 50–60) could call one. That callee was not inspected. **While both predicates stay false, the wrapper takes native passthrough (`menu.mjs` 323–326). Native `OlyTaSS` does not call `clock.advance`.** `STATIC` for the predicates. **That both stay false for the whole slice is `INFERRED` from the host call shape, and it is open if a handler enters `step` or `task_message`.**

`_sleep`, when the wrapper does select it, does `advance(d0 * 1_000_000)` (`display.mjs` 619–623). `d0` in the hook is a machine register. Register packets are `Uint32Array` (`sim.mjs` 28–30, 225–228), so the value is in `0 .. 2^32-1`. One stand-in sleep therefore requests at most `(2^32 - 1) * 1_000_000` ns. That product is below 2^53, so it is an exact integer. `S-TIMERSLEEP` masks `d0` to 16 bits (`menu.mjs` 411–414) and is installed only when `display_wait_stand_ins` is true (`menu.mjs` 410). On this board it is not installed.

A nested `elapse_until` would clear `settling` in its own `finally` (`kernel.mjs` 360) before the outer `twai_sem` returns, which would re-enable `lab_task_call()` for the rest of the outer wait. The nested callers are not on this path (§2g).

### 2f. Hook budgets and nested budgets

`_loop1` (`hle.mjs` 229–275) counts every stub (`used += 1` at 267) and throws `more than ${limit} stub calls` when `used >= limit` at the loop head. `drained` is set to 0 (241) and nothing in `hle.mjs` increments it, so it adds nothing. A successful `_loop1` therefore completes at most `limit` stubs. The outer `twai_sem` uses the idle-slice limit from §2.

Stubs inside a nested `hle.call` / `hle.calls` do not increment the outer `used`. The outer counts one for the stub that entered the nested call. Each nested `_loop1` has its own `used` and its own `limit` (`hle.mjs` 225–229).

`Kernel._deliver` (`rtos.mjs` 50–62) runs at most `bound` handler waves (default 8) and throws if a source is still pending. Each handler is `hle.calls` with the default limit 5000 (`hle.mjs` 218, `rtos.mjs` 59). `display._wait` and `Kernel._wait` both call `deliver`. A handler can call `OlyEvWt`, which calls `deliver` again. The per-call bound of 8 does not cap that depth. `advance` also calls `deliver` after the clock jump (`display.mjs` 592–595).

`LabTask.settle`, used after the slice's guest calls, is another `twai_sem` with default limit 200000 (`kernel.mjs` 315–336). Its stubs are not the idle-slice budget.

**These caps make each individual `_loop1` finite. They do not, by themselves, give a number for the sum of clock jumps on a successful `frame` return, because the nesting depth of `deliver` is not given a source maximum, and a throw at a limit is not the same fact as a successful return landing under a stated time. Mathematical unboundedness is also unproved: this reading does not exhibit a successful return past every finite candidate. The guest may take the jump a bounded number of times, or a limit or a stack overflow may throw before `frame` returns.** `STATIC` for the counters and the separate budgets. The successful-return total is `INFERRED` as unknown.

### 2g. Other time movers, and where shoe and lens sit

`MdetDl.engine_wait` calls `lab.advance(this.dml.due - lab.lab_time())` when a DML run is busy (`mdet.mjs` 354–366). A run's `due` is `clock.t + RUN_NS` with `RUN_NS = 10e6` (`dml.mjs` 39–41, 110). That `advance` is not clipped to `nb`. On E147 `this.mdet` is null, so `engine_wait` is not installed. The branch does not apply to these sessions. `STATIC` for the null and for the advance the method would perform if it were installed. If `due` were already past, the argument would be negative; this reading did not follow a negative argument through `doorbell`, and the method is not on this model.

`HotShoe.run(ms)` (`shoe.mjs` 144–147) nests `elapse_until` to `now + ms * 1e6` with limit `STEP_HOOKS * 4 + ms * WAIT_HOOKS_PER_MS`. Its only caller is `TakeProbe.stb_wait` (`take.mjs` 522–526), which `deliver` runs (`take.mjs` 326–330) from `CamApp.pump` when `take.pending` is nonempty (`camapp.mjs` 1439–1442). `stb_wait` repeats `shoe.run(STB_STEP_MS)` until the strobe reply is recorded or `STB_ANSWER_MS` (1000) ms of lab time have passed (`take.mjs` 519–526, 742; `STB_STEP_MS` is 10). The inner `elapse_until` replaces `on_idle` until it returns (`kernel.mjs` 354–360). On E147 `TakeProbe` is not constructed, so this nest is not reachable from `frame('boundary')`. `STATIC`.

`NativeLens.run(ms)` (`lens.mjs` 114–117) is the same nest, with `LENS_STEP_MS` 10, called from `bring_up` until the lens is ready or `LENS_START_MS` (1000) ms have passed (`lens.mjs` 48, 107–109). It is not reachable from `frame('boundary')`. `STATIC`.

`MenuLab.elapse` and `nav.mjs`'s wait (`menu.mjs` 438–441, `nav.mjs` 409) are the other `elapse_until` callers. `frame` does not call them.

While an audio port is playing, `run_to_frame` and `advance` are replaced (`audiohw.mjs` 110–135). The replacement walks `run_to_event` up to the same target and delivers when the port is pending. `TIME_STEPS_MAX` is 100000 (`audiohw.mjs` 54); exceeding it throws. The walk does not pass its own target (`audiohw.mjs` 113–118). E147 does not construct `AudioHw` under the default audio option, so the replacement is absent. `STATIC`.

Idle steps (`kernel.mjs` 176–181, 281–288) run before `on_idle` when no interrupt is presented. They return `'again'`, `'ready'`, or false. `cpu2.idle_step` is not installed on E147. Shoe's idle step is not installed. A `'ready'` return dispatches (`kernel.mjs` 289). Any guest that dispatch runs is back under §§2c–2e. **Possible advancement from an idle step itself: none, unless its callback calls a clock command. Maximum of the guest it might enter: unknown, same as §2f. Unboundedness: unproved.**

Histogram end during `boundary`, if a kind-1 run is `HIST_RUNNING`, calls `histSource` (`vsc.mjs` 235, 268–269). The default is an empty function (`vsc.mjs` 115). The play session replaces it with `scene_frame(true)` only inside `scene_attach` (`play.mjs` 2543–2552), which runs when live view is turned on (`play.mjs` 2436). Under the brief's condition that replacement has not run, so the histogram end calls the empty function. **Possible advancement: none. Maximum: 0.** `STATIC`. `PRIOR` T13c §1a and §7 describe the bus-device path after `scene_attach`; that path is the one this session condition excludes. `scene_attach` and `scene_blank` both call `load_lv_frame` (`play.mjs` 2546, 2555), which would set `img.bus`. They are not on a session that never started live view.

**Section 2 as a whole. Possible advancement past `nb`: yes, by a successful primary vsync `run_to_frame` after `nb` is consumed, and by any later clock command the guest reaches under §2f. Maximum: unknown. Unboundedness: unproved.** One `run_to_event(nb)` stays `<= nb` (§2a). The hook budget aborts a call that exceeds it. That fact does not pull a successful return back to `nb`, and it does not prove there is no larger finite ceiling.

## 3. `camapp.tick`

`play.mjs` 1731, only when `this.camapp !== null && this.camapp.started`, after `elapse_until` has returned. `start` sets `started` true at the end of bring-up (`camapp.mjs` 949). `tick` is `camapp.mjs` 1990–2012.

`elapse_until`'s `finally` has cleared `settling` (`kernel.mjs` 360) before `tick` runs. `lab.call` / `lab.calls` increment `call_depth` (`hle.mjs` 225–227). The host continues on the lab task: `twai_sem` returns to that task. `lab_task_call()` is then true for the body of such a call (`menu.mjs` 310). The `OlyTaSS` stand-in is armed for that body. `STATIC` for the arming. Whether the callee executes `OlyTaSS` or a primary `OlyEvWt` is guest code. **The timing consequence is `INFERRED`: possible, maximum unknown, unboundedness unproved.** `settle` sets `settling` true again (`kernel.mjs` 332), so during the settle that follows a call the sleep stand-in is off and the primary vsync stub is still on (§2d).

If `camapp` is null or not started, this step is skipped. Advance 0. On a display session that finished bring-up, `camapp` is non-null and started (`play.mjs` 1307–1308).

### 3.1 `pump` and TAKE

`tick` calls `pump` first (`camapp.mjs` 1991). The loop (`camapp.mjs` 1437–1489) drains, in order, `take.pending`, `dispq_deliver`, `dispsync`, `acks`, and `play_pending`, then calls `output_device` and maybe `media.tick`.

`take.deliver` (`take.mjs` 326–330) runs only when `this.take` exists and `pending` is nonempty (`camapp.mjs` 1439–1442). The counter throws after 200 delivers in one `pump`. `deliver` runs one `pending.run` and then `settle`. The strobe item's `run` is `stb_wait`, which nests `shoe.run` (§2g). Other `pending.run` bodies are `lab.call` / `lab.calls` of a completion (`take.mjs` 303–305, 347–349, 360) with `LIMIT` from that module. On E147 `this.take` is null, the loop term is false, and none of these runs. **Branch does not apply. Possible advancement from TAKE on these sessions: none. Maximum: 0.** `STATIC`. On a model where the probe is installed, each `stb_wait` can nest shoe elapses of 10 ms targets for up to 1000 ms of observed lab time, and each inner wait has its own hook budget (§2f, §2g). That maximum is still not a pre-shot `next_boundary` bound, and it is not this session.

### 3.2 The other pump branches

Each of these enters the guest only when its queue is nonempty. Emptiness at the shot is session history. This reading cannot settle it. Counters throw rather than spin: display replies 200 (`camapp.mjs` 1446), dispsync releases 20 (1455), module acks 200 (1471), play requests 50 (1487).

- Display reply: `lab.call(OLYQEWR, …, 2000000)` then `settle` (`camapp.mjs` 1450–1451).
- Dispsync: `lab.call` of the sync setter, limit 2000, and of image sync, limit 2000000, then `settle` (`camapp.mjs` 1461–1467).
- Module ack, and the optional TAKE-ready event: `lab.call(OLYQEWR, …, 2000000)` and `settle` (`camapp.mjs` 1474–1483). The TAKE-ready event is data on an ack. It does not construct `TakeProbe`.
- Play finish: `lab.calls` of the notify, limit 50000000, then `settle` (`camapp.mjs` 1622–1623). Erase and card paths inside `play_erase` add further `lab.call`s (`camapp.mjs` 1669–1673) when that request is an erase. Menu screens can have play requests; this reading cannot see the queue.

`output_device` (`camapp.mjs` 1520–1541) does `lab.call` (limit 20000) and `lab.calls` (limit 500000000) and `settle`. `outdev` is an array only when `hdmi_port && MODEL === 'E143'` (`camapp.mjs` 855). On E147 it is null, and `while (this.outdev?.length)` does not run (`camapp.mjs` 1490). The HDMI `hdmi_line` calls at 1493 and 1540 are on that E143 path. **On E147 this branch does not apply. Maximum: 0.** `STATIC`.

`media.tick` runs when `this.media && this.media.busy()` (`camapp.mjs` 1496–1499). `busy` is a format, a switch, or a pending end (`media.mjs` 124). `tick` (`media.mjs` 318–328) calls helpers that `lab.call` / `lab.calls` with `LIMIT` 50000000 (`media.mjs` 66, 156–313). The 30000 ms figure at `media.mjs` 324 is a throw if a format has no reply, not a clock advance. If `tick` queues display or ack work, `pump` calls itself once (`camapp.mjs` 1499). **Possible advancement: yes, when `busy()` is true and a callee hits an armed sleep or a primary vsync wait. Maximum: unknown. Unboundedness: unproved.** Arming is `STATIC`. Reachability of the clock hooks is `INFERRED`. Whether a menu shot has `media` busy is unsettled.

### 3.3 Long timers, boot, CPU 3, release posts

After `pump`, `tick` (`camapp.mjs` 1992–2012):

- A due long timer: `lab.call(MODULE_EVENT_PUBLISH, …, 50000000)`, `settle`, `pump` (`camapp.mjs` 1993–1999). Due-ness depends on `lab_time()` and earlier `at` posts. Unknown at the shot.
- `boot_done` (`camapp.mjs` 1862–1878): returns immediately when `!components || native_tra || boot_finished`. Default `components` is false. When it does run, `dispatch` is `lab.calls` with limit 200000000 and a `settle` (`camapp.mjs` 1852–1860), at most 8 iterations. **Under the constructor default: possible advancement none, maximum 0.** If the option is on: possible, maximum unknown, unboundedness unproved. The option is not visible in this workspace.
- `drain_cpu3` (`camapp.mjs` 1805–1840): returns immediately when no CPU 3 doorbell is pending and `df_bits` is 0. A `DISP_FRAME` remote call sets bits and `dispframe_turn` does `lab.call` with limits 5000000 and 20000000 (`camapp.mjs` 1067–1083). An unknown function throws, unless `research_cpu3_handlers` has it (`camapp.mjs` 1831–1835). That map is unset in the constructor. MDET function matches require `this.mdet`, which is null, so an MDET-shaped post throws rather than calling `engine_wait`. **Possible advancement when the ring holds a display-frame post: yes, inside those `lab.call`s, maximum unknown, unboundedness unproved.** Ring contents are session history.
- Due release-sequence posts: `post_all` (`camapp.mjs` 1895–1903, 2004–2009) does `lab.call(SHOOT_POST, …, 50000000)` per callback, one `settle`, and `pump`. The posts are armed by `key()`, which `frame` does not call. A shot with no earlier shutter or movie key has an empty `timed` list unless something else called `at`. **Possible advancement if the list is nonempty: yes. Maximum: unknown. Unboundedness: unproved.** Emptiness is unsettled. `END_SHOOTING_PICTURE` can call `save_slot` and storage writes (`camapp.mjs` 1906–1921); those are further guest calls of the same class when they run.

### 3.4 MDET

`mdet.tick` (`mdet.mjs` 455–471) returns immediately when the application is not started or `subject` is null. When the live scene is shown and the setting names a kind, `request` does `lab.call` of the MDET API with `LIMIT` 2000000 (`mdet.mjs` 130, 472–483) and `settle`, then `drain_cpu3`. Once per `OFFER_NS` (`1e9/15`, `mdet.mjs` 138) `offer` (`mdet.mjs` 485–504) calls `sub.call(aspect_code)`, then `lab.call` of `offer` with the same limit, `settle`, and `drain_cpu3`. `SubjectFrames.call` is `lab.call` with limit 2000000 (`subject.mjs` 93). The offer's guest can reach `engine_wait`'s `advance` of up to 10 ms from the run start (§2g). `take_serve` is not called from `tick`; the comment says no session calls it (`mdet.mjs` 512–516).

On E147 `mdet` and `subject` are null, so `tick` does not call this method. **Branch does not apply. Possible advancement from MDET on these sessions: none. Maximum: 0.** `STATIC`. The method's own clock effect, were the facts present and live view on, would be the armed calls plus at most one 10 ms engine jump per `engine_wait`, with the number of offers tied to lab time already elapsed. That would still leave the armed-call maximum unknown.

### 3.5 Subject

`SubjectFrames.tick` (`subject.mjs` 97–114) throws if `camapp.mdet` is set, returns if the application is not started, and clears or returns when `live()` is false. `live()` requires `scene.liveview` and the shooting state and no hold (`subject.mjs` 89–92). When it writes, `frames` calls `aspect_code`, `state`, property reads, the transform index and row (`subject.mjs` 118–147), all through `call` (limit 2000000). `post` calls `up_face`, `settle`, and `drain_cpu3` (`subject.mjs` 181–187). `mode` calls the frame-mode setter (`subject.mjs` 175–179).

On E147 `subject` is null, and the `else` at `camapp.mjs` 2012 does not call `tick`. **Branch does not apply. Possible advancement from S-SUBJECT on these sessions: none. Maximum: 0.** `STATIC`. The aspect, transform, and post calls are those `lab.call`s. Their clock effect would be `INFERRED` from arming, the same unknown maximum, and they require a live scene this session condition excludes.

**Section 3 as a whole, on these sessions. Possible advancement: yes, from any nonempty pump, timer, CPU 3, release, or media branch whose callee reaches an armed `OlyTaSS` or a primary vsync wait. Maximum: unknown. Unboundedness: unproved.** TAKE, MDET, subject, and E143 output-device do not add a path here.

## 4. `audio_hw.drain`

`play.mjs` 1732. The call is skipped when `audio_hw` is null, which is the E147 default (§ session). `drain` (`audiohw.mjs` 170–193) copies played blocks. It does not call `clock.advance`, `hle.call`, or `run_to_event`. **Possible advancement: none. Maximum: 0. Unboundedness: no.** `STATIC`.

## 5. `check_sends`

`play.mjs` 1733, body 1232–1239. Reads `tsnd_pending` and `blocked_sends()`. Throws or returns. No clock call and no guest call. **Maximum: 0.** `STATIC`.

## 6. `check_xcpu`

`play.mjs` 1734, body 1228–1230. Reads `xcpu_problems()` and throws or returns. **Maximum: 0.** `STATIC`.

## 7. `scene_frame`

`play.mjs` 1754, body 2490–2504. `in_event` is false on this call.

Returns before any guest call when there is no live scene (`2492`), a rec-view or play-view hold is set (`2493`), the through-image key is already black (`2496`), or the scene key matches `lv.key` (`2501`). `scene_step` only reads `lab_time()` (`2480–2484`). **On those returns, maximum 0.** `STATIC`.

The brief's condition (no live view started; `scene` starts null and becomes live only through `scene()`, `play.mjs` 1137 and 2426–2436) takes the return at 2492. **Possible advancement: none. Maximum: 0.** This reading cannot see the harness to confirm it never called `scene`. Under a live view the changed-key path calls `load_lv_frame` → `bus_address` → `step` (`display.mjs` 1125–1127, 1137–1144), which increments `display_runs` and arms `OlyTaSS` for that call (`menu.mjs` 425–427, 383). `bus_rows` then `call`s `bus_map` and `bus_unmap` (`display.mjs` 1065–1071, 1101–1120). **That arming is `STATIC`. That those callees execute a sleep or a vsync wait is `INFERRED`, maximum unknown, unboundedness unproved.** The no-live-view sessions do not take it.

## 8. `a15_apply`

`play.mjs` 1755, body 1771–1777. Mode `'on'` returns a host record. Mode `'auto'` calls `a15_verdict` (`play.mjs` 917–928), which reads the latched bank through `vsc.bank` (`display.mjs` 404–421). `set_assume` writes one debug-window byte (`display.mjs` 381). No doorbell and no guest call. **Maximum: 0.** `STATIC`. `PRIOR` T13c §8, re-checked.

## 9. `lab.compose(dev, false)` and its doorbell

`play.mjs` 1756. `compose` (`display.mjs` 1338–1342) calls `_compose` (`1344–1367`) with `next_frame` false.

`next_frame` true is the branch that `step`s `run_to_frame` and `kernel.deliver` (`1347–1351`). **This call does not take that branch.** `STATIC`.

Before the compose doorbell, if `this.img !== null`, `_compose` calls `check_img_unchanged` (`1353`, `1045–1053`). `img` starts null (`display.mjs` 505). `load_lv_frame` sets `img.bus` true (`display.mjs` 1150). Its play-path callers are `scene_frame` and `scene_recview` (`play.mjs` 2496, 2503, 2512). Both return before the load when live view was never started (`play.mjs` 2492, 2511). `load_img` (`display.mjs` 1035–1041) sets `img` without `bus`. This reading did not find a `frame('boundary')` caller of `load_img`. **Under the session condition the check is skipped or, if some earlier host call left `img` with `bus` false, it reads the IMG region with no guest call. Possible advancement of that check: none. Maximum: 0.** If `img.bus` were true, the re-read would be the same armed `bus_map` / `bus_unmap` calls as §7, maximum unknown. Whether `ctx.l.img` is null is a field the lab object holds; this reading cannot see the shot's value.

The compose itself is `doorbell(CMD_COMPOSE, c)` (`1354`, `587–590`). `cpu_store` (`583–585`) plants one store, single-steps it (`machine.mjs` 359–376; `'s'` takes no interrupt, `machine.mjs` 2–3), and restores registers. `CMD_COMPOSE` (`vsc.mjs` 494–499) calls `chanSync` (`483`, `215–221`), `tables()`, and `compose` or `compose2`. `chanSync` can start a channel at the current `clock.t`. It does not change `clock.t`. `PRIOR` T13c §4 and §6: `compose` / `compose2` do not call `clock.advance`. Re-checked by the absence of `clock.advance` outside the three time commands (`vsc.mjs` 485–509). The single step does not call `execInterrupt` (`machine.mjs` 359–372). **Possible advancement of the doorbell: none. Maximum: 0.** `STATIC`.

After the doorbell, `_compose` reads the header, errors, notes, and pixels (`1355–1366`). Debugger reads and host arithmetic (`1294–1333`). `frame` may throw on the composite status (`play.mjs` 1762–1767). That throw does not move the clock.

`composeObserver` and `labObserver` run only if assigned (`display.mjs` 1341, 1361). The constructor leaves them unset. Stock `install_observers` (`menu.mjs` 1140–1168 and the draw log below it) pushes events and draw records. It does not call `advance`, `elapse_until`, or `run_to_frame`. `HLE.stubObserver` starts null (`hle.mjs` 81).

## What `lab_time()` can be when `frame` returns

`frame` returns the pixel triple. The harness reads `lab_time()` after `frame` returns (`brief.md` §0).

| Step | Possible advancement | Maximum on a successful return | Mathematical unboundedness |
|---|---|---|---|
| `next_boundary` read | no | 0 | no |
| `run_to_event` alone | up to its limit | `<= limit` | no |
| `elapse_until` as a whole | yes, past `target` | unknown | unproved |
| `camapp.tick` on these sessions | yes, if a guest call hits an armed sleep or a primary vsync wait | unknown | unproved |
| TAKE, shoe, lens `run`, MDET, subject, E143 `output_device`, audio replacement | no on this session and call graph | 0 | no |
| `audio_hw.drain`, `check_sends`, `check_xcpu`, `a15_apply`, compose doorbell | no | 0 | no |
| `scene_frame` and the image re-read, no live view | no | 0 | no |

No aggregate `f(next_boundary(), lab_time(), vsc.channel(...))` is derived. The quantities that are finite — register `d0`, `LINE_MASK`, one `line_ns`, each `_loop1` limit, `idle_again_limit`, `deliver`'s bound of 8 — do not compose into that `f` while `deliver` re-entry has no stated depth and the guest's use of the armed hooks is unread. The same facts do not prove a successful return can be arbitrarily late. Conclusion of this chain: **(c)**.
