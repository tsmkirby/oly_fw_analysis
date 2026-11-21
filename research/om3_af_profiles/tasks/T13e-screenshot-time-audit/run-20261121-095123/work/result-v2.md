# T13e result (v2)

Correction after Sol's review `audit/previous-review.md` (ACCEPT-WITH-CORRECTIONS). `work/result.md` and `work/out/time-chain.md` are unchanged. Brief §0 overrides the template's evidence tags: claims below are `STATIC`, `INFERRED`, or `PRIOR`.

1. **Task identifier and brief version used:** T13e-screenshot-time-audit, brief version 2026-11-21, including §4 (correction round). Section 0 overrides everything else in the brief.

2. **Research baseline used:** Read `TASK.md`, `brief.md`, `templates/result.md`, `audit/previous-review.md`, both Sol reviews named in the brief (`ref/tasks/T13d-display-proof/run-20261121-085859-review/review.md`, `run-20261121-090751-review/review.md`), `ref/tasks/T13d-display-proof/decision-run1.md`, `ref/tasks/T13c-display-sample-audit/decision.md`, T13c call-chains v2, and the T13c final review. Re-read the v1 chain against the source Sol named, and read the omitted branches in `take.mjs`, `lens.mjs`, `shoe.mjs`, `mdet.mjs`, `subject.mjs`, `media.mjs`, `intc.mjs`, and the pump and tick bodies in `camapp.mjs`. No container, main, or resource-0106 image was opened. No OM-Emu, Node, Ghidra, or Java process was started. The sessions this correction is about are the E147 harness display sessions: menu screens, no live view started by the harness (brief §4). `MODEL === 'E147'` selects `MODELS.E147` (`model.mjs` 10–19, `models.mjs` 579–701), board family E143, VSC kind 1 (`board.mjs` 43–49).

3. **Work performed:** Read Sol's review and corrected v1 in place as a new version: conclusion and per-step maxima, the omitted tick/pump/TAKE/MDET/subject paths, shoe and lens call sites, and the IRQ, alias, and sleep-hook qualifications. Hashed the cited files with `python -I` (SHA-256, no bytecode). No OM-Emu, Node, Ghidra, or Java command.

4. **Files examined:** The OM-Emu sources listed in `work/evidence-manifest.json` (`sources`), the T13d reviews, T13d `decision-run1.md`, the T13c decision and final review, T13c `call-chains-v2.md`, and `audit/previous-review.md`. No disassembly addresses were decoded. The cited addresses are the ones already written in those sources (`CALLER`, the VSC doorbell `0x89810000`, VSC debug `0x89800000`).

5. **Files created:** `work/result-v2.md`, `work/out/time-chain-v2.md`. `work/evidence-manifest.json` was updated with the new sources and the new output hashes. v1 files were not edited.

