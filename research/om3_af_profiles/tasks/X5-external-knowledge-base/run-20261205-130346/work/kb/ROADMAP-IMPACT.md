# Roadmap impact

Dispositions use the owner’s list: continue; shorten; replace the approach; adapt an external implementation; targeted verification only; close as externally established; defer. External E-levels are not our acceptance status. No open item is closed, shortened, or replaced.

The raw X1–X3 verbs are what those runs wrote. The accepted review corrections govern. X4’s recommendation is judged against that corrected baseline, not against the raw verbs.

## T30 v29 harness

| Stage | Verb |
|---|---|
| X1 raw | continue |
| X2 raw | continue |
| X3 raw | continue |
| Accepted corrections | unchanged. X1 must not shorten the harness. No external session covers R1–R14 |
| X4 | continue. No verb change |
| **X5** | **continue** |

Evidence: X1-D09, narrowed to the AF-ON feature search, plus X2-D17, X3-D11, X4-D12, each scoped to the files searched. R1–R14 in `ref/tasks/T30-v29-harness/v29/PLAN.md` were re-read in this correction round and have no external counterpart. R12 remains the T33 side-effect session. Sol X1 §8.1, X2 §8.3, X3 §8.3, X4 §8.4.

## Chooser title (T37)

| Stage | Verb |
|---|---|
| X1 raw | shorten, to the id passed to `GetString` |
| X2 raw | continue |
| X3 raw | continue |
| Accepted corrections | **continue with review of the completed run** `run-20261205-093617`. The run already records the donor record, the chooser’s title-pointer store, and `GetString(0x0cac)`. Face key **0** and string id **`0x0cac`** (`EVF Auto Switch`) are distinguished. The title options in `options.md` stay open: a private face key, a hook on the title read gated by UI `0x3d70`, or a different donor face key. None is chosen. Keep the stock EVF chooser regression: an unscoped rewrite of `0x61574874` or of `GetString(0x0cac)` changes that chooser. Caduceus supplies no further basis for shortening |
| X4 raw | continue, and it conflated the key with the string id |
| X4 accepted | route T37 to review of that run, using face key 0 and string id `0x0cac` |
| **X5** | **continue with review of the completed run.** The three title options stay open. Keep the EVF regression. Do not shorten. Do not start a second string system |

Evidence: T37 `work/result.md` §§6–8 and `work/out/options.md`, read in this correction round. X1-D01 reclassified **ARCHITECTURALLY RELEVANT** for the chooser (Sol X1 §8.1). Cross-ref X2-D03, X4-D05, X4-D08, X4-D10. Sol X2 §8.3, X3 §8.3, X4 §8.4. X5 review §8.3.

## Section-10 packaging (T26)

| Stage | Verb |
|---|---|
| X1 raw | continue. Section-6 probes are prior art only |
| X2 raw | continue, and it attached a 4 KB margin and treated the E148 image-store reset as a constraint to carry |
| X3 raw | continue, and it treated the sibling ready-bit check as an E147 implementation requirement |
| Accepted corrections | continue. Keep section 10 as the leading route. The 4 KB margin is an other-body heuristic. E147 image-store behaviour is a verification question, not an E148 constraint. Section readiness is an E147 verification question. Preserve T26’s existing E147 section-6 and updater precedent and the open checks (DMA, CPU 2, region effect, updater pre-check). Cite the existing E147 reset precedent: the reset head copies 4 KiB from `0x51a8c000` to `0xa1aad000` and on to `0x50002000` (T26 Established). Ax72864 is a different package |
| X4 | continue. OMKit is not a replacement route. Cache rules are E148 evidence and E147 questions. The OM-3 GX1/GX2 section-6 loads are not a section-10 pass. GX4 is a later section-6 probe and is not a pass either |
| **X5** | **continue.** Design the probe offline. Keep the reset-head bound. Do not switch the payload to section 6, to a card loader, or to the three fishcu suffixes |

