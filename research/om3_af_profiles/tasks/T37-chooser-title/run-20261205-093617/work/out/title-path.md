# Title path

Labels: `STATIC`, `OBSERVED-EMU`, `INFERRED`.

The Position Link chooser title is the eight-byte kind-4 record at `0x61574874`. Its string id is `0x0cac`. The constructor copies that record's address out of the stock face-key 0 record. The face-pointer hook, which replaces the record used for the Off/On faces and the help, runs earlier and leaves this copy on the stock record.

## The record

`STATIC`. Face key 0 is record 0 of the face table, at `0x6037bedc`. The word at +4 is `0x61574874`. The eight bytes there are `04 00 ac 0c 70 48 57 61`: kind `u16` 4, string id `u16` `0x0cac`, extra `u32` `0x61574870`. English id `0x0cac` is `EVF Auto Switch`. The face list at +`0xc` is `0x61574b44` (value 1 = `0x00c6` On, value 0 = `0x05b4` Off). The help list at +`0x10` is `0x61575c50` (the eye-sensor pair `0x063d` / `0x0cb0`). `work/out/static-face.txt` lines 9–10, 22, 57–62, and 317.

The same array continues as further eight-byte records. The id halfwords at +8, +`0x10`, +`0x18`, +`0x20`, and +`0x28` are `0x122c`, `0x122d`, `0x0b2f`, `0x0b30`, and `0x12da` (`static-face.txt` lines 32–55). The scan that prints every face whose +4 target is kind 4 with id `0x0cac` prints only key 0 (line 22). The u16 `0x0cac` occurs 332 times. Thirty-three of the listed sites have preceding halfword 4, which is the kind-4 record shape; the id halfword of `0x61574874` is one of them (line 79, address `0x61574876`).

## How the record is found

By face key. The key is the binding word at +`0x10` (`T32` decision). The link row writes that word as 0. `FUN_611f7f01` copies the halfword at the key object +4 into the chooser at +`0x994`, then walks `0x6037bedc`.

`STATIC`, `work/out/listings/611f7f01.txt`:

- `0x611f7f35` `add 0x6037bedc,A2` forms the record address. That immediate occurs once in the image (`static-face.txt` lines 16–18).
- `0x611f7f3b` `movhu (A2),D0` reads the key, and `0x611f7f3d` compares it with the searched key.
- On a match, `0x611f7f40` `mov A2,(A0)` stores the record at the chooser +`0xdb8`. The installed hook is the next instruction, `0x611f7f42` `bra 0x611f7f4a`. It overwrites the stored pointer. A2 is left on the stock record.
- `0x611f7f67` `mov (0x4,A2),D0` loads the title pointer from that stock record.
- `0x611f7f6a` `mov D0,(0x4,A1)` stores it at the chooser +`0x28`. A1 was set to the chooser +`0x24` at `0x611f7f5a`.

The UI id is what the face-pointer hook tests (parent +`0x54`). It does not select the title pointer. The descriptor supplies the Off/On values. The title pointer is the word at +4 of whichever face record the key matched.

`OBSERVED-EMU`, run 01, one constructor call. At `0x611f7f6a`: A2 = `0x6037bedc`, D0 = `0x61574874`, the word at A2+4 is `0x61574874`, the halfwords at D0 are kind 4 and id `0x0cac`. The chooser is `0x62484550`. Its +`0xdb8` is the private face `0x6032283c`. The parent is `0x624844b0` and the halfword at parent +`0x54` is `0x3d70`. The private face's +4 is `0x60322880`, and the id halfword there is `0x12f0`. `work/out/cmd/01-stdout.txt` line `TITLE-SUMMARY`.

So the private title array was rewritten, and the store that feeds the header still carried the stock record.

## The instruction that reads `0x0cac`

`STATIC`. `FUN_611c782f` (`0x611c782f`) is the label decoder. For kind 4 the id load is:

`0x611c7856` `movhu (0x2,A2),D0`

