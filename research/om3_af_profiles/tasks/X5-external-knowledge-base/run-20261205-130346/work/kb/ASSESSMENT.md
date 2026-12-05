# Consolidated technical assessment

Date 2026-12-05. This is the §14 deliverable for the external audit. It applies the X1–X4 review corrections. It does not add a new external search beyond the sources those corrections named. Evidence grades are external and scoped. Nothing is E6. A relayed report is not E5.

## A. External project landscape

Forty-one cloned heads were inspected: thirty-six in pass 1 and five in pass 2. `azqeurio/om-c-firmware` is in both, as a two-README git pin and as a 21-note release dump. `drojilla/oly_fw_snap_focus` is the same commit as `fishcu/oly_fw_analysis`. `xulfr/om-emu` has no separate clone; its branches are a remote of `flatpanda/om-emu`.

The projects that touch OM-3 E147 1.1 in source are Caduceus (`e08b9f6`), the minigame (`0b035bb`, built on a separately obtained Caduceus v0.26.2 at `f4d2569`), camera-stuff (`47903fd`), the fishcu analysis pin (`d565cb6`), and the Ax72864 fork commit `38966837`. OM-Emu head `7785400` models E147 and is not a camera tree. The Atlas (`a7f8cb6`) is a catalogue and omits the minigame.

OM-5 II work is a different image, E148 1.1: `xulfr/caduceus-om5` (`dcb9f26`), OMKit (`cc55893`), and the resource-only language project (`2ee2d59`). `tadejs/caduceus-om5` at `825f8e6` is E-P7 work despite the name. The remaining clones are other bodies or host tools. Licences, ranks, and depth are in `PROJECT-INDEX.md`. Forks that were only a tip line, and the two branches that were not checked out (`sdload/v0.25.1`, epl9 `51f6dd0`), are gaps, not inspected trees.

No in-scope project implements our AF-ON features: quick move, the position link, the Position Link row and title, codec v4 persistence, portrait bank selection, or the hold-mode producer. That negative is limited to the files the four scopes opened.

## B. Proven modification matrix

“Proven” here means the corrected external grade, not our acceptance.

On OM-3 E147 1.1, the mechanisms present in source (E2) are Caduceus’s Picture Mode list and string hook, the section-6 end write, the `OM3U` store-M block, and the Button Function dispatcher, plus the minigame’s list rewrite and Games state machine on the older v0.26.2 baseline. Upstream OM-Emu’s touch enable is E2 as source and externally reported E4 for the icon, TFT start, and display-switch paths. It was not re-run.

Firsthand camera records that name this body are narrower. camera-stuff and Caduceus, 2026-11-07, one OM-3, probes GX1 (`0c936df9…`) and GX2 (`3e154b3c…`): unloaded sections 2–9 did not hold `0xff`, and a raised section-6 end loaded +4 KiB and +64 KiB. Section 10 was not measured. That pair is scoped E5 as X4-D07. GX4 is a later probe on the same owner’s OM-3, 2026-11-12, build `v0.28-dev (space 1 + GX4 probe)`, prefix `6b7ac10f…`, end `0x6103f000`. It is only in Caduceus NOTES lines 2955–2978. It is not X4-D07 and it is not a second camera. Ax72864, 2026-11-04, one OM-3, build 1100: scoped E5 for one feature-pack container (prefix `1275b0a3…`) installed by the stock OK path, with the three named features. The HSL package was not tested on the body. Failed-boot recovery was not tested. No OM-3 result is E6.

On other bodies, firsthand grades stay on the named test. Examples that matter as method, not as our proof: OMKit’s loader on one E148 body, installed digest `548098cd…` as recorded in `patch.md`; the E-P7 plugin loader’s L7 result and its failed Shortcut and overlay, scoped E5 (X5-A01); EPM2Mod’s bank-tail reload with the card file removed; fenykl’s dated tab and Fn3 press, each bound to 2026-10-23, 2026-11-19, or 2026-11-20; nsud’s one-camera rows and boot-loop recovery; cmdada’s author statement that the loader and Homebrew page run. Section readiness on E147, and whether an E147 image write resets the body, stay verification questions. The full grade table is `EVIDENCE-MATRIX.md`.

## C. Direct OM-3 relevance