6. **Findings:**

   1. `STATIC` — One `run_to_event(limit)` leaves `lab_time() <= limit`. `Clock.advance(limit, true)` (`timer.mjs` 14–30) stops at the earliest source event at or before `limit`, or at `limit` if no event is due that early. A `fire` handler does not call `advance`.
   2. `STATIC` — `elapse_until`'s idle callback stops the wait when the pre-`runToEvent` read is already `>= target`, and it keeps a greater time (`kernel.mjs` 345–352). That read is not the time at which `elapse_until` returns to `idle_slice`. The callback signals the semaphore; `twai_sem` is one `hle.call` that returns only at the SVC's done pc (`kernel.mjs` 128–130, 359–363, `hle.mjs` 245–249). Hooks on that epilogue still run inside the same `_loop1`.
   3. `STATIC` — A boundary sets `INTST1` bit 0 (`vsc.mjs` 240). The channel IRQ line is driven only when `(INTST1 & INTEN1 & irq_mask) !== 0` (`vsc.mjs` 199–205). Kind 1 `irq_mask` is `0x103` (`board.mjs` 49). `Intc.recompute` publishes `LEVEL_MASK` from lines whose level word matches (`intc.mjs` 83–89, 110–121). `_idle` takes a presented interrupt, and only then, before `on_idle` (`kernel.mjs` 265–277). `INTEN1` and the level word are firmware state this reading does not show.
   4. `STATIC` — The `OlyEvWt` router treats `VSYNC_FLAG_IDS` and `VSYNC_ALIAS_IDS` alike (`menu.mjs` 312, 330). `display._wait` calls `run_to_frame` only for a primary id whose host flag is clear after `deliver` (`display.mjs` 605–613). An alias falls through to `Kernel._wait`, which throws while the flag is clear (`rtos.mjs` 84–85). E147's alias list is empty (`display.mjs` 73; `vsync_alias_flags` is E144's, `models.mjs` 726). One primary jump sets the clock to `nextBoundary` at the call (`vsc.mjs` 488–492), not clipped to the elapse target. Kind 1 `curLen` is masked to `0x7FFF` (`vsc.mjs` 32, 245).
   5. `STATIC` — `settling` makes `lab_task_call()` false and does not make `in_display_run()` false (`menu.mjs` 304, 310, 383, `kernel.mjs` 355). The sleep stand-in runs only when at least one predicate is true. The host `frame('boundary')` call is outside `step` and `task_message`, which are what raise `display_runs` and `depth` (`menu.mjs` 425–427, `display.mjs` 723). When the stand-in does run, `d0` is a `Uint32Array` register (`sim.mjs` 28–30, 225–228) and the request is `d0 * 1_000_000` ns (`display.mjs` 619–623), at most `(2^32 - 1) * 1_000_000` ns.
   6. `STATIC` — Each `_loop1` throws once its own `used` reaches its own `limit` (`hle.mjs` 229–275). Nested `hle.call` / `hle.calls` start another counter. `Kernel._deliver` runs at most 8 handler waves and then throws (`rtos.mjs` 50–62); each handler is `hle.calls` with default limit 5000 (`hle.mjs` 218). That bound does not cap re-entry through a handler that waits again. `idle_again_limit` 1000 throws on the next `'again'` (`kernel.mjs` 175, 293–297). A throw is not a successful `frame` return.
   7. `STATIC` — On `MODEL === 'E147'`, `TakeProbe`, `HotShoe.run`, `NativeLens.run` from `frame`, `MdetDl`, `SubjectFrames`, `AudioHw`, and `output_device`'s array are not on `frame('boundary')`. Probe and CPU 2 native throw (`play.mjs` 1053, 1059). `take` is constructed only for the probe (`camapp.mjs` 1433). `shoe.run`'s only caller is `TakeProbe.stb_wait` (`take.mjs` 522–526), reached from `deliver` inside `pump` (`camapp.mjs` 1439–1442, `take.mjs` 326–330). `NativeLens.run`'s only caller is `bring_up` (`lens.mjs` 107–117). `subject` and `mdet` are absent from `MODELS.E147`, so both pointers are null (`camapp.mjs` 876–879, 2011–2012). `outdev` is an array only for E143 with HDMI (`camapp.mjs` 855). `audio` is an E143 field (`models.mjs` 173).
   8. `STATIC` — `camapp.tick` still runs after a started bring-up (`play.mjs` 1731, `camapp.mjs` 949, 1990–2012). `pump` can `lab.call` for display replies, dispsync, acks, and play notifies, with the limits written at `camapp.mjs` 1450, 1461–1466, 1476, 1622. `media.tick` can `lab.call` with limit 50000000 when `busy()` (`media.mjs` 66, 124, 318–328). `dispframe_turn` and `post_all` can `lab.call` (`camapp.mjs` 1078–1082, 1900). After `elapse_until` clears `settling`, those calls arm `OlyTaSS` via `lab_task_call()` (`hle.mjs` 225–227, `menu.mjs` 310, 383). `settle` turns that predicate off again and leaves the primary vsync stub on.
   9. `INFERRED` — Where this reading saw only that a wrapper would select `_sleep` or `run_to_frame`, it did not see the callee execute either hook. The timing consequence of `camapp.tick`, of `scene_frame`'s load, and of `check_img_unchanged` when `img.bus` is set is a possible advance whose successful-return maximum is unknown. Mathematical unboundedness is unproved: finite registers and per-call budgets do not exhibit a successful return past every finite candidate, and they do not add up to an `f` of the pre-shot channel snapshot while `deliver` re-entry is uncapped.
   10. `STATIC` — The harness read of `next_boundary()` and `to_boundary`'s read have no guest execution between them (`play.mjs` 1752–1753). Both are debugger reads (`play.mjs` 1738–1742, `display.mjs` 352–356, `mem.mjs` 325–333). On kind 1 the number matches `Vsc.nextBoundary` at that instant (`vsc.mjs` 184, 222). When `nb` is null or `nb <= lab_time()`, `idle_slice` is not called (`play.mjs` 1745). Channel writes during the later slice are outside that pair of reads.
   11. `STATIC` — With no live view, `scene_frame` returns before a load (`play.mjs` 2492). `scene` starts null (`play.mjs` 1137) and `liveview` is set by `scene()` (`play.mjs` 2426–2436). `img` starts null (`display.mjs` 505). The compose doorbell does not move the clock (`display.mjs` 1344–1354, `vsc.mjs` 494–499, `machine.mjs` 359–376). `audio_hw.drain` when present does not either (`audiohw.mjs` 170–193); on the E147 default it is absent. `check_sends` and `check_xcpu` do not (`play.mjs` 1228–1239). `a15_apply` does not (`play.mjs` 1771–1777).
   12. `PRIOR` — T13c decision accepted finding 4: `frame('boundary')`, `idle_slice` (including `camapp.tick`), and `DisplayLab.compose` through the CPU doorbell are paths that execute guest or device code. T13d `decision-run1.md`: the post-idle `next_boundary()` prediction was not accepted as an upper bound, and the 22 settle samples on the frame grid are not an invariant. This correction agrees, and it does not close T13d required correction 1. The compose doorbell itself does not advance lab time (finding 11). Confirms T13d review `run-20261121-090751` §4 and §5.

