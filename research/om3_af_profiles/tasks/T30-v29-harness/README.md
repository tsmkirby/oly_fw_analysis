# T30: the v29 acceptance harness (quick move and the position link)

Status: DEVELOPMENT (Opus writes the harness; Sol reviews the code; Grok runs it, under the T15 bar).

Built on the T29 prototype r2 (`tasks/T29-quick-move-link-prototype/decision.md`).

## Done

- `dev/codec_v4.mjs`: derived mechanically from the sealed `codec_v3.mjs` by `dev/mk_codec_v4.cjs`.
  - Version 4 gives the first CRC-covered pad bit to `link` (boolean).
  - The decoder accepts v3 (link false) and v4. Stored v3 profiles therefore keep working.
  - Layout, size, CRC and spare byte are unchanged.
- `dev/codec_v4.test.mjs`: 28/28 (Opus, 2026-12-02).

- `dev/afon_hooks_qm-v4path.mjs` (from prototype r2 by `dev/qm_v4path.cjs`; `dev/r2-to-v4path.diff`): the hook imports codec v4; `loadProfile` sets the link from the record (Off without a profile and for v3 records); `storeProfile` encodes the link; API `getLink`/`setLink` for the row (setLink queues a store when persistence is armed). Regression: unlinked and linked sessions identical to T29 r1 (q31/q32, Opus scratch, 2026-12-02). Persistence of the link is not yet exercised: it needs the row routing.

- `dev/row/` (session_v6dev.mjs from session_v5 by mk_session_v6dev.cjs; driver qm_row_v1.mjs): the Position Link row 0x3D70 in the emulator (T31 layout; placeholder label 0x122b shows "C-AF/C-AF+TR"; donor help). OBSERVED-EMU (Opus scratch, 2026-12-02): page 27 draws four rows, the new row shows Off through the getter branch, and the cursor reaches it. OK opens the screen of the action record's editor id: 0x20A Assign Folder to Copy to, 0x1E5 AF Area Pointer, 0x1E7 Subject Detection, 0x1E8 Eye Detection Frame, 0x1E6 the zone chooser (binding lookup finds 0x3D6F first). A free chooser editor id is T32.

- `dev/row/r2/`: the working Position Link row. Binding from the 0x1E3 template (editor 0x20A, UI 0x3D70, +12 0x42 generic chooser, face key 0); setLink queues a store only with a valid profile. OBSERVED-EMU: OK opens the Off/On chooser (placeholder donor title/help), Right+OK sets the link, the row shows On; with a seeded profile one store, record decodes v4 link true; without a profile the link stays in RAM (T32 decision, "The route, built").

- Reload check (dev/row/r2/out/k*): with a seeded profile, after the store the RAM link was cleared (test hook) and load() restored link true from the stored v4 record. Without a profile the RAM-only link is lost on reload, by design. **Design point for the owner list:** setting the link before any AF-ON profile exists does not survive a restart; option: create the profile at that moment.

- Quick-move persistence (dev/row/r2/out/s1, s2; seeded profile, persistence armed): with the link On, a held Right moves the shared standard point 526→529 (linked move; no profile store; own point stays 400). With the link Off, a held Right moves the own point 400→403, a store follows, the stored v4 record has landscape 403, and a reload gives 403.

- `dev/t34fix/`: the three T34 mismatches fixed (refresh before bank(); the moved zone's own step; preset outer-ring bound). Checked with T34's driver (q71–q73) and the regressions (q60–q62). See the T34 decision.

- T35: Grok reproduced the consolidated build; Sol accepted it as the development baseline with corrections. `dev/a1/`: A1 made (no quick-move side effect in a reload settle; hold epoch), regressions identical. A2 and A3 are carried to the seal (T35 decision).

- `v29/` (from the dev modules by mk_v29_modules.cjs): **afon_hooks_v15.mjs** (opts.link, opts.testHooks; no environment switches), **session_v6.mjs** (opts.linkRow, linkEditor, linkMap, linkLabel, linkHelp; ctx.bindAfon / ctx.linkRowLog; no globalThis), codec_v4. Checked (v29/check): the row, reload and save runs equal dev s2/s1 (plus the zone/preset log keys); the unlinked quick-move regression on v15 is identical to q80. T35 A3 wiring done except the owner label/help and the mapped-getter policy.

- `v29/PLAN.md`: the v29 acceptance plan (draft): requirements R1–R14 mapped to sessions and pass conditions, construction (plan_v16, real_v25, v29 launcher/freeze/exitcheck, test_v30), review path.

- Owner text (T36 route, `v29/session_v6.mjs` opts.linkText; check t4): GetString FUN_610f56a6 answers private ids 0x12f0/0x12f1 with UTF-16LE strings in the section-10 gap (pointer returned in A0). OBSERVED-EMU: the row reads "AF-ON Position Link"; the chooser help reads the owner's two lines. **Open:** the chooser title still reads "EVF Auto Switch" (id 0x0cac): it comes from the stock face table by key, not the substituted face record; a private face-table entry is needed (T37).

- Chooser title (T37 route; v29/session_v6.mjs, check t7): after the stock store at 0x611f7f6a (mov D0,(0x4,A1)), the hook at 0x611f7f6d rewrites the chooser object's title word to the private title array, only for parent UI 0x3D70. OBSERVED-EMU: the chooser title reads "AF-ON Position Link"; the label and help are the owner's text; no stock record or string changed. Regression to add: the EVF Auto Switch chooser keeps "EVF Auto Switch" (v29 R8).

- EVF Auto Switch regression route (dev check evf4, v29/check/qm_evf.mjs): it is not on a custom-menu page. Setup menu page 3 (Monitor/Sound/Connection; 37 Left presses from the menu's opening tab), then Down to "Eye Sensor Settings", OK, highlight "EVF Auto Switch", OK. OBSERVED-EMU on the candidate with the Position Link row and the T37 title override active: the chooser title is "EVF Auto Switch" and the help is stock ("Enable the eye sensor. ..."), with Off/On. In the harness this is a seek on the row text (no page-number operation needed).

## To do (from the T29 and T31 decisions)

- **Row routing** (T31): a session layer that adds UI `0x3D70` (donor UI `0x50`, Off/On faces, private label and help), routes its getter/setter to `getLink`/`setLink` (non-zero mapped key, T3a), and moves the page/source/action tables; then a persistence session: set link, store, reopen, v4 decode.

- **Link setting UI.** Built (dev/row/r2). Open: the owner's label and help text; reopen persistence; v3-record upgrade on first store.
- **Portrait selector.** The `0x2c`/`0x3b69` bypass and the saved-versus-change bank.
- **Linked move.** The stock working-copy write `0x8b54[1338]` and the write order.
- **Steps and edges.**
  - Unequal C1–C4 steps, and which step applies when the zones differ.
  - Zone-specific edge limits (`0x603f42e5`).
- **Releases.** Orphan releases and releases across a hold boundary.
- **Persistence.** The armed save of a quick-moved point through a reopen.
- **Acceptance sessions and seal.**
  - Sessions for each of the above, plus each direction, linked and unlinked, through All and back.
  - A freeze and seal as in T15.
