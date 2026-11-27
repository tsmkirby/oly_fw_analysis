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

`INFERRED` The C1 relation as written is not a valid witness on the stock firmware. It expects Recall to read back the live value 5. The stock firmware reads back 2. The AF-ON hook is not the cause: this session did not install it.
