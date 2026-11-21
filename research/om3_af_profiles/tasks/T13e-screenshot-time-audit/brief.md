# T13e: static audit of the screenshot-time upper bound (OM-Emu source, no execution)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol
Brief version: 2026-11-21 · Workspace: `om-emu\` (pinned OM-Emu, read-only use), `ref\` (research tree)

## 0. Why this task exists, and rules that override everything below

The display stage of the AF-ON harness (T13d) samples the screen after each display edge.

- **The loop.** It idles 25 ms, then calls `PlaySession.frame('boundary')`. It must take no sample later than
  `t0 + bound` (the strict deadline). The harness predicts the shot time as `PlaySession.next_boundary()`,
  read after the idle. It is quoted here (the harness itself is not in your workspace):

```
const cap = t0 + boundNs;
while (ctx.l.lab_time() + 25e6 <= cap) {
  ctx.idle(25);
  const nb = ctx.s.next_boundary();
  const at = nb !== null && nb > ctx.l.lab_time() ? nb : ctx.l.lab_time();
  if (at > cap) break;
  shot = shoot(...);            // ctx.s.frame('boundary'), then t = ctx.l.lab_time()
  ...
}
```

- **The open point.** Sol's reviews (`ref\tasks\T13d-display-proof\run-20261121-085859-review\review.md` and
  `run-20261121-090751-review\review.md`) hold that this prediction is not a proven upper bound on the lab time at
  which `frame('boundary')` returns. Read both reviews and `ref\tasks\T13d-display-proof\decision-run1.md` first.
- **Retained run data.** In the stopped run, all 22 settle shots returned on the frame grid. That is observation
  only, not an invariant.
- **Static only.** Read the OM-Emu source under `om-emu\emu\`. Do not run OM-Emu, Node, Ghidra or Java. No code
  changes, and no harness proposals beyond what §1 asks.
- **Labels.** Every claim cites file and line and is labelled `STATIC` (read in source), `INFERRED`, or
  `PRIOR` (with its source). T13c's accepted call chains (`ref\tasks\T13c-display-sample-audit\` and its
  decision) may be cited as `PRIOR`; re-verify any line you rely on.
- **Definition.** "Advances lab time" means anything after which `lab.lab_time()` returns a larger value.

## 1. Questions

1. **Where time advances in `frame('boundary')`.** Start from `PlaySession.frame('boundary')` (`src\lab\play.mjs`,
   about line 1748). List every step that can advance lab time before the function returns:
   - `to_boundary` → `idle_slice(nb)` → `lt.elapse_until(target, …, run_to_event, …)`;
   - the post-slice work: `camapp.tick`, `audio_hw.drain`, `check_sends`, `check_xcpu`;
   - `scene_frame` and `a15_apply`;
   - `lab.compose(dev, false)`, with its doorbell `sim.cpu_store` single step.

   For each, give the maximum advance it can cause, or say that it is unbounded, and why.
2. **Does `elapse_until` stop at or past its target?**
   - Can `run_to_event` overshoot `target`, for example through an instruction or event granularity, a batch, or
     a cross-CPU step? By how much at most?
   - Does it end exactly at `target`, at the first event at or after it, or elsewhere?
3. **Is `next_boundary()` stable across the shot?**
   - Can the frame boundary read before the shot move between that read and the time `to_boundary` reads it
     again? For example through a channel restart, a `line_ns` or `length` change by the firmware, `running`
     turning off, or a field toggle.
   - What happens when `nb <= lab_time()` at the `to_boundary` read?
4. **Upper bound.** From questions 1–3, is there a bound of the form
   `actual_return ≤ f(quantities readable by the harness before calling frame('boundary'))`?
   - Possible forms: `nb + ε` with a stated ε, `nb + one line`, or `nb + one CPU step`. Give f exactly, with its
     conditions.
   - If it holds only under conditions, state how the harness could check each condition before the shot, using
     readable state only (`ctx.s`, `ctx.l`, `ctx.l.vsc.channel(...)`), with lines.
5. **Conclusion.** One of:
   - (a) a bound exists: state f, its conditions and the checks;
   - (b) no bound exists in this OM-Emu: state what an arbitrary late return depends on, so that the coordinator can
     bring the strict-deadline reading to the owner;
   - (c) undecidable statically: say what blocks it.

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\time-chain.md`, with one section per step in question 1 and file:line per step.
- `work\evidence-manifest.json`, with the SHA-256 of every source file read.

## 3. Out of scope

Running anything; editing OM-Emu or the harness; any display relation or acceptance decision; hardware.

## 4. Correction round (Opus, after Sol's review `run-20261121-094532-review`: ACCEPT-WITH-CORRECTIONS)

Your previous work is in `work\`. Sol's full review is `audit\previous-review.md`; read it completely. Do not start
over. Write new versioned files only (`work\result-v2.md`, `work\out\time-chain-v2.md`) and keep v1 unchanged.
Still static only. Do each of Sol's three required corrections exactly as worded in its item 8:

1. **Correct the conclusion and maxima.** Use conclusion (c) unless you prove an aggregate bound, or prove an
   arbitrarily late successful return. For every step, separate three cases: possible advancement, an unknown
   maximum, and mathematical unboundedness. Account for finite register values, hook budgets and nested budgets.
2. **Complete the timing chain, or establish that a branch does not apply.**
   - Include the omitted tick/pump, TAKE, MDET and subject paths.
   - Place nested shoe waits under their actual caller, and justify whether a lens run is reachable.
   - State the model and session conditions explicitly. The sessions are the E147 harness display sessions: menu
     screens, no live view started by the harness. Say which conditions you could and could not settle from source.
3. **Repair conditional claims and evidence labels.**
   - Qualify IRQ presentation, primary versus alias vsync behaviour, and sleep-hook gating.
   - Where you inspected only hook arming, label callee reachability and timing consequences `INFERRED`.
   - Remove unsupported universal ε claims and the out-of-scope remedies.
   - Refresh the affected output hashes in `work\evidence-manifest.json`.

Sol's optional items are welcome: list your assumptions about installed observers and research callbacks; and if
you derive a conditional bound, give each check the harness can read before the shot, with its source citation.
