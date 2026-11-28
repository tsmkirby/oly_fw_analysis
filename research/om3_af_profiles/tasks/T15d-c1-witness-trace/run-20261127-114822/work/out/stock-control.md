# Stock control (question 4)

Session `04`, `node26 work/scripts/trace.mjs stock`, exit 0, `ok: true`. Fresh boot. `hooks: false`, overlay null, image `stock`, help off, row labels off, clock `1764000000`, `OM_EMU_NVRAM=off`, model E147. The operation list is `c1Ops` rebuilt in `work/scripts/trace.mjs` and checked equal to `plan_v7.mjs` `p-a-open` ops with those ids (dry `00`, exit 0). The id prefix is `k2c`, so the C1 ops are `k2c-c1-*`. Setter and getter observers are passthrough (`layer setter observe getter observe` in `work/out/cmd/04-stdout.txt`). No hook answer is changed because no hook is installed.

This is the stock firmware image. Harness `p-k2-save` is `hooks: false` but still the candidate image. The control here has neither the hook nor the candidate overlay.

## Recalled value

`OBSERVED-EMU` The recalled live value is 2.

- `k2c-c1-v1` writes live `0x99a1[0]` from 2 to 5. Working copy `[163]` stays 2, `[240]` stays 2, `[1338]` `[1646]` `[1648]` stay 526. Getter reads 5 (`ops.jsonl` line 14).
- `k2c-c1-assign-ok` walks row `Set`, highlight `Assign`, same C1 texts. Live stays 5. The getter load `0x60063a58` reads working-copy index 163 as 2 (`hits.jsonl` line 6). Cells and the `0x5b82` profile and the `0xff` mirror are unchanged (`ops.jsonl` line 22).
- `k2c-c1-v2` writes the live byte from 5 to 10. The working copy stays 2 (`ops.jsonl` line 24).
- `k2c-c1-recall-ok` walks row `Yes`, highlight `Recall`. Setter `0x8b54[163]` is called with 2, return `0x6041987e` (`calls.jsonl` line 13). Setter `0x99a1[0]` is called with 2, return `0x604193c7` (`calls.jsonl` line 20). After the confirm the live byte is 2, the getter reads 2, and the working copy is still 2 / 2 / 526 / 526 / 526 (`ops.jsonl` line 26). Profile cells and mirror are unchanged.

`OBSERVED-EMU` Those return addresses, values, and the live result match session `03` (`work/out/c1-trace.md`). The mode byte is 255 here as well.

`INFERRED` The C1 relation as written, a direct store to live `0x99a1[0]`, is not a valid witness on the stock firmware. It expects Recall to read back the live value 5. The stock firmware reads back 2. The AF-ON hook is not the cause: this session did not install it. The working-copy trial is session 06.

## Stock witness (correction session 06)

Session `06`, `node26 work/scripts/correct.mjs stock-witness`. The launching shell reported `$LASTEXITCODE=0`, recorded in `work/out/cmd/06-exit.txt`. The script wrote `0` to `work/out/cmd/06-script-exit.txt` and then called `process.exit`. `hooks: false`, overlay null, image `stock`, clock `1764000000`, `OM_EMU_NVRAM=off`, model E147, fresh boot, no AF-ON hook. Setter and getter observers are passthrough (`layer setter observe getter observe`). `runZone` finished with `ok: true` (`work/out/cmd/06-stdout.txt` last line). That flag means the session ran to the end. This script does not run the executor's persistence-relation judge.

The menu steps use the same delivery fields as `p-a-open`'s C1 navigation (dry `00d` compared the eleven navigation ops). The witness writes use setter key `0x8b54`, index 163. A is 5 and B is 10, the two zone-domain values from `C1_WITNESS`, both different from the stock 2. Detail ops logged every setter and getter entry. `work/out/stock-witness/summary.json` records `callDrop: 0` and `hitDrop: 0`. Steps 3–5 are `k2w-b`, `k2w-b-read`, `k2w-recall`, `k2w-recall-ok`, and `k2w-final`: 53, 52, 430, 21872, and 52 calls in `calls.jsonl`. The watched ranges are the live byte, `0x8b54[163]`, `0x8b64[163]` at `0x62954dc0`, and `0x85d4[4675]` at `0x629258dc`, each with its alias, kind 3 (read and write). The witness rows below are `work/out/stock-witness/witness.jsonl`.

