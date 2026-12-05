# Research gaps

External work does not answer the questions below. Uninspected branches are listed after them. Every Sol correction whose source is in this workspace was applied. None of the four additions named in the X5 brief had an unavailable source.

## Questions the external record leaves open on E147 firmware 1.1

1. **Section 10.** No external measurement loads the gap below `0x61aad000`, names its DMA or CPU 2 readers, measures the region-register effect of moving `0x60045ecb`, or shows updater acceptance of that package. camera-stuff and Caduceus measured section 6 on one OM-3 (X4-D07, X1-D02). That is not a section-10 pass.
2. **Unloaded-gap RAM.** On that same OM-3, RAM in unloaded sections 2–9 did not hold the file’s `0xff`, and a second boot’s section-2 sum differed (X4-D07). The source of those contents, and any later DMA or CPU effect, is unknown. Section 10 was not sampled. The notebook cautions about data at `0x61aad000`.
3. **E148 coherency on E147.** OMKit’s cache line, uncached alias, and CPU 0 lock are E148 observations (X4-D03). Whether E147 has the same protection window, the same line size, or the same cross-CPU residual is an E147 verification question. The 4 KB margin quoted from other bodies is a heuristic, not an E147 constraint. The E148 image-store reset is a hypothesis to check if an E147 probe writes the loaded image; it is not established here.
4. **Section readiness.** Sibling bodies have faulted when a hook entered a section that was not ready (X3-D04). That is a question to test on E147, not an implementation requirement copied from the E-M5 III.
5. **Chooser title.** External string hooks and picture-mode title records are other menus. The completed T37 run’s title path is still awaiting review. Face key 0 and string id `0x0cac` are the stock title, and they are not the same field.
6. **AF-ON behaviour.** No inspected source implements quick move, the position link, the Position Link row and title, codec v4, portrait bank selection, or the hold-mode producer. The absence claim covers the files those scopes searched. It is not a repository-wide proof, and it is not a reason to stop if a later pin adds a feature under another name.
7. **Portrait banks.** T34 measured selection with the bypass at zero. Bypass-on and the change bank remain open. No external file names `0x2c` / `0x3b69`.
8. **Hold-mode side effects.** The producer fix is already built. Subject Detect and C-AF side effects are v29 R12 acceptance. No external note describes the E147 argument word or the sendEvent wrapper.
9. **Cursor editors 2017 / 2031 / 2034.** No external project models those ids or a shooting-screen write to `0x5b82`. The T27b boundary stays with the owner. Upstream touch does not close it.
10. **Recovery of a failed E147 boot.** Ax72864 records one successful feature-pack install and a stock-restore tree (X5-A03). It does not record recovery from a failed boot, and it is not our section-10 package. OM-5 II card restores (X2-D02, X4-D04) are other images. iKenndac’s firsthand success is an unnamed stock-update body (X2-D16).
11. **Settings tail versus `0x5b82`.** Caduceus’s `OM3U` block, nsud’s store-50 tail, and EPM2Mod’s EEROM-bank tail are other slots. Reset and C1 behaviour of the OM-3 tail was not traced. Q7 stays (a).
12. **Native budget.** Fishcu’s three loaded suffixes are too small for the AF-ON payload as T22 and T23 drew it, and those tasks did not finish the budget or rule out every layout. The suffixes are not a placement decision.
13. **Upstream OM-Emu versus the two local trees.** Retiring the T27 r2 touch patch needs a static comparison against both trees under `ref/tooling/`, including the icon-rectangle assertion, Windows path handling, and carried local changes. This workspace has no `om-emu/` checkout. Head `test_touch.mjs` checks a whole-frame change. r2 also asserts a change inside the icon rectangle. The touch-enable commit’s E4 results are the upstream report.

## Uninspected branches and sources

| Item | Why it is still open |
|---|---|
| camera-stuff `sdload/v0.25.1` | Not checked out. `FORK.md` names `a71bd6b`. The gap measurement used here is on `main` |
| RemeraLl1 `develop/volunteer-builder-20261112` at `51f6dd0` | Named from the main pin. The branch tree is not in the checkout. Physical installation remains open |
| buburun `feature/look-sets` `dc7bc04` and `feature/video-h265-bitrate` `5bdbd26` | forks.txt only |
| Caduceus aperture-ring and focus-stack patch bodies | Tip messages only |
| Caduceus `research/NOTES.md` on main, end to end | X1 did not read it through. The GX4 counter transcriptions and the gap sums used here are the camera-stuff notebook and the passages X4 checked, which are the same observation as upstream, not a second camera |
| xulfr E148 branches on the fishcu remote other than `f77364b` | Tip-only. Do not treat them as absorbed into `dcb9f26` |
| E-PL9, E-P7 minimum-shutter, and several fork “user tested” notes | Release labels or relayed sentences, not logs re-read here |
| om-c binaries and patch engines | The git pin is two READMEs. The JSON is release text. No mechanism |
| kred V22 patcher binaries | Not a git tree. Fishcu’s write-up is the record |
| ghidra-mn103 decode and decompile counts | Maintainer-reported. The checked differential file is the bounded 4,250 / 239 result only |
| Language-project raw emulator logs | `docs/validation.md` describes them. Harnesses are absent from the export |

## Corrections whose sources were available

| Correction | Source checked in this consolidation |
|---|---|
| E-P7 first-half-press loader and plugin ABI | `cakelesscoder/caduceus-ep7` `docs/PLUGINS.md` at `1bda928` |
| EPM2Mod settings-bank save and card-free reload | `cfu288/EPM2Mod` `experiments/2026-11-17-card-looks/design.md` §9.2.2 at `6e5ade9` |
| Same-build E147 install | fishcu fork diff for `3896683756447dbd6e1700021fb94e8c99c88704` |
| RoyKittrell stock PTP packets | fishcu fork diff for `fc339d306f74ee4bca38b82e1ea49e09d77cd012` |
| Six E148 key/value dispatch tables | `OM5II-PICTURE-MODE-ROWS-2026-11-19.md` line 45 |
| Masked readiness and first-byte-last scope | OMKit `stub.s` (`and 0x3ff` then `cmp 0x3ff`) and `drv.c` `drv_code_jump` |
| fenykl store order | `sdk/arch/em10ii/hooks.c` `put`, ascending index |
| Publication fingerprints | `data/publication-validation.json` (nine files; 41/41 with stock; 39 pass and 2 skip without stock) |
| Differential count | `validation/difftest/result-sim-vs-ghidra.txt`: 4,677 tests, 188 skipped, 4,250 agree, 239 differ |

No required correction was blocked by a missing source.
