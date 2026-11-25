# T13d: run the display stage of the AF-ON acceptance harness (Grok 4.7 High, run-only)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol
Brief version: 2026-11-24 (run-only stage, fourth run). Opus wrote the harness, v12. Sol accepted it
(`run-20261124-192246-review`, ACCEPT-CODE). **Coordinator authorization:** this brief authorizes exactly the six emulator
processes in §2.

**Context.**
- **Earlier runs.** The first run stopped at `seed-a-e1` on the deadline (`work/superseded-3/`). The second stopped
  at `seed-a-e9` on a wrong expectation (`work/superseded-5/`). The third passed the core sessions and all twelve
  seed-a edges, and failed the session-end recorder check `disp-seed-a-refresh` (`work/superseded-7/`). Do not read
  from or write to `work/superseded-*`.
- **The recorder (owner decision "Record, don't fail",
  `ref/tasks/T13h-refresh-record-diagnosis/decision-owner.md`).** Getter calls during the edges outside a refresh
  window are recorded under the category `frame` and do not fail. A null return, an uncategorised (orphan) call, or
  an unclosed or unstamped window still fails. v12 also fixes the defect that recorded library stub finishes as
  getter calls (T13h).
- **The size expectation (owner decision "Behave like stock",
  `ref/tasks/T13f-seed-a-e9-target-diagnosis/decision-size-2.md`).** An AF-ON takeover edge expects the stock writer
  record; an edge where AF-ON stays the owner expects the stock reconcile record.
- **The deadline reading** (`ref/tasks/T13d-display-proof/decision-owner-deadline.md`). The deadline judges actual
  capture times. A late sample is kept and fails its edge, and a `settle-late-return` row in the log marks a shot that
  returned later than predicted.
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
   proven in T13b) and the four display sessions (seeded A, seeded B, K2, K1 stock): all operations, all relations,
   identity seal.
2. `proof` — reproduces the core sessions against the sealed identity.
3.–6. `display-a`, `display-b`, `display-k2`, `display-k1` — reproduce one display session each and check its
   twelve edges, frames, deadline and refresh record.

A run is valid only if its `exit.json` has `"ok": true`, `"valid": true` and `"mode": "real"`.

## 2. Commands

```
node26 work/harness/launch_v12.mjs identity t13d4-identity --freeze-sha 28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb
node26 work/harness/launch_v12.mjs proof t13d4-proof --freeze-sha 28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb --identity t13d4-identity
node26 work/harness/launch_v12.mjs display-a t13d4-display-a --freeze-sha 28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb --identity t13d4-identity
node26 work/harness/launch_v12.mjs display-b t13d4-display-b --freeze-sha 28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb --identity t13d4-identity
node26 work/harness/launch_v12.mjs display-k2 t13d4-display-k2 --freeze-sha 28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb --identity t13d4-identity
node26 work/harness/launch_v12.mjs display-k1 t13d4-display-k1 --freeze-sha 28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb --identity t13d4-identity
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
- For `display-a`, report the expected and observed target record for each owner-2 edge (2, 5, 8, 9, 10) and the
  relation source string that judged it.
- For each display session, from its `refresh-<session>.jsonl`: the counts of windows, in-window calls, `outside`
  calls by category (`frame`, `assert` and the others), orphans and null returns. Also give the number of `frame`
  calls with keys `0x1dd1`, `0x1e01` and `0x1e71`, each with its distinct return sites (`back`). Report
  `disp-k1` (stock) beside the AF-ON sessions.
