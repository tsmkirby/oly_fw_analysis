# Question 1 — the touch model as delivered

Labels: `OBSERVED-EMU` for the session, `STATIC` for the files.

## touchSession on E147

`q1` imported `touchSession` from `om-emu-touch/emu/test/test_touch.mjs` and called it. The Windows main guard was not used. `work/out/cmd/q1.stdout` is one JSON object: `checks` 7, `badCount` 0, `unmatched` empty, `pass` true, `sessionsOpened` 1, `LASTEXITCODE=0`.

E147 is absent from `SCP_CELL` (`dry.stdout` has `scpCell: false`), so the function runs the seven checks at lines 88–106 and returns `{checks, bad}`. A passing check pushes nothing. The raw driver-read bytes and the raw gesture list are inside the failure string only, so this pass does not contain them. The conditions that held are the ones in the source:

| # | Condition in `test_touch.mjs` | Result |
| --- | --- | --- |
| 1 | `s.touch_on` — touch is on in the session (line 88) | pass |
| 2 | masked frame digest unchanged across 500 ms with no tap (lines 94–95) | pass |
| 3 | at least two driver reads, one whose data contains a non-zero hex nibble (line 102) | pass |
| 4 | an HFW gesture `PRESS` at `TOUCH_ICON.E147` (35, 465) (line 103) | pass |
| 5 | an HFW gesture `CLICK` or `LIFTOFF` at that pixel (line 104) | pass |
| 6 | `lab.state()` unchanged from the pre-tap shooting state (line 105) | pass |
| 7 | masked frame digest changed by the tap on the touch-mode icon (line 106) | pass |

`STATIC`: `TOUCH_ICON.E147` is `[35, 465]` (line 29). `START_SWITCHES.E147` is still (`still_movie` 2) and mode dial P (`mode_dial` 2) (line 39). `FRAME_MASK.E147` is `[[760, 550, 120, 45]]` (line 42), the ISO Auto flicker the digest ignores. `dry.stdout` records the same three constants.

## Diff of om-emu-touch against om-emu

`python -I work/scripts/diff_trees.py` walked both trees, skipping `.git` and `node_modules`. `work/out/tree-diff.txt`: 452 files on each side, nothing only on one side, three files whose bytes differ.

| File | om-emu sha256 / bytes | om-emu-touch sha256 / bytes |
| --- | --- | --- |
| `emu/bin/run.mjs` | `0767993181468a47012676c8ccaf45e551806c1c2a4551d1a1fcad265d77eff5` / 21224 | `4d5e2a11eaad12bb8486152e8152a3df2e4b642fdd1e72ddbc1495841ff3bc8c` / 20939 |
| `emu/src/fw/models.mjs` | `115c8349e4f0aadbe56f24638db4e195ca3ba59739c64607eb5b34e4e14db3db` / 125036 | `8b141f269d8741f81ddf5e8db9cb1160aa84efc50bb49f6e44cbf67e6f7c4e20` / 123824 |
| `emu/test/test_touch.mjs` | `f1fdf6108591bbe8b6adcdad801c37c08449f1677c6e54e68fc968e3fc001925` / 14187 | `927bd893b1672f19680d616067d403b7e70e623b2ef0dd3e9a7b1d1d655f59da` / 15124 |

Those three are the change the brief describes:

- `STATIC` `om-emu/emu/src/fw/models.mjs` line 596 is `touch: false` on E147. `om-emu-touch/emu/src/fw/models.mjs` lines 595–598 replace that key with a comment that the panel runs. `dry.stdout`: stock `touch: false`, `hasTouchKey: true`; variant `touch: null`, `hasTouchKey: false`.
- `STATIC` `om-emu/emu/bin/run.mjs` line 42 resolves the repo with `new URL(...).pathname`. `om-emu-touch/emu/bin/run.mjs` line 2 imports `fileURLToPath` and line 43 uses it. That is the Windows path fix.
- `STATIC` `om-emu-touch/emu/test/test_touch.mjs` adds E147 to `TOUCH_ICON`, `START_SWITCHES`, and `FRAME_MASK`, and the digest uses that mask.

`ref/tasks/T27-e147-touch-gate/om-emu-touch.patch` is the diff of the touch tree against commit `4e4ec4e`. It also edits `checks/lib/env.mjs`, `host/blobs.mjs`, `camapp.mjs`, and `rtos.mjs`. Those four are the pinned local patch and are byte-identical in the two trees, because the tree walk found no other differing path. Against `om-emu`, the delivered change is exactly the three files above.
