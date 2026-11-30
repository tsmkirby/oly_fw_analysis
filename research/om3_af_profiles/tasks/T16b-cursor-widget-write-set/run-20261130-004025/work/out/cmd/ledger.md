# Command ledger

`OM_EMU_NVRAM=off` and `OM_EMU_MODEL=E147` for every `node26` launch below.
Emulator process starts are launches that construct a Player and call `open_session`. Dry imports do not.

## Dry imports

1. `node26 work/scripts/watch_v1.mjs dry om-emu` — exit 0. No Player, no `open_session`. Stdout was the tool transcript only; this one has no raw file.
2. `node26 work/scripts/watch_v1.mjs dry om-emu` — `work/out/cmd/dry.cmd`, `dry.stdout`, `dry.stderr`, `dry.exit` (`LASTEXITCODE=0`). No Player, no `open_session`.

## Emulator process starts

1. `node26 work/scripts/watch_v1.mjs q3 om-emu` via `python -I work/scripts/launch.py q3 q3`. Files `q3.cmd`, `q3.stdout`, `q3.stderr`, `q3.exit` (`LASTEXITCODE=0`). Session opens: 2. OK on Add Effects returned to shooting and the next menu press opened the settings menu, so the following dials walked that menu. Pin Hole III was reached. Vintage III and Partial Color III were not.
2. `node26 work/scripts/watch_v1.mjs q3 om-emu q3b` via `python -I work/scripts/launch.py q3b q3`. Files `q3b.cmd`, `q3b.stdout`, `q3b.stderr`, `q3b.exit` (`LASTEXITCODE=0`). Session opens: 2. Pin Hole III, Vintage III, Partial Color III, Add Effects, the Partial Color Up surface, and the Super Control Panel route were reached.
3. `node26 work/scripts/watch_v1.mjs q4 om-emu q4` via `python -I work/scripts/launch.py q4 q4`. Files `q4.cmd`, `q4.stdout`, `q4.stderr`, `q4.exit` (`LASTEXITCODE=0`). Session opens: 3 (seed and save, full route, further reopen).

Emulator process starts: 3. Session opens: 7. Dry imports: 2.
