# If no editor id is free

INFERRED. The binding lookup cannot be pointed at UI `0x3D70` by any editor id that is free, because it does not search by UI.

`FUN_6124f4e5` takes two keys. D0 is the first dispatch word (8 on this OK path) and selects one of the 14 directory entries at `0x615cc934`. D1 is the editor id and is compared with word 0 of each 24-byte record (`0x6124f522`–`0x6124f523`). The UI id is word +8. It is copied only after the editor id matches, and `FUN_6119a1aa` stores it on the parent at +0x54 (T3h). Nothing in this function compares a record's UI with `0x3D70`.

UI `0x3D70` is not in the stock 416, so a search by UI would also miss unless the driver's appended record is present. The appended record is found only when its editor id is the one in D1, and only when no earlier record has that id. `0x1e6` fails that test because the zone record is earlier.

A row-specific hook can still pass the `0x3D70` record. At the compare `0x6124f523`, or at the pointer store `0x6124f526`, a hook that sees the link row's editor id can replace the record pointer with the appended record. The screen class would still be that record's +12, and the faces would still be its +0x10. The driver's record keeps +12 = `0x54` and +0x10 = 0, so the hook would pass the folder widget's record, not the generic chooser's. The face hook already installed at `0x611f7f42` runs inside `FUN_611f7f01`, which only the +12 = `0x42` constructor calls. It does not run for `FUN_61205433`.

To land on the same chooser as `0x1E6`, the record that the lookup returns has to carry +12 = `0x42`, UI `0x3D70`, and the face key of the Off/On list. The editor id on that record has to be one the zone record does not already own. Cost of that route: the appended record's +12 and +16 (three stored words today: the driver already rewrites +0 and +8), or the same two fields written by the hook that substitutes the pointer. One compare against the link editor id, at `0x6124f523`. No second table walk. The stock 416 stays as it is.

This is not a design choice. It is the cost of the only route the static path leaves open.
