# v29 acceptance plan (draft, Opus, 2026-12-03)

**Scope.** The v29 harness extends the sealed T15 v28 harness (run 11) with quick move, the position link, the
Position Link row and codec v4. It uses the modules in this folder: `afon_hooks_v15`, `session_v6`, `codec_v4`.

Everything in T15 v28 stays as it is and must still pass: the identity, proof, display and persistence plans. v29 adds
the plans below. Every session is EMULATOR-ONLY.

**Owner inputs** (decided 2026-12-03; `tasks/OWNER-2026-12-03/decision-owner.md`).
- Label **"AF-ON Position Link"**; help **"Use the AF target position for AF-ON. AF-ON keeps its own target mode."**
  These need new resource strings or a runtime substitution; that is open (T36).
- Turning the link On with no profile **creates the profile**. Built in v15 (check `v2c`).

## Requirements to sessions

| # | Requirement or open item (source) | v29 session | Pass condition |
|---|---|---|---|
| R1 | Quick move, unlinked, each direction (owner item 7; T29) | `qm-unlinked` | Each held arrow moves the AF-ON point by the zone's step; the live point is unchanged; the screen stays on shooting; AF-ON up restores the standard publication |
| R2 | Preset outer-ring bound and grid edge (T34) | `qm-edges` | For Single, Small, Cross, Mid and Large, the stops equal stock's columns 1/37 and rows 1/25; C1 reaches the grid edge |
| R3 | The moved zone's own step, including unequal C1–C4 (T34) | `qm-steps` | AF-ON on C1 with step V,H moves V rows and H columns; a preset AF-ON zone uses the live step |
| R4 | Portrait banks (T25, T34) | `qm-portrait` | Under EXIF 6 and EXIF 8 the moved bank is 4 or 2, and the publication shows it. Bypass-on (`0x2c`/`0x3b69` = 1) and the change bank are recorded as observed, or left open |
| R5 | Hold boundaries (T30 edge, T33, T35 A1) | `qm-boundary` | (a) and (b) sequences; a free Right afterwards opens the direct screen. A release and re-press within one settle moves only in the new hold. A settle with a changed record applies no queued move |
| R6 | Link: AF-ON at the standard point with its own zone; own point when standard is All; resumption (owner item 6; T29) | `link-cycle` | Linked publication equals the standard index with AF-ON's zone; with standard All, AF-ON's own point; back on a point zone, linked again with nothing lost |
| R7 | Linked quick move (T29 default 1) | `link-qm` | A held arrow moves the shared standard point (`0x88b2[0]`, `0x5962[bank]`). The working copy `0x8b54[1338]` and the write order are recorded against stock's free move |
| R8 | The Position Link row (T31, T32) | `row` | Four rows; the cursor reaches the row; the chooser opens with Off/On and the owner's label, title and help; On and Off both commit; `0x3D6F`, the stock rows and the EVF Auto Switch chooser (title "EVF Auto Switch", id 0x0cac) are unchanged |
| R9 | Persistence through a new session (T35 A2) | `persist-v4` | Session 1 sets the link On and quick-moves; session 2 opens on the saved NVRAM; the decoded v4 record and the publication match |
| R10 | v3 upgrade (T35 A2) | `persist-v3up` | A stored v3 profile loads with link Off; the first store writes v4 with every v3 field unchanged |
| R11 | Link before any profile (owner 2026-12-03: create the profile) | `row-noprofile` | Link On with no profile creates the profile with the editor's factory fill, stores v4 with link true, and it survives a new session |
| R12 | The T33 skip's side effects (T35 A2) | `qm-sdaf` | With Subject Detect on and C-AF, a held quick move followed by AF-ON up and S1 behaves as stock in detection and AF mode (bytes recorded) |
| R13 | Stock unchanged without AF-ON (regression) | `stock-free` | Free arrows, the direct screen, S1 publication and the menu are identical to the stock image, apart from the extra row on page 27 |
| R14 | The mapped-getter policy for `0x3D70` (T31 correction 3) | `row` (two runs) | Stock 0 and a non-zero key compared through open, commit and reopen; the policy is chosen on the result |

## Construction

- **Plan.** `plan_v16` adds the sessions above to `plan_v15`.
- **Runner and launcher.** `real_v25` replaces the module resolution (no redirection) and passes the explicit options:
  - `link` and `testHooks` to `installCombined`;
  - `linkRow`, `linkLabel`, `linkHelp` and `linkMap` to `runZone`;
  - `ctx.bindAfon` after install.
  The launcher, freeze, exit check and tests become the v29 versions.
- **Freeze.** It covers the v15, v6 and v4 modules and the owner's text.
- **Tests.** `test_v30` adds pure tests: codec v4, the quick-move arithmetic (step, ring, grid), the epoch and reload
  drop, and the claim predicate on recorded register sets.

## Review path

1. Sol reviews this plan.
2. Opus builds.
3. Sol reviews the code, against the T15 bar.
4. Grok runs.
5. Sol reviews the run.
