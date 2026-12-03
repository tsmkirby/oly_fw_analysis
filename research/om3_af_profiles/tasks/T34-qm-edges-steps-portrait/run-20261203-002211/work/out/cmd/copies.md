# Script copies

`work/scripts/afon_hooks_qm.mjs` is an unchanged copy of `ref/tasks/T30-v29-harness/dev/edge/fix/afon_hooks_qm.mjs`.

`work/scripts/codec_v4.mjs` is an unchanged copy of `ref/tasks/T30-v29-harness/dev/codec_v4.mjs`. The hook imports `./codec_v4.mjs`, so the codec has to sit beside the copied hook. The hook text is not edited.

`work/scripts/qm_v1.mjs` is an unchanged copy of `ref/tasks/T30-v29-harness/dev/edge/fix/qm_v1.mjs`. It is not executed. The measurement driver does not edit it.

`work/scripts/t34.mjs` is a new driver. Its module resolver, `runZone` boot and stills / mode-dial switches follow `qm_v1.mjs`. The quick-move hook is not modified. Passthrough observers record entry and return of `0x603f42e5`, `0x603f4223` and `0x603f3fee`. On the `rest` bodies only, the same kind of observer records `0x603f15b6` for the UI ids `0x2c` and `0x3b69` (and the selector's other UI ids) while a portrait press is in progress. New bodies: `edges`, `rest`, `step`, and `more`, for stock and for the candidate. `step` and `more` were added after q01 and q02. The hook, the copied driver, and the codec were not edited.