7. **Evidence for each claim:** `work/out/time-chain-v2.md` is the per-step chain. Claim 1: `timer.mjs` 14–30, `vsc.mjs` 502–509. Claim 2: `kernel.mjs` 128–130, 345–363, `hle.mjs` 245–249. Claim 3: `vsc.mjs` 199–205, 232–247, `board.mjs` 49, `intc.mjs` 83–89 and 110–132, `kernel.mjs` 265–277, `irq.mjs` 66. Claim 4: `menu.mjs` 312 and 329–330, `display.mjs` 73 and 597–617, `rtos.mjs` 79–88, `vsc.mjs` 32 and 243–246 and 488–492, `models.mjs` 726. Claim 5: `menu.mjs` 304, 310, 383, 410–414, 425–427, `kernel.mjs` 355, `display.mjs` 619–623 and 723, `sim.mjs` 28–30 and 225–228. Claim 6: `hle.mjs` 218–275, `rtos.mjs` 50–62, `kernel.mjs` 175 and 293–297 and 315–336. Claim 7: `model.mjs` 16–19, `models.mjs` 173, 330–338, 442–449, 579–701, `play.mjs` 1040–1059 and 1153–1159, `camapp.mjs` 855 and 876–879 and 1433 and 1439–1442 and 2011–2012, `take.mjs` 326–330 and 519–526, `shoe.mjs` 144–147, `lens.mjs` 48 and 107–117. Claim 8: `play.mjs` 1307–1308 and 1731, `camapp.mjs` 949, 1067–1083, 1450–1483, 1622, 1805–1840, 1895–1912, 1990–2012, `media.mjs` 66, 124, 318–328, `hle.mjs` 225–227, `menu.mjs` 310 and 383, `kernel.mjs` 332 and 360. Claim 9: claims 5, 6, and 8; `time-chain-v2.md` §§2f, 3, 7, 9. Claim 10: `play.mjs` 1738–1746 and 1752–1753, `display.mjs` 352–356, `vsc.mjs` 184 and 222, `mem.mjs` 325–333. Claim 11: `play.mjs` 1137, 1228–1239, 1754–1756, 1771–1777, 2426–2436, 2490–2504, `display.mjs` 505, 1338–1367, `vsc.mjs` 485–509, `machine.mjs` 1–3 and 359–376, `audiohw.mjs` 170–193. Claim 12: T13c `decision.md` accepted finding 4; T13d `decision-run1.md`; T13d review `run-20261121-090751-review/review.md` §4 and §5; `audit/previous-review.md` item 8.

8. **Tests and outcomes:** No test ran. Section 0 forbids OM-Emu, Node, Ghidra, and Java. Outcome of the static questions: **BOUNDARY**. `run_to_event` is bounded by its limit (claim 1). Whether `frame('boundary')` has an aggregate upper bound in pre-shot readable quantities is unresolved (claim 9). A boundary here is the open timing gap, not a pass and not a failed execution.

9. **New versus previously established:** Claims 1, 2, 4, 10, and 11 confirm the matching v1 lines and narrow them where Sol marked them overstated (review items 6.1, 6.2, 6.4, 6.7, 6.9). Claims 3 and 5 replace v1's unconditional IRQ and sleep claims (review items 6.3, 6.5). Claims 6, 7, 8, and 9 replace v1 finding 8 and conclusion (b) (review items 6.6, 6.8, 11). They confirm T13c decision finding 4 as a classification of executing paths, and they leave T13d required correction 1 open, as Sol's item 8 requires. Nothing here contradicts the accepted passive-sample or getter-separation findings.