Evidence: T26 decision, read in this correction round. X1-D02 (transfer **ARCHITECTURALLY RELEVANT**, Sol X1 §8.1), with GX1, GX2, and GX4 separated. X2-D05, X2-D07 (placement **ARCHITECTURALLY RELEVANT**, E3 kept for the modeled V22 loads, Sol X2 §8.2), X4-D01–D04, X4-D07, X5-A03. Our leading route remains the immediate at `0x60045ecb` into the gap below `0x61aad000`. That sentence is `INFERRED` from the T26 decision. This consolidation did not re-decode the image. X5 review §8.3.

## Cursor-editor gate (T27b)

| Stage | Verb |
|---|---|
| X1 raw | targeted verification only, if the harness pin moves |
| X2 raw | defer. T27b closed; boundary stays with the owner |
| X3 raw | continue |
| Accepted corrections | X1 overstated what a pin-move regression would settle. Keep the boundary and the watch-window limits. Claims end at the last collected watch sample. Seven sessions faulted without a final drain, and in a completed session the final frame capture can advance execution after the watch is collected. A pin-move check can cover the routes T27b already exercised. It does not close the gate. X3’s “continue” is not permission to explore the emulator again. r2 retirement is conditional on a static comparison of both local trees under `ref/tooling/` |
| X4 | defer. No file mentions editors 2017, 2031, or 2034 |
| **X5** | **defer** to the owner gate, together with the packaging result. Do not reopen emulator exploration. Editor entry stays unverified, and own-index-only behaviour stays unobserved, for UI 2017, 2031, and 2034 |

Evidence: T27b decision §§Established and Sol’s correction 3, read in this correction round. X1-D08, Sol X1 §8.2, X2 §8.3, X3 §8.3, X4 §8.4. X5 review §8.3.

## Hardware stage

| Stage | Verb |
|---|---|
| X1 raw | targeted verification only |
| X2 raw | continue. External camera time does not move the NO-GO |
| X3 raw | continue |
| Accepted corrections | The X1 verb overstated what external reports settle. Preserve the NO-GO. Owner approval still governs any flash. Ax72864 is a same-build install of a different package, with the limits in X5-A03 |
| X4 | continue. OMKit restore, the section-6 notebook, the resource-only E148 update, and the db-firmware 0.4.4 note are practice, not proof |
| **X5** | **continue** as an offline probe design and a stock-restore plan, then an owner decision. Not “targeted verification only” and not “close as externally established” |

Evidence: X5-A03 (one body, feature pack `1275b0a3…`, 2026-11-04, operator report; HSL package untested on the body; failed-boot recovery untested), X4-D07 (section 6, one OM-3, 2026-11-07), X2-D02 and X4-D04 (E148 restores), X2-D16 (unnamed stock body). Sol X2 §8.1 and §8.3.

## Hold-mode producer side effects (T33)

| Stage | Verb |
|---|---|
| X1 raw | continue |
| X2 raw | continue. Option 1 is already in the T30 dev build |
| X3 raw | continue |
| Accepted corrections | Do not reopen or shorten the built producer fix. The open work is v29 acceptance of the skipped side effects under Subject Detect and C-AF (R12) |
| X4 | continue. The db-firmware hold, the E-P7 half-press, and OMKit’s OK-held skip are other controls |
| **X5** | **continue**, as v29 R12 acceptance. The implementation stays |

Evidence: T33 decision “Option 1, built”, read in this correction round, and v29 `PLAN.md` R12. X1-D04, X1-D07, X2-D15, X4-D09, X4-D11. Sol X1 §8.2, X3 §8.3, X4 §8.4.

## Portrait bypass

| Stage | Verb |
|---|---|
| X1 raw | continue |
| X2 raw | continue |
| X3 raw | continue |
| Accepted corrections | unchanged. T34 already measures portrait bank selection with the bypass at zero. Bypass-on and the change bank stay open |
| X4 | continue |
| **X5** | **continue** inside the v29 harness (R4). Not externally established |

Evidence: X1-D09, X2-D17, X3-D11, X4-D09, X4-D12. Sol X3 §8.3.

## What does not change a disposition

- Upstream E147 touch (X1-D08) is a harness-pin question, conditional on the local-tree comparison. It does not retire r2 and it does not close T27b.
- Fishcu’s V22 placement (X2-D07) does not replace section 10.
- OMKit (X4-D01) does not replace section 10.
- No item is “adapt an external implementation” or “close as externally established”.