The useful OM-3 facts are constraints on the existing plan.

- Section 6 can be extended on this model, on one camera, for the sizes GX1, GX2, and GX4 each recorded. Those are three probes, not one result, and none of them sampled section 10. Section 10 was deliberately left alone because of data at `0x61aad000`. The two immediates differ (`0x60045e9c` and `0x60045ecb`). `INFERRED` from T26: the leading route remains section 10. T26 already measured the E147 reset head: it copies 4 KiB from `0x51a8c000` to `0xa1aad000` and on to `0x50002000`. That precedent is why the raised end stays below `0x61aad000`. It is not the E148 image-store hypothesis.
- Unloaded gap RAM is not a copy of the file’s `0xff`. The emulator maps the whole image and will not show that.
- Caduceus already occupies `.ext1` at `0x6031e920`, the section-1 tail our page-27 recipe uses, and it occupies the section-6 gap. A combined install collides. Their private string ids move between versions.
- Their string getter is the same address T36 hooks. Their title record is not the chooser title. Face key 0 and string `0x0cac` stay distinct.
- Button Function mode 2 replaces Direct Function. Mode 1 still returns AF area. That is not the hold-mode hook.
- One operator has installed a non-stock build-1100 container by the stock OK path. That container is not our section-10 package.
- Fishcu’s three loaded suffixes and the modeled V22 loads are this image and still the wrong budget for AF-ON as T22 and T23 left the layout. The suffixes are not a new home.
- Upstream touch is a harness-pin question. It does not close the cursor-editor boundary.

## D. Technology-transfer opportunities

No item is DIRECTLY REUSABLE on E147 firmware 1.1.

ADAPTABLE WITH LIMITED CHANGES is only X1-D08, and only for the emulator paths upstream already ran, and only after a static comparison with both local trees under `ref/tooling/`. The icon-rectangle assertion, the Windows path fix, and the carried local changes are part of that comparison. `chain_sleeps` would change lab time in sealed sessions.

ARCHITECTURALLY RELEVANT, with the rationale in `TRANSFER-MATRIX.md`: the end-word technique; the store-M tail as a different slot; the “claim keys only while active” lifetime; the multi-table row lesson; the pre-card schema split; E147 image-store behaviour as a verification question; the freespace and load-order limits; the E-P7 plugin ABI as a shelved card-plugin shape after a scoped E5 loader result (X5-A01); the E-PM2 bank tail as evidence that a settings-bank reload can work on that body; OMKit’s loader shape and its CPU 0 lock, which does not cover CPUs 1 and 2; the one-camera gap measurement; the callee-frame idea in a GPL module that must be reimplemented rather than copied; the Ax72864 install as a scoped E5 same-build precedent for the stock OK path (X5-A03). Section readiness on E147 stays a verification question.

RESEARCH LEAD ONLY: the Atlas; the heap-descriptor anecdote; Startrack’s maps; the E147 recall-list address that was not re-measured; the resource-only E148 string slot; the db-firmware names; the generic host lane in truepic-harness.

NOT APPLICABLE as an implementation: every AF-ON feature, the card loaders as a replacement route, the three fishcu suffixes as a placement decision, cmdada’s GPL loader, the Panasonic toolkit, the release-note holds, and X5-A04’s stock PTP packets on the E-M5 III and the E-M1 III. X5-A04 is NOT APPLICABLE in the discovery register, the transfer matrix, and this section.

## E. Existing blockers potentially resolved

None. The external record does not close a blocker in `PROJECT-STATE.md` §5, and it does not close an open check the reviews preserved.

- Storage for the profile stays Q7 (a), the unnamed `0x5b82` cells. External tails are other slots on this image or other bodies. They do not identify a free E147 tail and they do not retire the codec.
- The hardware gate stays NO-GO. No installable AF-ON image exists. The camera has not been flashed by this project. Ax72864 and the section-6 notebook are other packages on OM-3. They do not answer DMA, CPU 2, the region effect, or updater acceptance of a section-10 image, and they do not show recovery from a failed boot.
- Cursor editors 2017, 2031, and 2034 remain the T27b owner boundary. Upstream touch does not enter them.
- Subject Detect side effects stay in v29 R12. No external note describes the producer word.
- CPU3 and the updater/recovery gate are untouched.

