# T13c: static audit of a passive display sample and harness-getter separation (OM-Emu source, no execution)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol
Brief version: 2026-11-21 · Workspace: `om-emu\` (pinned OM-Emu, read-only use), `ref\` (research tree)

## 0. Why this task exists, and rules that override everything below

T13b proved the core AF-ON behaviour on the emulator (`ref\analysis\button-af\readiness\t13b-afon-core-proof\`). The
display stage of the harness failed: in T13 run `run-20261120-225658` the first display session trapped at
`0xa2100007`, the HLE.call return sentinel. Sol's reviews (`ref\tasks\T13-afon-harness-opus\run-20261120-231437-review\review.md`
and `run-20261120-232617-review\review.md`) traced this to display instrumentation that executes the emulator inside
observer callbacks. Before the coordinator writes a new display adapter, this task must establish, from the pinned
source only, what a display sample may safely call.

The harness requirement in question (design_v2 §4.3, T11 brief §1.4/§6.6): during each firmware refresh window
(entry observer on `0x61184dd6`, closed by a return hook) a frame sample is taken inside that window, timestamped,
and stored with the window.

- **Static only.** Read the OM-Emu source under `om-emu\emu\` (pinned HEAD `4e4ec4ef…` plus its local patch, as copied
  into this workspace) and the harness files under `ref\analysis\button-af\readiness\t13b-afon-core-proof\harness\`.
  Do not run OM-Emu, Node, Ghidra or Java. No code changes, no harness proposals beyond what §1 asks.
- Every claim cites file and line, labelled `STATIC` (read in source), `INFERRED`, or `PRIOR` (with its source).
- "Executes" means anything that runs, steps or resumes the emulated CPU (any core), advances the lab or device
  clock, delivers kernel or interrupt events, or re-enters the scheduler or HLE call mechanism.

## 1. Questions

1. **Call chains of the candidate sample paths.** For each of the following, give the complete call chain down to
   leaf functions, and state for each step whether it executes (definition above), mutates emulated memory, mutates
   device state, or only reads:
   - `PlaySession.frame('boundary')` and `PlaySession.frame(<other policy>)` (`src\lab\play.mjs`);
   - `DisplayLab.compose(device, true|false)` / `_compose` (`src\lab\display.mjs`), including `doorbell`,
     `cpu_store`, `run_to_frame`, `kernel.deliver`;
   - `Sim.cpu_store` (`src\lab\sim.mjs`): what the single step `'s'` packet does with pending interrupts and with
     breakpoints and observers that are armed at that moment;
   - the VSC device's doorbell handler and `CMD_COMPOSE` (`src\dev\vsc.mjs`): `chanSync`, `tables`, `compose` /
     `compose2`, `publish`, `intc.setLine`;
   - `scene_frame`, `a15_apply`;
   - `MenuWalk.read()` and the `screen()` path used for identity reads (`ctx.screen()` in the harness session).
   The coordinator's own reading (to verify or refute, not to assume): `compose(dev, true)` runs to a frame and calls
   `kernel.deliver()`; `compose(dev, false)` reaches the device through `sim.cpu_store`, which writes an opcode at a
   stub, sets the registers, single-steps the CPU and restores the registers.
2. **Is there any passive sample?** Is there a path, existing in this OM-Emu or built only from existing device-model
   functions called directly (for example the VSC device object's compose without the CPU doorbell), that produces
   the same composite a boundary frame would show for the currently latched bank, and that does not execute? If
   such a path still mutates device state (for example `chanSync`, `publish`, `setLine`), say whether that mutation
   can change anything the firmware or a later composite observes, and whether it is idempotent at a fixed lab time.
   Name how the harness would reach that device object from the session (`ctx.l`, `ctx.s`), with lines.
3. **Observer context.** How are `l.observe` callbacks and `l.hook`/`l.hook_rt` hooks invoked (`src\lab\menu.mjs` and
   related): at what point of CPU execution, what `passthrough` does afterwards, and what makes executing inside a
   callback unsafe. Is a sample taken at window entry by a path from question 2 safe in that context?
4. **Harness getters.** In `ref\...\t13b-afon-core-proof\harness\afon_hooks_v7.mjs` and `refresh_v4.mjs`: list every
   getter call the harness itself makes (state capture, link read-back, the hook's internal `refresh()` link reads,
   identity screen reads) and how each reaches the firmware getter `0x60063380` (through `l.call`, and with which
   return address). For each, how the hook's `onGetter` return instrumentation and the recorder's getter observer
   would see it. Then: what minimal, explicit rule distinguishes harness-initiated getter calls from firmware
   getter calls without suppressing firmware calls that occur during an advancing harness read (for example the
   boundary frame inside `ctx.screen()`)? Evidence for whether the return address alone (HLE.call sentinel) is a
   sufficient discriminator.
5. **Conclusion.** One of: (a) a passive sample path exists — name it exactly, with its residual mutations and why
   they are harmless; (b) none exists in this OM-Emu — state what a correct in-window sample would need, so the
   coordinator can bring the acceptance-bar question to the owner; (c) undecidable statically — say what blocks it.

## 2. Records

`work\result.md` (structure of `templates\result.md`), `work\out\call-chains.md` (one section per path in question
1, file:line per step), `work\evidence-manifest.json` with SHA-256 of every source file read.

## 3. Out of scope

Running anything; editing OM-Emu or the harness; any display relation or acceptance decision; hardware.

## 4. Correction round (Opus, after Sol's review `run-20261121-073646-review`: ACCEPT-WITH-CORRECTIONS)

Conclusion (a) is accepted in principle. Your previous work is in `work\`; Sol's full review is
`audit\previous-review.md`. Read it completely. Do not start over; new versioned files only
(`work\result-v2.md`, `work\out\call-chains-v2.md`; keep v1 unchanged). Still static only.

Do each of Sol's five required corrections exactly as worded in its item 8:
1. complete the residual-mutation assessment (`CH.COMPOSE`, lifetime `v.noted`, host table/blend caches, the
   `zeroReg → note → noted.add → noteRecord` chain, note suppression persisting after `CMD_CLEAR`, and how accumulated
   errors/notes can change later wrapper success or failure); narrow "harmless" to what the source supports;
2. complete the call chains and repair citations (compositor helper leaves, table loading, `elapse_until`
   semaphore creation and `in_interrupt → isr_call`, the session `kernel.deliver` wrapper, `idle_slice →
   camapp.tick`, clock-fired event sources; fix the noted citation and ordering errors);
3. correct the image-check condition (bus-backed `img` only);
4. make getter separation explicit at instrumentation entry: classify by `MDR === 0xa2100007` before recording or
   installing return hooks, preserve non-sentinel firmware entries during advancing reads, map `refresh`, subject
   capture, link read-back and mode-entry calls separately (completed `h.finish` versus passthrough), state that
   filtering only `onGetter` leaves return-hook installation active, and account for the session `readKey`/`cells`
   paths;
5. label derived conclusions `INFERRED`, state the conditions (unchanged inputs, successful composite) under which
   the equality and safety claims hold, and regenerate the manifest hashes.

Also include Sol's optional separation of firmware-state preservation, pixel determinism and diagnostic
idempotence, and the warning that the sentinel identifies direct getter calls, not all harness-caused execution.