10. **Remaining uncertainties:** Guest control flow inside the armed calls: how many primary vsync waits and `OlyTaSS` calls complete on a path that returns. `INTEN1` and the VSC IRQ level at shot time. Whether `in_display_run()` becomes true during the slice through a handler this reading did not open. Queue, timer, CPU 3 ring, and `media.busy()` contents on a menu shot. The harness itself, so the brief's "menu, no live view" condition is applied as given and is not re-checked against harness source. Nesting depth of `deliver` → handler → wait → `deliver` on a path that still returns. Stock observers are assumed not to move the clock (see Assumptions). `research_cpu3_handlers` is assumed unset.

11. **Recommended next actions:** Leave T13d required correction 1 open. This static reading supplies neither a return-time `f` the strict deadline can use nor a proof that a successful return can be arbitrarily late. Deciding between those needs a guest-level account of which armed waits actually return, and a bound on `deliver` re-entry, neither of which is in the JavaScript alone. The 22 frame-grid samples remain an observation.

12. **Deviations from the brief:** Evidence tags follow section 0 (`STATIC`, `INFERRED`, `PRIOR`) rather than the template's `OBSERVED-EMU` / `DATA` / `HYPOTHESIS`. New files are the versioned pair §4 names. No other deviation.

## Assumptions about observers and research callbacks

- `MenuLab.install_observers` (`menu.mjs` 1140 onward) records RPC markers, set/take/state events, and draw-log entries. The time movers in that file are `S-FRAMEWAIT` and `MenuLab.elapse`, which are not those observers. `S-FRAMEWAIT` is inactive on this board because `display_wait_stand_ins` is false (`menu.mjs` 320–321, `board.mjs` 180).
- `HLE.stubObserver`, `composeObserver`, and `labObserver` start unset (`hle.mjs` 81, `display.mjs` 1341, 1361). Nothing in `PlaySession`'s constructor assigns them.
- `research_cpu3_handlers` is unset unless some caller assigns it (`camapp.mjs` 1831–1835). An unknown CPU 3 ring function then throws. This reading assumes the map stays unset. A callback installed there would be a further guest entry of the same unknown-maximum class.

## Questions

### 1. Where time advances in `frame('boundary')`

Full chain: `work/out/time-chain-v2.md`.

| Step | Possible advancement | Maximum | Unboundedness |
|---|---|---|---|
| `next_boundary` read inside `to_boundary` | no | 0 | no |
| `idle_slice` → `elapse_until` → one `run_to_event` | up to the limit | `<= limit` | no |
| `elapse_until` through the next quiet idle and the SVC epilogue | yes, past `nb` | unknown | unproved |
| `camapp.tick` (pump, timers, CPU 3, release posts, media) | yes, if an armed callee waits | unknown | unproved |
| TAKE / shoe nest, lens `run`, MDET, subject, E143 output device | no on E147 `frame('boundary')` | 0 | no |
| `audio_hw.drain` | no | 0 | no |
| `check_sends`, `check_xcpu` | no | 0 | no |
| `scene_frame` with no live view | no | 0 | no |
| `a15_apply` | no | 0 | no |
| compose image re-read, no live-view load | no | 0 | no |
| compose doorbell, one `cpu_store` of `CMD_COMPOSE` | no | 0 | no |

### 2. Does `elapse_until` stop at or past its target?

`run_to_event` stops at or before its limit (claim 1). It is the earliest event at or before the limit, or the limit itself. An event strictly after the limit stays pending. There is no instruction granularity and no cross-CPU time step inside the command.

`elapse_until` can return past the target (claim 2). The overshoot is guest and hook code between idle observations, and any such code between the stopping idle and the `hle.call` return. The source records a past amount and does not shrink it. `idle_again_limit` (1000) caps successful `'again'` returns of one `_idle` invocation, then throws. Each `_loop1` caps its own stubs, then throws. Nested calls have separate budgets (claim 6). The successful-return overshoot therefore has no derived maximum, and it is not shown to be mathematically unbounded.

### 3. Is `next_boundary()` stable across the shot?

Stable across the two reads the question names (claim 10). A channel restart, a `line_ns` write, a length change, `running` clearing, or a field toggle cannot land between the harness read and `to_boundary`'s read.

They can land after the second read, during `idle_slice`. `boundary()` reloads `curLen` from the written vertical total and, on kind 1, toggles field when `SYNC4` is nonzero (`vsc.mjs` 244–246). `chanSync` can start or stop a channel (`vsc.mjs` 215–220). `set_line_ns` is not on the E147 `frame('boundary')` path; it runs from display `start`, kind-3 `open`, and `hdmi_line` (`display.mjs` 941–975). The elapse target stays the captured number. What a later `run_to_frame` jumps to is the boundary current at that call.

