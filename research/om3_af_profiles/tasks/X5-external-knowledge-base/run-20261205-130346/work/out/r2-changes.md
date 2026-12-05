# X5 correction round

Date 2026-12-05. Applies Sol’s review `ref/tasks/X5-external-knowledge-base/run-20261205-124924-review/review.md` §8, items 1–5. Run 1’s eight knowledge-base files were kept and corrected in place. The change log is this file.

## 1. GX1 / GX2 / GX4, and the AF-ON search

X1-D02 and the evidence matrix no longer treat the 2026-11-12 GX4 probe as X4-D07.

| Probe | Date | Build | Reporter | Source |
|---|---|---|---|---|
| GX1 | 2026-11-07 | package prefix `0c936df9…`, GUIDES `f7fe50e0…`, v0.21 LABELS, section-6 end `0x60f4a800` | Caduceus owner, one OM-3 | “Firmware-space probe GX1” in both Caduceus and camera-stuff `research/NOTES.md`. This is X4-D07 |
| GX2 | 2026-11-07 | package prefix `3e154b3c…`, GUIDES `5a73b4bb…`, v0.21, end `0x60f59800` | same owner, same camera | the following GX2 heading in both notebooks. This is X4-D07 |
| GX4 | 2026-11-12 | `v0.28-dev (space 1 + GX4 probe)`, `E1479999.BIN` prefix `6b7ac10f…`, GUIDES `85bb63d0…`, end `0x6103f000` | same owner | Caduceus `research/NOTES.md` lines 2955–2978 only. Not in camera-stuff `47903fd`. Not X4-D07 |

Prefixes are the notebooks’ truncated ids. They were not recomputed.

X1-D09 is narrowed to the AF-ON feature search: quick move, the position link, the Position Link row and title, codec v4, portrait bank selection, and the hold-mode producer. It no longer says that no AF-zone, AF-target, or Subject Detect feature exists. Mode 1 still returns AF area (X1-D04).

X5-A04 is **NOT APPLICABLE** in the discovery register, the transfer matrix, and `ASSESSMENT.md` §D. The assessment had called it RESEARCH LEAD ONLY.

## 2. High-grade rows

- **X4-D04.** Installed-image digest `548098cd3d62a534360bb9a5385e20e0c79f6d2f477f97ad20c92a3f5c8f990c` (`E1489999.BIN`, 24,903,680 bytes), recorded in `patch.md` §7 and not recomputed. Camera bullets from §6 are written out: power-on start at 1.4–1.7 s, stock behaviour without `OMKIT`, card reinstall, cancelled lever, light sleep, deep sleep, and unverified Wi-Fi/USB starts. The 76-comparison shooting session and its excluded modes are spelled out. Alternate-site emulator runs stay externally reported E4 and are not E4 for `FastEndCb`.
- **X4-D08.** 0.28b1: widened ◉ and Fn lists, no arrow rows. b4: the clock was down/sid 51 Drive 3281; sid 53’s title icon is another body’s; 15130 is stock ACCESSORIES. Wheel grade is only the README Camera-tested row (Film, Saturation, Hue, Light, Extras).
- **X4-D09.** t1 label 0.28a1, recorded patched digest `20e7238a…`. Stated outcomes: no crash and grid 11×9; power-on stays in Panorama with live view, AF, and the selector working; 4:3, 3:2, and 16:9 unchanged. The other numbered checks are not a pass for every AF mode.
- **X3-D02.** Bound to 2026-10-23 (`FENYKL.CF0`), 2026-11-19 (probe tab and Fn3 press), and 2026-11-20 (main-plugin tab, 41 rows, and the tables-removed Fn3 press). E-M10 II 1.4, pin `3d676fc`.
- **X3-D12.** E-P5 RC2 on 2026-11-13 with candidate digest `90a63cd0…`. Ilia builds 1.5 through 2.3 on stock E-P1 1.4. Josh Murray BODY 1.6–1.9 on 2026-12-04 with the log’s four flashed digests. Dfeldt’s custom-text sentence stays narrow. Those digests are the authors’ recorded hashes, not workspace hashes.
- **X5-A01 and X5-A03** are labelled scoped E5 in the register, the evidence matrix, the transfer matrix, and the assessment. Not E6.

## 3. Roadmap record

- **T27b.** Claims end at the last collected watch sample. Seven sessions faulted without a final drain. A completed session’s final frame capture can run after the watch is collected. Editor entry is unverified, and own-index-only behaviour is unobserved, for UI 2017, 2031, and 2034.
- **T37.** The three options in `options.md` stay open: a private face key, a hook gated by UI `0x3d70`, or a different donor face key. None is chosen. The stock EVF Auto Switch regression stays if `0x61574874` or `GetString(0x0cac)` is rewritten without that gate. Review of `run-20261205-093617` is still pending.
- **E147 reset precedent.** T26 Established: the reset head copies 4 KiB from `0x51a8c000` to `0xa1aad000` and on to `0x50002000`. T21: Initialize All Settings left the sixteen `0x5b82` words unchanged on the route tested. Neither is the E148 image-store note.
- E147 section readiness and E147 image-store behaviour are verification questions in the gaps, the roadmap, the transfer matrix, and the assessment.

## 4. File-level evidence ledger

`SOURCE-MANIFEST.md` now has the ledger required by X1 §8.4, X2 §8.4, X3 §8.4, and X4 §8.5: loader and E144 records, versioned E-P7 tests and the 005 failure, fork diffs and logs with anchors, the xulfr room-rule comparison, nsud’s GX1/GX2 gap attribution and the differential’s 239-difference attribution, licence and NOTICE files, and the internal decisions and v29 plan. Hashes are refreshed by `work/scripts/make_manifest.py`.

Unavailable, and recorded in `RESEARCH-GAPS.md`: fenykl `origin/feat-dsp` at `c67bb61` (no checkout and no diff), the exact X4 extraction command, and the original E144 GitHub comment.

## 5. Pins and licences

- Historical pin `e32363a` is in the named-commit table. Artefact: `external/gitinfo/androidfanman__caduceus-om3/log-oneline.txt`. The experiment text is in the current NOTES at lines 6002–6005. The commit tree is not checked out. `f4d2569` now cites the minigame `NOTICE` path.
- The 21 release-tag names stay in `PROJECT-INDEX.md`. `SOURCE-MANIFEST.md` and `result.md` point there. They no longer claim the list lives in the source manifest.
- X4’s inherited extraction command is marked abbreviated. It was not re-run.
- RoyKittrell’s contributor-held additions are CC0-1.0 (diff lines 780–828). Upstream remains Apache-2.0. The dedication does not relicense the repository. Recorded in the register, the project index, the source manifest, and the transfer row.

## Optional, applied on the rows this round edited

The same build identifier is used in the register and the evidence matrix where the source prints one (GX1/GX2/GX4 prefixes, OMKit `548098cd…`, t1 `20e7238a…`, E-P5 `90a63cd0…`, BODY 1.6–1.9 digests, Ax72864 `1275b0a3…`). A contemporaneous installed or candidate digest is labelled as the source’s recorded hash. It is not a later workspace hash.
