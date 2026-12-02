# T24 result

1. **Task identifier and brief version used:** T24, brief version 2026-12-01. Section 0 of `brief.md` governs. The owner approval cited there is `ref/tasks/OWNER-2026-12-01/decision-owner.md` item 3: E147 touch, limited to what UI ids 2017, 2031, and 2034 need.

2. **Research baseline used:**
   - `om-emu/docs/model-survey.md` findings 75, 84–89, and 114 (the brief names `om-emu/emu/docs/model-survey.md`; that path is not in the tree).
   - `om-emu/emu/src/fw/facts.mjs`: `touchI2c`, `touchOpen`, `touchOpenForm`, `touchRegList`, `touchIntWait`, `touchArgs`, `touchStart`, `touchQueue`, `touchMask`, `touchDriver`, `rulePlaces`.
   - `om-emu/emu/src/lab/touchpanel.mjs`, `display.mjs` (S-TPREG, S-TPREGLIST), `play.mjs` (`touch_on`, H-TPINIT, H-TPSTART), `playui.mjs` (the stand-in texts), `rtos.mjs` (the kernel waits), `test/test_touch.mjs`.
   - `om-emu/emu/src/fw/models.mjs` E146 and E147; `ports.mjs` `FACTS` and `PORTS` for both.
   - `om-emu/docs/om1-input-spec.md` sections 5–6, `om1-menu-spec.md` section 5 (widget rects), `emu/src/dev/vsccompose.mjs` (PLANC).
   - `ref/tasks/T16-art-cursor-editor-writes/decision.md` and `ref/tasks/T16b-cursor-widget-write-set/decision.md`.
   - Inputs: `inputs/00_0100_50000020.decoded.bin` (main, 33,554,368 bytes) and `inputs/02_0106_458c0020.decoded.bin` (resource, searched; the event map and the three bindings are in the main image). Hashes are in `work/evidence-manifest.json`. OM-Emu was not patched.

3. **Work performed:** Static only. No emulator process was started: with `touch: false` the lab does not call the init or the task, so a start of the pinned tree cannot show where they wait. Ghidra was not started. The image was decoded with `callAt` and `insnLength` from the pinned OM-Emu, the same decoders the facts use.
   - `node26 work/scripts/touch_facts.mjs` — ran the exported fact functions, dumped `FACTS.E147` and `FACTS.E146`, walked the boot, init, task, open, mask, write, and read.
   - `node26 work/scripts/touch_deep.mjs` — named the kernel calls, counted the semaphore and flag loads, found the event-map neighbourhood and the three widget descriptors.
   - `node26 work/scripts/touch_wait.mjs` — disassembled the completion wait, the init's later callees, and the report site's immediates.
   - `node26 work/scripts/touch_tail.mjs` — read static task 84 and the first calls under the init's tail.
   Each exited 0. Logs: `work/out/touch-facts.txt`, `touch-deep.txt`, `touch-wait.txt`, `touch-tail.txt`.

4. **Files examined:**
   - Main image, origin `0x50000000`, runtime base `0x60021020`. Sites walked: boot `0x50024cf2`; init `0x501f1f31`; task `0x501f2021`; open `0x501f22c8`; mask `0x501f23df`; write `0x501f3072`; read `0x501f319f`; report `0x501f323d` / `0x501f3249`; pin callback `0x501f34fd`; starter `0x501f352f`; completion wait `0x501f35fb`; init tail `0x501f36b4`, `0x501f2a65`, `0x501f3225`. Kernel: `OlySmWt` `0x5002c33e`, `OlySmSi` `0x5002c41f`, `OlyEvWt` `0x5002bdd8`, `OlyTaSt` `0x5002c546`, `iOlyEvSt` `0x5002bd77`.
   - Event map runtime `0x6150088c`, index 109. Widget descriptors runtime `0x6144147c`, `0x61440780`, `0x61444104`.
   - OM-Emu and ref sources listed in the manifest. The launcher `tools/bin/run-ghidra.cmd` was not run; it is hashed because the brief asks for it.

5. **Files created:** all under `work/`, all listed in `work/evidence-manifest.json`.
   - `work/scripts/touch_facts.mjs`, `touch_deep.mjs`, `touch_wait.mjs`, `touch_tail.mjs`
   - `work/out/touch-facts.txt`, `touch-deep.txt`, `touch-wait.txt`, `touch-tail.txt`
   - `work/out/omemu-touch.md`, `e147-touch.md`, `editor-entry.md`, `spec.md`
   - `work/result.md`, `work/evidence-manifest.json`

