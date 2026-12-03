# T35 review brief (Codex Sol, read-only)

Two parts, judged separately.

**A. Code review of the consolidated dev build** (`ref/tasks/T35-v29-dev-consolidation/bundle/`; the three diffs
against the sealed run-11 `afon_hooks_v14.mjs`, `session_v5.mjs` and `codec_v3.mjs`; the drivers). Judge it against
the T29–T34 decisions and the T30 README.

1. **Quick move.**
   - The claim rule: presses only, at `0x61081e41`/`0x61081e59`, while the owner byte is 2 and MODE is not 1;
     releases always pass to stock.
   - The skip of `FUN_610b43f9` at `0x610a2553` for held arrow presses.
   - The settle-time move: `refresh()`, `bank()`, the step of the moved zone, the preset ring bound, the grid edge.
   - Republication through `applyWriter`, and persistence through `storeOwed`.
   Name any wrong or missing case.
2. **The link.**
   - Codec v4: the bit under the CRC, v3 records accepted with link false.
   - Load, store, `getLink`/`setLink`, and no store without a valid profile.
   - `afonPos` for the writer and the display.
   - The linked move (`0x88b2`/`0x5962`, and the working copy `0x8b54[1338]` noted as open).
3. **The row.** The `session_v6dev` additions: the 328-byte layout, the pointer and count writes, the binding record
   (editor `0x20A`, +12 `0x42`, face key 0), the hash node, the value hooks for `0x3D70` through
   `globalThis.__afonApi`, and the face hook. Do they match T31/T32? Do they leave `0x3D6F` and every stock row
   unchanged?
4. **Dev-only constructs.** Identify those that must not reach the sealed harness or a native design: environment
   switches, `globalThis`, `forgetLinkForTest`, placeholder label and help.

**B. The run.**
1. **Rules.** The copied files match `SHA256SUMS`; the run list is exactly as briefed, each with four raw files;
   nothing outside `work` changed.
2. **Hashes.** Recompute the manifest.
3. **Reproduction.** Every comparison in questions 1–4 follows from the records, and every difference is listed.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT, for A and for B.