and `0x611c7859` `movhu D0,(0x4,A3)` stores it at the output +4 (`work/out/listings/611c782f.txt` lines 20–21). A2 is the incoming record. The image-kind load at `0x611c7842` is skipped when the kind is 4.

`OBSERVED-EMU`. At `0x611c7856`, A2 = `0x61574874`, the kind halfword is 4, the halfword at A2+2 is `0x0cac`, and MDR is `0x611c85db`. That return address is the call in `FUN_611c85b5` at `0x611c85d6` (`work/out/listings/611c85b5.txt` line 18).

`FUN_611c85b5` is the first pointer in the table at `0x6037a390` (`work/out/static-extra.txt`). `FUN_611c8567` walks that table and calls each pointer (`0x611c857c` `calls (A1)`, `work/out/listings/611c8567.txt`). Inside `FUN_611c85b5`, `0x611c85cb` `mov (A3),D0` loads the chooser +`0x28` (A3 was advanced from the chooser +`0x24`), `0x611c85d3` moves that pointer to A1, and `0x611c85d6` calls the decoder with the output in D0. The output is the chooser +`0x794`.

## From the id to `GetString`

`STATIC`. `FUN_6128b0fd` switches on the decoded record's kind through the table at `0x615e7d50`. Kind 4 goes to `0x6128b1c9` (`static-extra.txt`). There:

- `0x6128b1d0` `movhu (0x4,A1),D0` reloads the id from the decoded record +4.
- `0x6128b1d3` `call 0x6128ab86` passes that id in D0.

`FUN_6128ab86` calls `FUN_610e1694` at `0x6128ab96` when the id is not 0 (`work/out/listings/6128ab86.txt`). `FUN_610e1694` stores D0 at the widget +`0x82` (`0x610e16a8` `movhu D0,(A1)`, `work/out/listings/610e1694.txt`).

The painter `FUN_610e1bc4` loads it back and calls `GetString`:

- `0x610e1ca9` `movhu (0x82,A0),D0`
- `0x610e1cad` `call 0x610f56a6` (return `0x610e1cb4`)

`work/out/listings/610e1c80.txt` lines 17–19. `FUN_610f56a6` indexes `(&DAT_603794a0)[slot][id]` (`work/out/listings/610f56a6.txt`). This is the same painter call T36 recorded for the row label and the help.

`OBSERVED-EMU`. Two paints at `0x610e1cad`, both with D0 = `0x0cac` and the halfword at widget `0x62bf3ed8` +`0x82` equal to `0x0cac`. Two `GetString` calls for `0x0cac`, both with MDR `0x610e1cb4` and A0 `0x62bf3ed8`. No earlier `0x0cac` call occurred in the session (`titlesBefore` 0). The chooser texts are the owner's help, `EVF Auto Switch`, `Off`, and `On`.

## Chain

1. The link binding's face key is 0. `FUN_611f7f01` matches record `0x6037bedc`.
2. The hook at `0x611f7f42` stores the private face `0x6032283c` at the chooser +`0xdb8`. The Off/On list and the help are read from that record later (`T3h`).
3. `0x611f7f67` loads `0x61574874` from the stock record's +4, using A2, and `0x611f7f6a` stores it at the chooser +`0x28`.
4. `FUN_611c85b5` passes that pointer to `FUN_611c782f`. `0x611c7856` reads `0x0cac` from the record +2.
5. `FUN_6128b0fd`'s kind-4 arm reloads the id from the decoded record and `FUN_610e1694` stores it at the widget +`0x82`.
6. `FUN_610e1bc4` at `0x610e1cad` calls `GetString`. The return address is `0x610e1cb4`. The screen shows `EVF Auto Switch`.

`INFERRED`. Rewriting the private face's +4 changes the record the hook installs at +`0xdb8`. The header is copied from A2 at `0x611f7f67`, so that rewrite does not reach it. That is the T36 result, and run 01 shows both pointers at the same instruction.
