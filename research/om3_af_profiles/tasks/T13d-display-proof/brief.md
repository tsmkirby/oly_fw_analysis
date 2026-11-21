# T13d: run the display stage of the AF-ON acceptance harness (Grok 4.7 High, run-only)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol
Brief version: 2026-11-21 (run-only stage, second run). Opus wrote the harness, v9. Sol accepted it
(`run-20261121-104458-review`, ACCEPT-CODE) against the owner's deadline reading
(`ref	asksT13d-display-proofdecision-owner-deadline.md`). **Coordinator authorization:** this brief authorizes
exactly the six emulator processes in §2.

**Context.**
- **First run.** It stopped at `seed-a-e1` on the deadline and is preserved in `work/superseded-3/`. Do not read
  from or write to `work/superseded-*`.
- **The deadline reading.** The deadline judges actual capture times. A late sample is kept and fails its edge, and
  a `settle-late-return` row in the log marks a shot that returned later than predicted.
- **The adapter comment.** The comment in `real_v7.mjs` that calls the frame-grid observation an "invariant" is
  unsupported historical commentary. The `next_boundary()` prediction is an efficiency measure only.

## 0. Rules that override everything below

- **You only run commands.** Do not create, edit, rename or delete any file except the two report files in §3; in
  particular nothing under `work/harness/`, `work/freeze/`, `om-emu/`, `inputs/`. The launcher writes all evidence
  under `work/out/`.
- **Exactly six processes**, in the order of §2, each started once. Stop at the first process whose exit code is not
  0 or whose `work/out/<tag>.launch/exit.json` does not have `"ok": true`. No retry, no other tag, no diagnostic
  process: report and stop.
- **Do not interrupt a running process**; wait for it to exit.
- **No hardware.** EMULATOR-ONLY. Use `node26` by name from the workspace root; add no flags; set no variables.

## 1. What the processes do

1. `identity` — all nine sessions: K1e, K2, candidate, zone K1e, zone candidate (the core AF-ON behaviour, already
   proven in T13b) and the four display sessions (seeded A, seeded B, K2, K1 stock): 436 operations, all relations,
   identity seal.
2. `proof` — reproduces the core sessions against the sealed identity.
3.–6. `display-a`, `display-b`, `display-k2`, `display-k1` — reproduce one display session each and check its
   twelve edges, frames, deadline and refresh record.

A run is valid only if its `exit.json` has `"ok": true`, `"valid": true` and `"mode": "real"`.

## 2. Commands

```
node26 work/harness/launch_v9.mjs identity t13d2-identity --freeze-sha 14414d46dc03b477bfdbeb4513375cff98f08f46be9d48372f5624a14106df5b
node26 work/harness/launch_v9.mjs proof t13d2-proof --freeze-sha 14414d46dc03b477bfdbeb4513375cff98f08f46be9d48372f5624a14106df5b --identity t13d2-identity
node26 work/harness/launch_v9.mjs display-a t13d2-display-a --freeze-sha 14414d46dc03b477bfdbeb4513375cff98f08f46be9d48372f5624a14106df5b --identity t13d2-identity
node26 work/harness/launch_v9.mjs display-b t13d2-display-b --freeze-sha 14414d46dc03b477bfdbeb4513375cff98f08f46be9d48372f5624a14106df5b --identity t13d2-identity
node26 work/harness/launch_v9.mjs display-k2 t13d2-display-k2 --freeze-sha 14414d46dc03b477bfdbeb4513375cff98f08f46be9d48372f5624a14106df5b --identity t13d2-identity
node26 work/harness/launch_v9.mjs display-k1 t13d2-display-k1 --freeze-sha 14414d46dc03b477bfdbeb4513375cff98f08f46be9d48372f5624a14106df5b --identity t13d2-identity
```

After each, read `work/out/<tag>.launch/exit.json` (`ok`, `valid`, `mode`, `problems`, `completion`). On a failure,
report from `exit.json` `problems`, `work/out/<tag>/complete.json` `error`, the last rows of `work/out/<tag>/log.jsonl`
(rows with `"active": true` or `"pass": false`), and `work/out/<tag>.launch/stderr.txt`.

## 3. Report (the only files you write)

- `work/result.md` in the structure of `templates/result.md`: per process the exact command, exit code, duration,
  `ok`/`valid`/`mode`, `problems` verbatim, and from `completion` operations executed/expected, relations
  evaluated/failed, reproduction count, refresh-record counts (windows, calls, samples), press reference; for a
  failure the first failing operation id and its problems verbatim. Label claims `OBSERVED-EMU` or `INFERRED`. No
  claim about stock-camera behaviour or hardware.
- `work/evidence-manifest.json`: every file under `work/out/<tag>/` and `work/out/<tag>.launch/` for each tag you
  started (path, sha256, bytes), and the commands. Overwrite the existing file; the implementation-stage files are
  kept as `work/result-impl.md` and `work/evidence-manifest-impl.json` (do not edit them).
- In `work/result.md`, also report every `settle-late-return` row (op, predicted, actual, overNs) and, per display
  session, the largest actual sample time relative to `t0` for each edge.