When `nb <= lab_time()` at the `to_boundary` read, `idle_slice` is skipped. Sections 7–9 still run. Under the no-live-view condition, `scene_frame` returns before a load and the image check does not call the bus window, so lab time at return equals lab time at entry unless `camapp.tick` advanced it. `tick` still runs.

On kind 1, including E147, `next_boundary()` matches the model's formula at the moment of the read. On kind 2 bank 1 it reads `CH.LINE_NS` while the model uses `CH.LINE_NS_EVF` (`time-chain-v2.md` §1).

### 4. Upper bound

No `f` was derived. In particular this reading does not establish

`actual_return <= f(next_boundary(), lab_time(), vsc.channel(...))`

for the shot the harness takes when `nb > lab_time()`.

`nb` alone is not shown to be a bound, because a primary `run_to_frame` can land on the following boundary (claim 4) and post-slice calls can move the clock again (claim 8). `nb` plus one pre-shot frame, one line, or one CPU step is not shown either: the clock command does not step by a line or a CPU instruction (claim 1), and the number of later boundaries is unread. A universal ε on `nb` is not available from these lines.

The finite pieces that are visible — `(2^32-1)` milliseconds for one armed sleep, `0x7FFF * line_ns` for one kind-1 frame, the idle-slice stub limit `400000 + 9 * ceil((nb - now) / 1e6)`, `idle_again_limit` 1000, `deliver`'s 8, and each nested call's own limit — were accounted for in `time-chain-v2.md` §2f. They do not compose into an `f` of pre-shot readable state, because nested `deliver` budgets are separate and the depth is not given. They also do not prove that every larger candidate is exceeded by some successful return.

Checks the harness can read before the shot, and what each decides:

- `ctx.s.next_boundary()` and `ctx.l.lab_time()` (`play.mjs` 1738–1742, `display.mjs` 836): the elapse target and whether `idle_slice` runs (`play.mjs` 1745). They do not cap the return.
- `ctx.l.vsc.channel(c)` (`display.mjs` 352–356): `running`, `line_ns`, `length`, `frame_start`. Kind 1 `length` at a later boundary is still masked to `0x7FFF` (`vsc.mjs` 245), so one jump is at most `0x7FFF * line_ns` only while `line_ns` stays the published word. The count of jumps is not in the channel record.
- `ctx.l.img` (`display.mjs` 505, 1045): null or `bus` false means the compose re-read does not enter `bus_map`. It does not bound `tick` or the slice.
- `ctx.s.camapp` being non-null and `started` (`camapp.mjs` 949): `tick` runs. The queue lengths that decide which `lab.call`s run are fields of `camapp`, not of `vsc.channel`.

No combination of those reads was shown to imply a return-time ceiling.

### 5. Conclusion

**(c) Undecidable from this static reading.**

An aggregate bound of the form in question 4 was not proved. An arbitrarily late successful return was not proved. What a late successful return would depend on, if the guest takes the armed hooks, is:

- How many primary vsync `OlyEvWt` calls return after lab time has reached the captured `nb` and before `elapse_until`'s `hle.call` returns. Each clear-flag call can `run_to_frame` to the boundary current then (`display.mjs` 605–613, `vsc.mjs` 488–492). The call is not gated on `in_display_run`. Whether the channel IRQ is presented at `nb` depends on `INTEN1`, `irq_mask`, and a matching IRQ level (claim 3).
- The length at each of those calls. `boundary()` has replaced `curLen` from the written bank, masked to `0x7FFF` (`vsc.mjs` 243–246). Kind 1 alternates length when `SYNC4` is nonzero.
- After the slice: any armed `OlyTaSS` or primary vsync wait reached from `camapp.tick`'s `lab.call`s (claim 8). One sleep requests at most `(2^32 - 1) * 1_000_000` ns (claim 5). The callee's reaching the hook is `INFERRED`.
- The separate stub budgets of those calls and of every nested `deliver` (claim 6). A budget that throws removes that path from the set of successful returns. It does not, without a depth bound, yield `f`.

On these E147 sessions the following do not add a further term: TAKE's shoe nest, `NativeLens.run`, MDET's `engine_wait`, subject aspect/transform/post, the E143 output-device calls, and the audio-port walk of the clock (claim 7). Live-view `scene_frame` loads do not run under the brief's session condition (claim 11).

T13d required correction 1 stays open. The strict deadline is not discharged by the pre-shot `next_boundary()` read, and this audit does not replace that read with another `f`.
