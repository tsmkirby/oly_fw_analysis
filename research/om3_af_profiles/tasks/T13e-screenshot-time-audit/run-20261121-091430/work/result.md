# T13e result

1. **Task identifier and brief version used:** T13e-screenshot-time-audit, brief version 2026-11-21 (section 0 overrides the template's evidence tags: claims below are `STATIC`, `INFERRED`, or `PRIOR`).

2. **Research baseline used:** Read `TASK.md`, `brief.md`, `templates\result.md`, both Sol reviews named in the brief (`ref\tasks\T13d-display-proof\run-20261121-085859-review\review.md`, `run-20261121-090751-review\review.md`), `ref\tasks\T13d-display-proof\decision-run1.md`, `ref\tasks\T13c-display-sample-audit\decision.md`, T13c call-chains v2 (`ref\tasks\T13c-display-sample-audit\run-20261121-074148\work\out\call-chains-v2.md`), and the T13c final review's findings 6.2 and 6.11 (`ref\tasks\T13c-display-sample-audit\run-20261121-080622-review\review.md`). No container, main, or resource-0106 image was opened. OM-Emu was read only, under `om-emu\emu`. No OM-Emu, Node, Ghidra, or Java process was started. The default lab model is E143 (`model.mjs` 16–17). E147, the OM-3 body, uses the E143 board family (`models.mjs` 695–700), VSC kind 1 (`board.mjs` 43–49).

3. **Work performed:** Read the reviews and the decision, then the `frame('boundary')` path from `PlaySession.frame` through `elapse_until`, `Clock.advance`, the vsync and sleep stand-ins, `camapp.tick`, `scene_frame`, `a15_apply`, and `compose(false)`. Hashed the files cited with `python -I work\scripts\hash-sources.py` (SHA-256, no bytecode). No OM-Emu, Node, Ghidra, or Java command.

4. **Files examined:** The OM-Emu sources listed in `work\evidence-manifest.json` (`sources`), plus the T13d reviews, T13d `decision-run1.md`, the T13c decision, the T13c final review, and T13c `call-chains-v2.md`. No disassembly addresses were decoded for this audit; the cited addresses are the ones already written in those sources (`CALLER`, the VSC doorbell `0x89810000`, VSC debug `0x89800000`).

5. **Files created:** `work\result.md`, `work\out\time-chain.md`, `work\scripts\hash-sources.py`, `work\evidence-manifest.json`.

6. **Findings:**

   1. `STATIC` — One `run_to_event(limit)` never leaves lab time above `limit`. `Clock.advance(limit, true)` (`timer.mjs` 14–30) stops at the earliest source event at or before `limit`, or at `limit` if no event is due that early, and a `fire` handler does not call `advance`.
   2. `STATIC` — `elapse_until` does not stop inside that command. It stops at the next quiet idle where time is already `>= target`, and a greater time is kept and only logged (`kernel.mjs` 345–352). The time check happens before `runToEvent`, and the callback returns `'again'` without reading the clock again.
   3. `STATIC` — Reaching the captured boundary presents the channel IRQ before that quiet idle. `run_to_event` fires `boundary` (`vsc.mjs` 232–247, 290–296), the idle callback has already returned `'again'`, and `_idle` accepts a presented interrupt before `on_idle` (`kernel.mjs` 266–277).
   4. `STATIC` — A vsync `OlyEvWt` calls `run_to_frame` even when this wait is not a display run. The route wrapper calls the stub for those flags (`menu.mjs` 329–330), the stub calls `display._wait` (`display.mjs` 501–503, `rtos.mjs` 70–72), and `_wait` calls `run_to_frame` when the lab flag is clear (`display.mjs` 605–613). `run_to_frame` sets the clock to that channel's then-current next boundary (`display.mjs` 597–602, `vsc.mjs` 488–492), which is not clipped to the `elapse_until` target. After `boundary()` has consumed `nb`, that next boundary is the following frame (`vsc.mjs` 243–246).
   5. `STATIC` — `OlyTaSS` does not jump the clock during `elapse_until`. The stand-in is armed only for `in_display_run()` or `lab_task_call()` (`menu.mjs` 383, 304, 310). `settling` is true for the wait (`kernel.mjs` 355), so the call is native passthrough. The stand-in itself, when armed, adds `d0 * 1_000_000` ns with `d0` unmasked (`display.mjs` 619–623).
   6. `STATIC` — After `elapse_until` clears `settling`, `camapp.tick`, a scene reload, and `check_img_unchanged` when `img.bus` is set enter the guest (`play.mjs` 1731, `camapp.mjs` 1990–2012, `play.mjs` 2490–2503, `display.mjs` 1125–1127, 1353, 1065–1071). `step` increments `display_runs`, so `in_display_run()` arms `OlyTaSS` for `bus_address` (`menu.mjs` 425–427, 304, 383). A bare `lab.call` arms it when `call_depth > 0`, `settling` is false, and the current task is the lab task (`hle.mjs` 225–227, `menu.mjs` 310). The vsync `run_to_frame` hook does not depend on those conditions. `audio_hw.drain`, `check_sends`, `check_xcpu`, `a15_apply`, and the `CMD_COMPOSE` doorbell do not move the clock (`time-chain.md` §§4–6, 8, 9).
   7. `STATIC` — The two `next_boundary()` reads, the harness read and `to_boundary`'s read, cannot diverge. `frame` calls `to_boundary` before any guest execution (`play.mjs` 1752–1753), and `next_boundary` is a debugger read with no side effects (`play.mjs` 1738–1742, `display.mjs` 352–356, `mem.mjs` 325–333). On kind 1 the number matches `Vsc.nextBoundary` at that instant (`vsc.mjs` 184, 222). When `nb` is null or `nb <= lab_time()`, `idle_slice` is not called (`play.mjs` 1745).
   8. `INFERRED` — No function of the pre-shot `next_boundary()`, `lab_time()`, and `vsc.channel(...)` values is an upper bound on `lab_time()` after a successful `frame('boundary')` in the case the harness is trying to schedule, `nb > lab_time()`. The successful return sits at whatever time the guest has reached by the next quiet idle, plus whatever sections 3 and 7 and the bus-window re-read add afterwards. The hook budget (`play.mjs` 1071, `nav.mjs` 22–23) aborts the call; it does not pull a successful return back to `nb`.
   9. `PRIOR` — T13c decision accepted finding 4: `frame('boundary')`, `idle_slice` (including `camapp.tick`), and `DisplayLab.compose` through the CPU doorbell are advancing paths. T13d `decision-run1.md`: the post-idle `next_boundary()` prediction was not accepted as an upper bound, and the 22 settle samples on the frame grid are not an invariant. This audit agrees. Whole-frame `run_to_frame` jumps stay on that grid, so grid alignment does not show the return equals the predicted `nb`. Confirms T13d review `run-20261121-090751` §4 (invariant evidence) and §5.

7. **Evidence for each claim:** `work\out\time-chain.md` has the per-step chain. Claim 1: `timer.mjs` 10–30, `vsc.mjs` 502–509. Claim 2: `kernel.mjs` 342–364. Claim 3: `vsc.mjs` 232–247 and 290–296, `kernel.mjs` 266–277 and 345–347. Claim 4: `menu.mjs` 323–330, `hle.mjs` 110–114, `rtos.mjs` 70–72, `display.mjs` 501–503 and 597–617, `vsc.mjs` 243–246 and 488–492. Claim 5: `menu.mjs` 304, 310, 383, `kernel.mjs` 355, `display.mjs` 619–625. Claim 6: `play.mjs` 1713–1769 and 2490–2504, `camapp.mjs` 1990–2012, `hle.mjs` 225–227, `display.mjs` 1045–1053, 1338–1367, `audiohw.mjs` 170–193, `audio.mjs` 227. Claim 7: `play.mjs` 1738–1746 and 1752–1753, `display.mjs` 352–356, `vsc.mjs` 184 and 222, `mem.mjs` 325–333. Claim 8: claims 1–7; `nav.mjs` 22–23; `play.mjs` 1071; `mdet.mjs` 365 and `dml.mjs` 41 for the concrete 10 ms jump that is also not clipped to `nb`. Claim 9: T13c `decision.md` accepted finding 4; T13d `decision-run1.md`; T13d review `run-20261121-090751-review\review.md` §4 and §5.

8. **Tests and outcomes:** No test ran. Section 0 forbids OM-Emu, Node, Ghidra, and Java. Outcome of the static questions: **BOUNDARY**. `run_to_event` is bounded by its limit (claim 1). The return of `frame('boundary')` is not bounded by the pre-shot boundary (claim 8). A boundary here is the open timing gap, not a pass and not a failed execution.

9. **New versus previously established:** Claims 1–7 are new as a timed reading of the path T13c already classified as executing. They confirm T13c decision finding 4 and T13c call-chains v2 §§1, 4, 7, and 8 at the lines re-checked. Claim 8 is the T13e conclusion the T13d reviews left open (`run-20261121-085859` required correction 1; `run-20261121-090751` required correction 1). Claim 9 confirms those reviews: frame-grid samples are not an upper bound. Nothing here contradicts the accepted passive-sample or getter-separation findings.

10. **Remaining uncertainties:** Whether the live-view task on E147 actually executes a second vsync `OlyEvWt` before the next quiet idle is guest control flow; this audit did not disassemble that loop. The source will perform the extra `run_to_frame` if the call happens, and it will throw from `Kernel._wait` if the lab flag is still clear after `deliver` (`rtos.mjs` 84–85). Which of those two the firmware hits was not decided from the JavaScript. Neither result is "returned lab time `<= nb`". Whether `bus_address` and the property reader execute `OlyTaSS` is the same kind of gap; the stand-in is armed for those calls regardless.

11. **Recommended next actions:** Take conclusion (b) to the owner of the strict deadline. The quantity to replace is not a larger ε on `next_boundary()`. A successful `frame('boundary')` can return late by further frame boundaries and, after the slice, by an unmasked `OlyTaSS` millisecond count. Closing that inside the harness means changing what the shot calls, or teaching `elapse_until` to refuse a clock that has passed the target, which is an OM-Emu change and is outside this brief. Do not treat the retained 22-sample grid as the missing invariant.

12. **Deviations from the brief:** Evidence tags follow section 0 (`STATIC`, `INFERRED`, `PRIOR`) rather than the template's `OBSERVED-EMU` / `DATA` / `HYPOTHESIS`. No other deviation.

## Questions

### 1. Where time advances in `frame('boundary')`

Full chain: `work\out\time-chain.md`.

| Step | Maximum advance |
|---|---|
| `next_boundary` read inside `to_boundary` | 0 |
| `idle_slice` → `elapse_until` → `run_to_event` | Not bounded by the captured `nb`. One `run_to_event` stays `<= nb`. The wait returns at the next quiet idle, which can be later. |
| `camapp.tick` | 0 if the camera application is absent or not started. Otherwise unbounded: `OlyTaSS` of `d0` ms and vsync `run_to_frame`, plus a DML jump of up to 10 ms from the run's start if `engine_wait` runs. |
| `audio_hw.drain` | 0 |
| `check_sends`, `check_xcpu` | 0 |
| `scene_frame` | 0 on the early returns (no live scene, hold, unchanged key). Unbounded when a new frame is loaded, because that load is a `lab.call` with the sleep stand-in armed. |
| `a15_apply` | 0 |
| `compose(dev, false)` image re-read | 0 when `img` is null or `img.bus` is false. Unbounded when `img.bus` is true (`bus_map` / `bus_unmap` are `lab.call`s). |
| `compose` doorbell, one `cpu_store` of `CMD_COMPOSE` | 0. `next_frame` is false, so there is no `run_to_frame`. The single step does not move the lab clock. |

### 2. Does `elapse_until` stop at or past its target?

`run_to_event` stops at or before its limit, never past it (claim 1). It is not "the first event at or after the limit". An event strictly after the limit is left pending and the clock sits on the limit. There is no instruction granularity and no cross-CPU time step inside the command. One timestamp can fire several sources; that is one time, not a run of later times.

`elapse_until` can stop past the target (claim 2). The overshoot is guest and hook code between idle observations, not the clock command rounding up. The past amount is `lab_time() - target` at the stopping idle. The source records it and does not shrink it. There is no static maximum in pre-shot units. `idle_again_limit` (1000) counts `'again'` returns, not nanoseconds added inside one guest burst.

### 3. Is `next_boundary()` stable across the shot?

Stable across the gap the question names. The harness read and `to_boundary`'s read are the same pure debug-window read with no guest execution between them (claim 7). A channel restart, a `line_ns` write, a length change, `running` clearing, or a field toggle cannot land between those two reads.

They can land after the second read, during `idle_slice`. `boundary()` reloads `curLen` from the written vertical total and, on kind 1, toggles field when `SYNC4` is nonzero (`vsc.mjs` 244–246). `chanSync` can start or stop a channel (`vsc.mjs` 215–220). `set_line_ns` is not on the `frame('boundary')` path; it runs from display `start`, kind-3 `open`, and `hdmi_line` (`display.mjs` 941–957, 974–975, 964–971). The elapse target stays the captured number either way. What moves is the boundary a later `run_to_frame` jumps to.

When `nb <= lab_time()` at the `to_boundary` read, `idle_slice` is skipped. Sections 7–9 still run. If `scene_frame` returns before a load and the image check does not call the bus window, lab time at return equals lab time at entry.

On kind 1, including E147, `next_boundary()` matches the model's formula at the moment of the read. On kind 2 bank 1 it reads `CH.LINE_NS` while the model uses `CH.LINE_NS_EVF` (`time-chain.md` §1).

### 4. Upper bound

No. There is no `f` such that a successful `frame('boundary')` satisfies

`actual_return <= f(next_boundary(), lab_time(), vsc.channel(...))`

whenever the harness's own test `nb > lab_time()` is the reason it takes the shot.

`f = nb` fails because claim 4's `run_to_frame` lands on the following boundary, and because claim 6 can add more after the slice. `f = nb + one frame` of the pre-shot `length * line_ns` fails because a second successful vsync wait adds another frame, `boundary()` may have loaded a different `curLen`, and an armed `OlyTaSS` adds `d0` milliseconds rather than one frame. `f = nb + one line` and `f = nb + one CPU step` fail because the clock does not move by those quanta at all (claim 1); the real steps are whole boundaries and whole sleeps.

The harness cannot pre-check the missing facts from `ctx.s`, `ctx.l`, and `ctx.l.vsc.channel(...)`. Those objects can show the current boundary, the current line time, and the current length. They cannot show how many vsync waits the guest will complete after that boundary is consumed, or what `d0` a later `OlyTaSS` will hold. Freezing the channel snapshot does not freeze it: `boundary()` and guest stores to the vertical total run inside the shot.

The case `nb === null || nb <= lab_time()`, together with a `scene_frame` early return and `img` null or not `img.bus`, does return at the entry `lab_time()`. The harness already treats that case as `at = lab_time()`, not as a future boundary. It is not a bound for the shot this prediction was added to place.

### 5. Conclusion

**(b) No bound exists in this OM-Emu** of the form the harness needs.

An arbitrary late successful return depends on:

- How many vsync `OlyEvWt` calls complete after lab time has reached the captured `nb` and before `elapse_until`'s stopping idle. Each calls `run_to_frame` to the boundary current at that call (`display.mjs` 605–613, `vsc.mjs` 488–492). The call is not gated on `in_display_run`.
- The length and line time at each of those calls. `boundary()` has replaced `curLen` from the written bank (`vsc.mjs` 243–246). Kind 1 alternates length when `SYNC4` is nonzero.
- Any `lab.advance` or nested `elapse_until` whose target is not `nb`. The DML engine wait advances to `start + 10e6` ns (`mdet.mjs` 365, `dml.mjs` 41). Shoe and lens `run(ms)` nest an elapse of `ms` milliseconds (`shoe.mjs` 144–147). If the audio port is playing, those jumps are walked event-by-event and audio IRQs are delivered in between (`audiohw.mjs` 121–135), which can re-enter the same hooks.
- After the slice returns: the guest `d0` of any `OlyTaSS` reached from `camapp.tick`, from a `scene_frame` load, or from `check_img_unchanged` while `img.bus` is set. `scene_frame`'s `step` arms the stand-in through `display_runs` (`menu.mjs` 383, 425–427). A bare `lab.call` arms it when `settling` is false, `call_depth > 0`, and the current task is the lab task (`menu.mjs` 310, `hle.mjs` 225–227). `d0` is not masked (`display.mjs` 620–623).

The coordinator can take that list to the owner. The strict deadline cannot be discharged by reading `next_boundary()` before `frame('boundary')`. The clock primitive is not what breaks the prediction. The idle gap around it, and the calls after `elapse_until` returns, are.
