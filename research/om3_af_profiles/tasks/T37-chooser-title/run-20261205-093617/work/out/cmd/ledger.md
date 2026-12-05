# T37 emulator ledger

One emulator process start. The budget is four. One was used.

| id | command | exit | what the screen was | raw files |
| --- | --- | --- | --- | --- |
| 01 | `node26 work/scripts/t37.mjs 01` | 0 | AF Button page, link row highlighted, then the Off/On chooser. Texts: the owner's help, `EVF Auto Switch`, `Off`, `On`. | `01-command.txt`, `01-stdout.txt`, `01-stderr.txt`, `01-exit.txt` |

`work/out/cmd/starts.log` contains one line, `01 observe`, written by the driver before `runZone`. `OM_EMU_MODEL=E147` and `OM_EMU_NVRAM=off` are set in the driver. Checkout argument `om-emu`.

Stdout is the session JSONL plus the driver's `TITLE-SUMMARY` line. The runner captured that stream as one console log; `01-stdout.txt` is that stream with the runner's header and footer removed. `01-stderr.txt` is empty. `01-exit.txt` is `0`.

The copied session still installs its behaviour hooks, including the face-pointer hook at `0x611f7f42` and the GetString hook. The driver's observers are `observe()` on `0x611f7f6a`, `0x611c7856`, and `0x610e1cad`, installed only after the link row is highlighted. The GetString hook's added log records `0x0cac` and then passes the call through. A stub `getLink`/`setLink` answers the link row's existing getter so it does not throw. It writes no setting.

Not a session, and not counted: `python -I work/scripts/static_face.py`, `python -I work/scripts/static_extra.py`, and the two read-only Ghidra runs (`T37List.java`, `T37Kind.java`).

No second, third, or fourth start.
