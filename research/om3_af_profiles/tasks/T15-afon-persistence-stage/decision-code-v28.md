# T15 code decision (Opus): v28

**ACCEPT-CODE** (`run-20261129-112457-review`, gpt-6.2-sol, model verified, round 20). No required corrections.

**What Sol confirmed.**
- **The run-10 diagnosis.** The only failure was the unchanged named cells in the stock `p-art-k1` trace. `artOps`
  never opens a type-3 cursor editor, and the screenshots confirm the route. Every per-step candidate comparison
  passed. The 34 candidate PNGs equal the 34 control PNGs byte for byte.
- **`relations_t15_v10`.** Only `judgeArt` changes, as the owner authorized. `art-boundary` always passes and records
  `namedChanged` and the values. Trace presence, equal length, and per-step named-cell and frame-hash equality are
  still enforced. The three-integer check rejects matching `null` reads.
- **`exec_v22`.** Only the import changes, plus the `boundaries` row field.
- **The rest.**
  - The cascade and the module policy. The plan, gate, adapters, hook, codec and read grants are unchanged.
  - The tests: 137/137 in both records.
  - The fake launches (+1 relation each in identity and persist), the refused real launch, and every hash.
  - The run-11 brief: exactly seven `launch_v28` commands, `t15r11-*`, this freeze, and the boundary values asked
    for verbatim.
- **The safety statement**, for the stated emulator boundary. The record and its CRC use only the 13 unnamed words,
  and the store guard compares all three named words. What the native type-3 editors write stays open. General
  ownership of the unnamed cells remains under T2b and PROJECT-STATE Q7.

**Corrections to `decision-run10.md`** (Sol §5). The decision is not edited; this records them.
- The navigation starts at Pop Art I (`pak-art-creative`). `pak-art-main0` is ART 1 II after the first dial step.
- ART 6 III is labelled **Pin Hole III** on the selector (`pak-art-main9`), not Toy Photo III. The target cursor is
  UI id 2017, `MODE_COLORTONE_TOY_PHOTO_TYPE3_CURSOR` (T2 verdict). The conclusion stands: the route never opened that
  editor.

**Sol's alternative explanations, recorded as limits.** The run samples the named cells after each step, so writes
in between are not seen. Entering the three native cursor editors was never done. The matched art traces cover only
the screens and cells sampled on this route.

**Optional improvements (deferred, not needed for run 11).**
- **Harden `judgeArt` for malformed direct inputs:** explicit index checks for sparse arrays, and an omitted `named`
  property before serialization. Both adapters produce dense arrays or `null` (Sol), and both are handled.
- **Rename the `screenshot sha256` relation text** to `frame SHA-256` in a future relations version. Reports already
  say "frame hash".

**Run 11 is approved.** It is the seven `launch_v28` processes in `brief.md` (run-only stage, run 11), with tags
`t15r11-*` and freeze `35040149ebb0c8676830b8a03b5b8c6a0dbd59282797b3e5389169e146f1e93c`.