Section readiness, the 4 KB margin, and the E148 image-store reset were candidates to treat as resolved constraints. They are not. Readiness is a verification question on E147. The margin is an other-body heuristic. Image-store behaviour on E147 is a verification question if a probe writes the loaded image. The existing E147 reset precedent is the reset-head copy T26 measured, plus T21’s result that Initialize All Settings left the sixteen `0x5b82` words unchanged on the route tested. Neither is imported from E148.

## F. Redundant research identified

No open task is redundant. External work repeats lessons this project already recorded, and that repetition is corroboration rather than a reason to discard the work.

- T36’s getter and T31’s list retarget are already built. Caduceus and the minigame are further E147 examples, not a second implementation to adopt.
- T26 already chose section 10 over section 6. Caduceus, camera-stuff, and fishcu agree that section 6 is a different immediate and that file `ff` past an end is not free until the end moves. They do not replace the section-10 probe.
- T33’s producer fix is already built. External button remaps and half-press loaders are other controls.
- T37’s title path is already measured in the completed run. External title hooks are other records. Shortening T37 to “find the id” would repeat that run.
- The stock SD filename is already in our hardware notes. iKenndac documents it and does not prove patched-image recovery.
- A Picture Mode row that needs several tables is the class of miss T3a already closed on page 27.

Where an external tree is GPL or has no licence, copying it would also be the wrong kind of reuse even if the behaviour matched. ghidra-mn103 and cmdada are in that set. OMKit’s code is Apache-2.0 and its notes are CC BY 4.0, and the bytes are still E148.

## G. Recommended roadmap changes and next actions

No roadmap verb changes to shorten, replace, adapt, or close. The consolidated verbs are in `ROADMAP-IMPACT.md`.

1. **T30.** Continue the v29 harness on the current pin. R1–R14 stay ours.
2. **T37.** Continue with review of the completed run `run-20261205-093617`. Use face key 0 and string id `0x0cac` (`EVF Auto Switch`) as the stock title the run already separated. The title options in that run’s `options.md` are still open and none is chosen: a private face key (relocated table), a hook on the title read gated by UI `0x3d70`, or a different donor face key. Keep the stock EVF chooser regression: rewriting `0x61574874`, or answering `GetString(0x0cac)` for every caller, changes the EVF Auto Switch chooser. Do not add a second string system.
3. **T26.** Continue the section-10 route. Carry, as verification questions rather than as settled rules: do not expect `0xff` in unloaded gap RAM; do not treat the GX1, GX2, or GX4 section-6 loads as a section-10 pass; do not treat a static freespace PASS as proof; keep probe state out of the loaded image; ask the ready-bit question on this image when the probe is designed; ask whether an image write resets this body, which the E148 notes do not answer. Cite the existing E147 reset precedent: the reset head copies 4 KiB from `0x51a8c000` to `0xa1aad000` and on to `0x50002000`, so the new end stays below `0x61aad000`. Do not add a mandatory 4 KB margin from the other-body note. Do not switch to OMKit, to a card plugin, or to the three suffixes.
4. **T27b.** Leave the boundary with the owner. Do not start another emulator search. The non-entry and write claims end at the last collected watch sample. Seven sessions faulted without a final drain, and in a completed session the final frame capture can advance execution after the watch is collected. Editor entry is unverified, and own-index-only behaviour is unobserved, for UI 2017, 2031, and 2034. If the OM-Emu pin moves, compare both local trees first, including the icon rectangle, Windows paths, and carried changes, and re-check only the routes T27b already exercised. That check does not close the gate.
5. **T33.** Leave the built producer fix in place. The remaining work is v29 acceptance under R12.
6. **Portrait.** Continue R4. Bypass-on and the change bank are still open. T34’s bypass-zero measurement stands.
7. **Hardware.** Continue as an offline probe and a stock-restore plan. The owner still decides any flash. Cite Ax72864 only as a same-build OK-path precedent for a different container. The NO-GO stands.
8. **Before the next firmware investigation.** Read this directory, then diff each repository in `SOURCE-MANIFEST.md` from the commit recorded there. The uninspected branches in `RESEARCH-GAPS.md` are the known holes, not a reason to refetch the pins that were read.
