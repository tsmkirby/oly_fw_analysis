# T20 trial (question 5)

Candidate: (b3), the bank-7 tail. First byte after the last registered value, live `0x62959b65`, M-image offset `0x39465`. No OM-Emu edit. One labelled write.

Address `0x62959b65`. Bytes `0fa703620110210a892626ea82c4b61951280602041c04dfa700`. Reason: profile A's codec v3 record (26 bytes, marker `0xa70f`, version 3), to see whether the unregistered tail is inside the checksummed M image that a menu close saves and the next session loads.

Script: `work/scripts/trial-session.txt`. Model E147, `--no-card`, `--osd-errors report`, `--nvram` a host file (this overrides `OM_EMU_NVRAM=off`).

## Starts

Two emulator processes ran the same script. Row 01 in `work/out/cmd/ledger.md` wrote `work/out/trial/nvram.json`. Row 03 is the four-file record and wrote `work/out/trial/nvram-run2.json`. The step hex below is from `work/out/cmd/03-stdout.txt`. The two host M images and `nvram-run1.json` are the same image: halfword sum 0, header `0c00e6d902000000`, tail the 26 bytes above. M-image SHA-256 prefix `8c3dc3b62b3185f6`.

| step | token | hex or note |
| --- | --- | --- |
| 0 | open | `nvram.loaded` empty, `saves` 2. Blank file. The lab wrote M and E during boot. |
| 2 | `read:0x62920700:8` | `0c0059f801000000`. Area id `0x000c`, checksum `0xf859`, generation 1. |
| 3 | `read:0x62959b65:26` | 26 zero bytes, before the write. |
| 4 | write | the 26 bytes above. `summary.pokes` lists this write only. |
| 5 | read | the 26 bytes, still in live RAM. |
| 6–8 | `menu`, wait, `menu` | GUI goes `SS_MENU/ID_ST_MENU`, then back to `SS_COMMON/ID_ST_CA_REQ_DISP`. |
| 10 | header | `0c00e6d902000000`. Checksum `0xd9e6`, generation 2. |
| 11 | tail | the 26 bytes still at `0x62959b65`. |
| 12 | `read:0xA37066E5:26` | `00000000000000030000000200000001000000ffff0000000000`. This uncached sum of `0xA36FD280 + 0x39465` is not the copy the host saved. |
| 13 | restart | session 2, `nvram.loaded` is `["M","E"]`. |
| 15 | header | `0c00e6d902000000`, the post-save header. |
| 16 | tail | the same 26 bytes. |

`03-stderr.txt` ends `passed; 17 step(s) on E147; POKED: 1 write(s) (step 4 0x62959b65)`. `03-exit.txt` is `LASTEXITCODE=0`.

The host M image is 262144 bytes. At offset `0x39465` it holds the 26 bytes. The sum of every little-endian halfword of the image is 0, which is the valid condition in `FUN_6006137a`.

OBSERVED-EMU: after a menu close and a second session open, profile A's 26 bytes are at live `0x62959b65` and at M-image offset `0x39465`.

## Initialize All Settings

Not driven. The accepted path is T15f's screen-matched walk: seek to the row "Reset/Initialize Settings", then "Initialize All Settings", then "Yes" (`ref/tasks/T15f-reset-effect-control/run-20261128-124433/work/out/reset/ops.jsonl` lines 24–27). `session.mjs` reports the GUI screen id and a frame hash. It does not report the menu row. A fixed count of key presses would not show that the dialog was Initialize All Settings. The harness was not run and was not modified.

What T15f already established, and this trial does not remeasure: Yes of Initialize All Settings changes `0x8b54[163]` and `0xc021[0]` and leaves a planted `0x5b82` cell. Whether that Yes leaves the tail is unanswered here.