6. **Findings:**
   1. `STATIC` The touch gate is `touch_on = (opts.touch ?? 'gui') !== 'off' && MODEL_INFO.touch !== false && fact('touch_panel.driver')`. E147 sets `touch: false`. The shared machinery is `touchpanel.mjs` (slaves `0x70` and `0x48`), S-TPREG on the port of the write and the read, H-TPINIT (call init, then `act_tsk` of the id word), H-TPSTART (open with the HFW callback, mask `0x11f1`) when `touch_int` is null, and S-TOUCHMAP's lookup of message `0x9100`.
   2. `STATIC` E147's driver is the E143 family's, at the port's places: slave `0x70`, register 2 in `d1`, length 11 in `a1`, open `0x501f22c8` loading `[TP]open`, mask word `0x62a6789c`, task 84 at `0x501f2021`, id word `0x60042d76`. `touch_int` and `touch_regs` are null. There is no `0x48` version read. The Y-flip place `0x501e44c0` is unmapped (E146 places it at `0x501eab04`).
   3. `STATIC` The boot at `0x50024cf2` calls the init and then `OlyTaSt` of task 84. The init's body does not call `OlyTaSt`. Its first kernel wait is `OlySmWt` on the semaphore id at `0x60042f0a` (`0x501f1f68`). The task loads that same word at `0x501f21fc`. The image has no other reference to the word.
   4. `STATIC` The I2C write and read take semaphore `0x60042e68` with `OlySmWt` and then call `0x501f35fb`, which `OlyEvWt`s the flag id at `0x60043014` with mask 1. They do not call the generic IIC wait `0x5004e424`. The lab's `OlySmWt` returns 0 without waiting. The lab's `OlyEvWt` throws if the bit is unset.
   5. `STATIC` Message `0x9100` is sendEvent index 109. Indices 107 and 108 are still `0xf839` and `0xf83a`.
   6. `STATIC` Run on this image: `touchDriver` true, `touchI2c` undefined, `touchOpen` `0x501f22c8`, `touchIntWait` undefined. `touchStart`, `touchMask`, `touchArgs`, and the task's flag and queue match the bytes. No fact returns a wrong address. `touchI2c` and `touchIntWait` miss the real write/read and the real completion wait because those sites do not have the forms the functions scan.
   7. `STATIC` The three `0x8003` widgets, TFT layout (the 900-wide rect): UI 2017 at x 586, y 525, w 8, h 62; UI 2031 at x 586, y 461, w 306, h 62; UI 2034 at x 586, y 141, w 306, h 62. The descriptor names no gesture.
   8. `INFERRED` from T16/T16b plus finding 7. The screens are Pin Hole III (2017, detent 10), Vintage III (2031, detent 24), and Partial Color III (2034, detent 27) on the ART page. Those screens are reached by the dial with touch off. The cursor interaction was not reached by key, dial, or SCP. `PLANC_UNOBSERVED` (channel 2, offset `0x0624`, value `0x1100`) blocks the Partial Color Up / SCP-OK surface only. If that surface is an editor, it is 2034's. It does not block 2017 or 2031.
   9. `INFERRED` The specification in `work/out/spec.md`. The placements and the index already match. `touch_int` stays unset, so H-TPINIT stays after the display open and H-TPSTART stays. The open questions a run has to answer are whether the init returns, whether every transfer enters the hooked write or read, whether y is flipped, and whether a tap in those rects opens the editor.

