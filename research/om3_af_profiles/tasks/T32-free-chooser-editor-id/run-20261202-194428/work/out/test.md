# Emulator tests

OBSERVED-EMU. Two starts, both with the copied row driver. The driver sets `QM_LINKEDITOR` from the run id. Ids tried: `0x20b`, then `0x20f`. Both are absent from the 416 and from page-27-shaped action records (`work/out/candidates.md`). Each run exited 0. Ledger: `work/out/cmd/ledger.md`.

The driver presses Down three times on the AF Button page and then OK. The highlighted row is the Position Link row: label drawn as `C-AF/C-AF+TR` (string id `0x122b`) and face `Off`. Screenshot `work/out/screens/page27-20b-row-on-link.png`.

## `0x20b`

| Question | Result |
|---|---|
| Screen opened | "Assign Folder to Copy to". Body blank, chevron column on the right. `work/out/screens/page27-20b-chooser.png`. Texts at `ok-open`: `["Assign Folder to Copy to"]` (`work/out/row/20b/session-20b.jsonl`, step `row-ok-open`) |
| Row's two faces (Off/On) | No. The chooser texts are only that title. The page itself shows `Off` on the row before OK |
| Down then OK calls the setter for `0x3D70` | No. `linkLog` is five `{op:"get", v:0}` entries and no `set`. `link` stays false. ROW line: `link:false`, `linkLog:5` |
| Store, codec v4, `link` true | No store. `stores:0`, `storeOwed:false`, `decoded:null`, `lastRecord` 26 zero bytes |

## `0x20f`

Same screen, same log shape.

| Question | Result |
|---|---|
| Screen opened | "Assign Folder to Copy to". `work/out/screens/page27-20f-chooser.png`. Step `row-ok-open` texts `["Assign Folder to Copy to"]` |
| Two faces | No |
| Setter | No. `linkLog` five gets, `link` false. ROW line identical: `link:false`, `linkLog:5` |
| Store | No. `stores:0`, `decoded:null` |

The two screenshots of the opened screen are the same widget. The editor id changed and the screen did not, which matches +12 staying `0x54` (`FUN_61205433`) for every id the driver appends.

After OK on that screen the UI returns to the AF Button page with the link row highlighted and `link` still false (`row-ok-confirm`).