`OBSERVED-EMU` Step 1. Setter key `0x8b54` index 163 value 5, return `0xa2100007` (line 1). The width-4 path stores 5 at `0x629529b0` and `0xa29529b0` (lines 3–4, pc `0x60063519` and `0x6006351b`). The getter reads 5 (line 5). The live byte stays 2 (line 7; `points.json` `afterA.getterLive` 2). Both slot dwords stay 2.

`OBSERVED-EMU` Step 2. `k2w-assign-ok` walks row `Set`, highlight `Assign`, the same C1 text list (`points.json` `assign.texts`). The getter reads `0x8b54[163]` as 5, return `0x6041a202` (line 13), through load `0x60063a58`. Setter key `0x85d4` index 4675 value 5, return `0x60419776` (line 17), stores 5 over 2 at `0x629258dc` and the alias (lines 19–20). Setter key `0x8b64` index 163 is entered with value 5, return `0x60419831` (line 15). The dword at `0x62954dc0` stays 2 (`points.json` `assign.after.slot8b64`). After Assign the working copy is still 5 and the live byte is still 2.

`OBSERVED-EMU` Step 3. Setter key `0x8b54` index 163 value 10, return `0xa2100007` (line 30). The compare at `0x60063511` sees 5 and the store at `0x60063519` writes 10 (lines 32–33). The getter reads 10 (line 34 and `k2w-b-read` line 38). The live byte stays 2 (line 40). `0x629258dc` stays 5 and `0x62954dc0` stays 2 (`points.json` `afterB`).

`OBSERVED-EMU` Step 4. `k2w-recall-ok` walks row `Yes`, highlight `Recall`. The getter reads `0x85d4[4675]` while that dword is 5, return `0x6041a202` (line 46), and the watch reads 5 at `0x629258dc`, pc `0x60063a58` (line 47). Setter key `0x8b54` index 163 value 5, return `0x6041987e` (line 51). The working copy holds 10, so the store writes 5 at `0x629529b0` and the alias (lines 53–54). Setter key `0x99a1` index 0 value 5, return `0x604193c7` (line 59). The byte path reads the old live value 2 at `0x60063546` and stores 5 at `0x6295946c` and `0xa295946c` (lines 61–62, pc `0x6006354e` and `0x60063550`). Setter key `0x8b64` index 163 is entered with 5 (line 48) and `0x62954dc0` stays 2.

`OBSERVED-EMU` Step 5. `k2w-final` getter `0x8b54[163]` reads 5 and getter `0x99a1[0]` reads 5 (lines 67 and 69). The raw working-copy dword is 5 and the live byte is 5 (`points.json` `final`). `0x629258dc` is 5. `0x62954dc0` is 2. The mode byte is 255. The fresh `0x5b82` cells stay `[0,0,0,0,0,3200,0,0,0,0,0,0,3200,3200,0,0]` and the 71-byte mirror stays `0xff` (`points.json` `final.cells5b82` and `final.mirror`). The working-copy index 240 dword, which was 2 before Recall, is 5 after Recall (`points.json` `recall.before.cells` and `recall.after.cells`). The setter entries recorded for index 240 during `k2w-recall-ok` carry value 2 (`calls.jsonl` lines 13769 and 22914).

`OBSERVED-EMU` A is restored. The working copy is 5 after Recall, after it had been changed to 10. The live key holds 5. The value 5 that comes back is the value stored at `0x629258dc` during Assign. The `0x8b64[163]` dword at `0x62954dc0` stayed 2 through Assign and Recall in this stock run. Session 05, on the candidate image with a planted 7, did store 7 at that address (`work/out/c1-trace.md`).

`INFERRED` On this stock boot, setter key `0x8b54` index 163 is a C1 witness: Assign saves the working-copy value, and Recall writes that saved value back into the working copy and into the live key. A direct poke of live `0x99a1[0]` is a different path, and session 04 shows that path coming back as 2.
