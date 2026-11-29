# T15 run 11 decision (Opus)

**COMPLETE, pending Sol's run review.** Run 11 (`run-20261129-113702`, Grok, v28, freeze `35040149…e93c`, tags `t15r11-*`) ran
the seven `launch_v28` processes in order. Each exited 0 with `ok:true`, `valid:true`, `mode:real` and no problems.
The run was clean (`workspace_unchanged=True`, `inputs_unchanged=True`).

**What it shows** (`OBSERVED-EMU`, Grok's report).
- **Identity.**
  - 1,132 of 1,132 operations, and 3,223 relations with 0 failed.
  - All 12 persistence session checks passed, as did the four refresh records.
  - The identity is sealed (`identity.json`, sha256 `6ab8589a…7632`).
- **The run-4 regression** ran for the first time and passed: 436 rows, no problems. The nine accepted sessions
  reproduce the accepted T13d run-4 identity.
- **The art comparison** (`p-art` against `p-art-k1`) passed at every step: named cells and frame hash. The BOUNDARY
  is recorded as the owner decided: `namedChanged: false`, `values: [[3200,3200,3200]]`. The stock route never
  changes the named cells.
- **The six reproductions**, all against the sealed identity, with 0 failed relations:
  - proof: 324 ops / 1,096 relations;
  - display-a and display-b: 30 / 208 each;
  - display-k2: 29 / 199;
  - display-k1: 23 / 151;
  - persist: 843 / 1,875.

**What this establishes, on the emulator only.**
- **The AF-ON profile's persistence behaves like stock**, through the whole lifecycle:
  - store, menu save, and reopen in both banks;
  - reset (the profile is kept, as stock keeps `0x5b82`);
  - C1 assign and recall;
  - corruption (the record decodes as no profile, with the All fallback);
  - the art-filter screens;
  - the byte comparison of saved stores with the K2 control.
- Every result reproduces.
- **The limits** (in `decision-owner-art.md` and `decision-code-v28.md`):
  - the type-3 cursor editors were never entered;
  - writes between samples are not seen;
  - the cells are sampled only on this route.

**Next.** Sol's run review (round 21). If it is accepted, T15 closes. The open items in PROJECT-STATE (C2–C4,
settings, backups, packaging, the cursor-editor boundary) then become the next owner-visible step.
