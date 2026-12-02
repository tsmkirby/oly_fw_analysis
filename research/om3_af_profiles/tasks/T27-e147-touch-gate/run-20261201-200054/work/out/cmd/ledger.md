# Emulator process ledger

Counting follows T16b. An emulator process start is a `node26` process that constructs a `Player` and calls `open_session`. A dry import constructs neither and is listed separately. Session opens are counted inside the process. The cap is ten process starts. This run used eight, and opened ten sessions.

Each capture has `work/out/cmd/<name>.cmd`, `.stdout`, `.stderr`, and `.exit`. Every `.exit` file is one line `LASTEXITCODE=<integer>` ending in a single `\n`. All nine exit files are `LASTEXITCODE=0`. Each `.cmd` file also records `OM_EMU_NVRAM=off` and `OM_EMU_MODEL=E147`. The launcher is `python -I`, and the emulator is invoked as `node26` by name.

## Dry import

| Capture | Command | Sessions | Player |
| --- | --- | --- | --- |
| dry | `node26 work/scripts/gate_v1.mjs dry` | 0 | not constructed |

`work/out/cmd/dry.stdout` records `open_session: false`. Stock E147 has `touch: false`. The touch tree has no `touch` key.

## Process starts

| # | Capture | Command | Sessions | What it ran |
| --- | --- | --- | --- | --- |
| 1 | q1 | `node26 work/scripts/gate_v1.mjs q1` | 1 | `touchSession` on `om-emu-touch` |
| 2 | q2-stock | `node26 work/scripts/gate_v1.mjs q2 om-emu q2-stock` | 1 | key-and-dial route, touch off |
| 3 | q2-touch | `node26 work/scripts/gate_v1.mjs q2 om-emu-touch q2-touch` | 1 | same route, touch on |
| 4 | q3 | `node26 work/scripts/gate_v1.mjs q3 om-emu-touch q3` | 3 | seed and save, explore, reopen |
| 5 | af-stock | `node26 work/scripts/af_v1.mjs om-emu af-stock` | 1 | stop on `2.` `AF`, one Down, OK |
| 6 | af-touch | `node26 work/scripts/af_v1.mjs om-emu-touch af-touch` | 1 | same, touch on |
| 7 | af2-stock | `node26 work/scripts/af_v2.mjs om-emu af2-stock` | 1 | stop on `2.` `AF`, two Downs, OK |
| 8 | af2-touch | `node26 work/scripts/af_v2.mjs om-emu-touch af2-touch` | 1 | same, touch on |

No start failed, and no jsonl row has step `fatal`. Two process starts remain unused.