7. **Evidence for each claim:**
   1. `play.mjs` line 1126; `display.mjs` lines 77–98 and 478–481; `play.mjs` lines 1250 and 1520–1560; `touchpanel.mjs` lines 1–39; `models.mjs` lines 595–596; `playui.mjs` lines 169–171.
   2. `work/out/touch-facts.txt` lines 6–47 and 662–677; `work/out/touch-deep.txt` (the `mov 0x70` sites and the string counts); report bytes at `0x501f3249`: `80 70 85 02 95 0b` then `call 0x501f319f`.
   3. `work/out/touch-facts.txt` lines 114 and 154 (boot and init); `work/out/touch-deep.txt` (the three loads of `0x60042f0a`); `work/out/touch-tail.txt` (task id 84, entry `0x501f2021`). `OlySmWt` is `rtos.mjs` line 12, and its return is lines 64–77.
   4. `work/out/touch-deep.txt` (write, read, and `0x501f35fb` call lists); `work/out/touch-wait.txt` (the wait's `movhu (0x60043014)`, `85 01`, `call OlyEvWt` at `0x501f3618`). `OlyEvWt` throw: `rtos.mjs` lines 79–86. Generic wait `0x5004e424`: `touch-facts.txt` line 17 (`1342497828`).
   5. `work/out/touch-wait.txt`: file offset `0x014df86c`, u16 at `+8*109+4` is `0x9100`, neighbours `f839`, `f83a`, `9200`.
   6. `work/out/touch-facts.txt` lines 6–9 and 10–48. Mask store: lines 344–345 (`72` then `fc 81 9c 78 a6 62`). Fact behaviour: `facts.mjs` `touchI2c` at line 1785, `touchOpen` at 1818, `touchIntWait` at 1955.
   7. `work/out/touch-deep.txt` (the three `main-runtime` rect lines). Layout: `om1-menu-spec.md` lines 114–116 and `menudata.mjs` `rects` at line 274. Panel size: `models.mjs` line 585.
   8. T16 decision lines 17–22; T16b decision lines 18–21; `vsccompose.mjs` lines 180–188.
   9. `work/out/spec.md`, from findings 1–8. S-TPREG is installed before the init call: `play.mjs` lines 1533 and 1538.

8. **Tests and outcomes:** BOUNDARY. The four static scripts exited 0 and produced the logs above. No emulator session was run, and the cursor editors were not entered. The editor gate stays where T16b left it. This task's product is the specification, not an acceptance of the touch model.

9. **New versus previously established:**
   1. Confirms `play.mjs`, `models.mjs` lines 595–596, and model-survey findings 84–89 and 114.
   2. Confirms the port and `FACTS.E147`. New: the slave, register, and length bytes at `0x501f3249`; the flip place is null while E146's is placed.
   3. New. The model comment says the init starts the task and both wait for I2C completion. The bytes show the boot starting the task after the init, and the init waiting on semaphore `0x60042f0a`.
   4. New. The completion wait is `OlyEvWt` of flag word `0x60043014`, mask 1, inside the write and the read. The generic IIC wait is a different function.
   5. Confirms E143's index 109 still applies on E147. New for this image: the map bytes at runtime `0x6150088c`.
   6. Confirms `FACTS.E147` by running the functions and matching the stores. New: `touchI2c` and `touchIntWait` miss the real sites for a stated reason, and they do not return a wrong address.
   7. New. T16 had the widget class and the bindings, not these rectangles.
   8. Confirms T16 and T16b. The coordinate in finding 7 is what this task adds to that route.
   9. New. No implementation was chosen.

10. **Remaining uncertainties.**
    - Whether `OlySmWt` returning 0 lets the init return, or takes the `0x3700a106` log at `0x501f1ff3`.
    - Which function signals semaphore `0x60042f0a`, and which ISR sets bit 0 of the flag id at `0x60043014`.
    - Whether every transfer enters at the hooked write or read.
    - Whether the report parser flips y. The unmapped flip and the lack of a small immediate in the first 80 instructions leave it open.
    - `touch_task.bit` is 8 in `FACTS`. This walk saw `f8 ec 01` at `0x501f2081` and did not reach the task's `OlyQeRd`, so that bit was not re-decoded.
    - The gesture the `0x8003` widget acts on, and whether a tap in the three rects opens the editor.
    - Whether the undrawn Partial Color surface is UI 2034's editor.

11. **Recommended next actions.**
    - Opus implements from `work/out/spec.md`, starting with a run that calls the init under the current kernel stand-in and records whether it returns. That run is the one that can spend the touch-on change; this task could not, because the pinned tree keeps touch off.
    - The first tap to try is a point inside UI 2017's TFT rect, x 586, y 525, w 8, h 62, with the frame and HFW checks `test_touch.mjs` already makes.
    - Keep H-TPINIT after the display open and keep H-TPSTART. Add a stand-in for `0x501f35fb` only if that run enters it.

12. **Deviations from the brief:** The model survey was read from `om-emu/docs/model-survey.md`. The brief's path `om-emu/emu/docs/model-survey.md` is not in the tree. Optional emulator starts were not used; the brief allows that, and section 3 records why. No other deviation.
