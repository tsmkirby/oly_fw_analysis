# Copies and the changes in them

`work/scripts/session_v6.mjs` is a copy of `ref/tasks/T30-v29-harness/v29/session_v6.mjs`. The behaviour hooks, the overlay, and the link-row writes are the copied session's. Four lines were added:

1. A header comment that names the copy and the log.
2. `const titleLog = []` beside `stringLog`.
3. Inside the existing `GetString` hook, when the id is `0x0cac` and fewer than 24 records have been kept: `titleLog.push({ id, caller: r.mdr >>> 0, a0: r.a0 >>> 0 })`. For `0x0cac` the hook still calls `passthrough`. For `0x12f0` and `0x12f1` it still returns the private pointer.
4. `titleLog: () => titleLog.slice()` on the context, beside `stringLog`.

`work/scripts/t37.mjs` is a new driver. It was not copied from `qm_row_v2.mjs`. That driver imports a machine-local path and the persistence harness; this run only has to open the chooser. The navigation is the same menu path: Menu, Left until `2.AF` / Subject Detection, Down to AF Button, OK, three Downs, OK.

The driver sets `candidate`, `help`, `rowLabel`, `linkRow`, and `linkText` to the owner's two sentences, so the copied session still rewrites the private face title array. Before bring-up it binds `{ getLink() { return false }, setLink() { return 0 } }` so the copied getter does not throw. That stub writes no setting.

After the link row is highlighted, and before the OK that opens the chooser, the driver installs three `observe()` hooks. `observe()` records, then runs the instruction.

| site | name | what is kept |
| --- | --- | --- |
| `0x611f7f6a` | `obs-title-copy` | A2, D0, the word at A2+4, the halfwords at D0, object+`0xdb8`, the parent UI, and the private face's +4 |
| `0x611c7856` | `obs-title-id` | only when the halfword at A2+2 is `0x0cac`: A2, that halfword, the kind, MDR |
| `0x610e1cad` | `obs-title-paint` | only when D0's low halfword is `0x0cac`: A0, D0, the halfword at A0+`0x82`, MDR |

`qm_row_v2.mjs` was read and not copied. OM-Emu, `ref\`, and the v29 files were not modified.
