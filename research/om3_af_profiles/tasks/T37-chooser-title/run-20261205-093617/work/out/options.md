# Options

`INFERRED` throughout. No route is chosen.

The owner's label is already the private id `0x12f0`, answered by the GetString hook, and run 01 left a kind-4 record at `0x60322880` whose id halfword is `0x12f0`. The header still reads `0x61574874` because `0x611f7f67` uses the stock face record. Each route below is a way to make that header read the owner's label instead.

The stock chooser that shares face key 0 is editor `0x216`, UI `0x7b7`, screen class `0x42`. Directory key 8 holds it at `0x615c59dc` and again at `0x615c6234`. Directory key `0x12` holds editor `0x7b7`, UI `0x7b7`, class `0x42`, face key 0, at `0x615c9f9c` (`work/out/static-extra.txt`). UI `0x7b7` also appears on the 12-byte records at `0x6151b280` and `0x6157a714`, kind 4, text id `0x0cac`. English `0x0cac` is `EVF Auto Switch`. Those records store the id themselves. They are not the face header at `0x61574874`.

Every one of the 96 face keys is used by at least one class-`0x42` binding. Rewriting any stock header record changes that key's choosers.

## A private face key

Cost. There is no empty record (`face-table.md`). The route is a relocated table: 97 records, 3,492 bytes, the base immediate at `0x611f7f37`, and the count byte at `0x611f7f48`. The new record's +4 points at a private kind-4 header whose id is `0x12f0` (or a resource string, which T36 left as its own route). The binding's face-key word becomes the new key. Once the walk matches that record, `0x611f7f67` loads its header, so the face-pointer hook is not required for the title. The `ff` run at `0x61aa4800` is 34,816 bytes and can hold the copy; the link strings are written at the start of that run, so the copy needs its own address in the run.

Risk. The patched immediate is in the constructor used by all 96 class-`0x42` keys. A wrong base or a count that does not match the copy changes every generic chooser. The bytes after the stock table are live, so the copy cannot be an append. Placing the copy in the section-10 run is a packaging choice this run does not make.

EVF Auto Switch. Key 0 and `0x61574874` stay as they are. UI `0x7b7` keeps its header and its label id.

## A hook on the title read

Cost. At `0x611f7f67` or `0x611f7f6a`, when the parent halfword at +`0x54` is `0x3d70`, replace D0 with the private header (`0x60322880` in the current layout). A2 stays on the stock face record, so the following load at `0x611f7f6d` is undisturbed. The private header is already eight bytes of the donor's shape with the id at +2. This is one scoped store, the same size of change as the hook already installed at `0x611f7f42`.

Risk. The scope has to be the parent UI. A hook on `0x611c7856` that fires whenever A2 is `0x61574874` also runs for UI `0x7b7`, because that chooser reads the same record. A GetString hook on id `0x0cac` is wider still: the painter at `0x610e1cad` is shared, and the id is also the text id on the UI `0x7b7` records at `0x6151b280` and `0x6157a714`, plus the other kind-4 copies of `0x0cac` in the image (`static-face.txt`, 33 such records). The link row's own label is `0x12f0`, so that label would stay; the EVF label would not.

EVF Auto Switch. A hook gated on UI `0x3d70` leaves UI `0x7b7` on `0x61574874`. An unscoped replacement of `0x0cac`, or a rewrite of the eight bytes at `0x61574874`, changes the EVF chooser title. A GetString replacement of `0x0cac` also changes the EVF label.

## A different donor face key

Cost. The binding's face key becomes some other table key. `0x611f7f67` then loads that key's header, and the link chooser shows that header's string. The existing hook can still put the Off/On list and the owner's help on the private face, so the faces and the help need not follow the donor. The title does follow the donor until the donor's +4 record is rewritten or the load is hooked.

Risk. Each of the 96 keys already has a class-`0x42` user. Rewriting that key's header changes those choosers. Leaving the header stock shows the donor's title rather than the owner's label. Key 0 is the case already in front of us: its header is `EVF Auto Switch`, and its class-`0x42` user is UI `0x7b7`.

EVF Auto Switch. Choosing a key other than 0, and leaving `0x61574874` alone, leaves the EVF chooser on its stock header. Choosing key 0, or rewriting `0x61574874`, or answering `GetString(0x0cac)` for every caller, changes it.

## Conclusion

The title is one kind-4 record, found by face key 0, and the installed face-pointer hook does not feed it. A private key needs a relocated table because the 96 records are full and the next bytes are live. A hook on the store at `0x611f7f6a`, gated by UI `0x3d70`, uses the private header that run 01 already built. A different donor key moves the title onto that key's header and, if the header is rewritten, onto that key's choosers. This note does not choose among them.
