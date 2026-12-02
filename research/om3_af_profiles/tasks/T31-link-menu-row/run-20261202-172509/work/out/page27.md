# Q2. Room on page 27

## What the candidate session showed

OBSERVED-EMU, session 01, one start. Candidate image, T8 overlay unchanged, `installCombined` from `afon_hooks_v14.mjs` unchanged. Screenshot `work/out/screens/page27-01-page27.png` (frame sha256 `7ae0402c7b5a9b636c01055d5195139f8cbf4acb3d96ec52b9f109d90154fb5f`).

After bring-up, lever, and the S-AF focus calls, the page-27 entry was read before any menu key (`01-stdout.txt`, step `page-struct`; `page27-obs.json`):

- pointer `0x6031E930`, count 3
- source pointer `0x6031E928`, count 3, ids `0x086A`, `0x086B`, `0x3D6F`
- row 0 `0x6031E930` id `0x086A` kind 12 label `0x06B1` options `0x6158BA04` count 2
- row 1 `0x6031E954` id `0x086B` kind 12 label `0x282C` options `0x6158BA04` count 2
- row 2 `0x6031E978` id `0x3D6F` kind 4 label `0x0DD2` options `0x6158BA1C` count 10

The opened page's extracted texts were `@A040@AF Target Mode`, `@A066@ Priority`, `@A066@ Priority`, and the title `@A02C@@A065@AF Button` (step `page27-shot`). The PNG shows the title AF Button, a highlighted top row "Priority" with a subject icon, a second row marked AF-ON and "Priority", and a third row "AF Target Mode" with the All glyph. Under the third row the frame is empty black down to the MENU/OK footer. All three rows are on the one screen. The text list has no fourth row.

The shot's highlight is the top Priority row. Four Downs then produced `@A066@ Priority`, `@A040@AF Target Mode`, `@A066@ Priority`, `@A066@ Priority` (step `page27-downs`). The extractor uses the same string for both Priority rows, so the log does not name which Priority row is highlighted. The PNG distinguishes them, and the sequence matches the RAM order `0x086A`, `0x086B`, `0x3D6F` if the cursor started on index 0 and wrapped from index 2 back to index 0. That wrap is the reading that fits. It is not a separate measurement of a stop, and the four later positions were not screenshotted.

## Stock page, and the count field

STATIC. Page table `0x6158EE8C`, 66 entries, stride 20. Page 27 is index 31 at `0x6158F0F8`: id `0x1B`, rows `0x6158DC44`, count 2, state `0x6158AF98`, viewer `0x6158B0B0`. Raw `1b00000044dc58610200000098af5861b0b05861` (`static-scan.txt` lines 242–253).

Stock rows: `0x6158DC44` id `0x086A` kind 12 label `0x06B1` options `0x6158BA04` count 2; `0x6158DC68` id `0x086B` kind 12 label `0x282C`, same options (`static-scan.txt` lines 251–252).

The constructor `FUN_61203696` walks at most `0x42` pages and matches the page id (`61203696.c` lines 32–45). The count it uses is that entry's own count field. There is no second cap in this function. An image-wide search for another stored copy of "page 27's count is 2" was not done.

Row-count histogram of the 66 pages: 2×25, 3×16, 4×17, 5×7, 24×1. Maximum 24. Page 41, entry `0x6158F210`, count 24, uses the same viewer `0x6158B0B0` (`static-scan.txt` lines 242–249).

## Could a fourth row be added, after AF Target Mode?

The relocated array cannot grow in place. It ends at `0x6031E99C`. The next 4 bytes are stock `FF` and are not in the overlay, and the descriptor starts at `0x6031E9A0` (`static-scan.txt` lines 218 and 239). A 36-byte row does not fit there. The source list is three ids plus a zero pad in the same 8 bytes (`6a086b086f3d0000`, line 214), so a fourth id does not fit there either without moving the list.

INFERRED from the observations above. A fourth row is another index in this page's own array, after index 2, which is the AF Target Mode row. The constructor draws whatever count this entry holds. This screen already shows three rows and empty space under them, so the window is not full at three. Page 41 shows the same viewer is given a count of 24, which cannot all be on the window this screenshot shows, so a long page is a window over the list. This session did not open page 41 and did not add a fourth row, so the scroll step itself was not observed. Where the bytes would go is in `link-row.md`.
