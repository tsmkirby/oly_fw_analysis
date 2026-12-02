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

## To do (from the T29 and T31 decisions)

- **Row routing** (T31): a session layer that adds UI `0x3D70` (donor UI `0x50`, Off/On faces, private label and help), routes its getter/setter to `getLink`/`setLink` (non-zero mapped key, T3a), and moves the page/source/action tables; then a persistence session: set link, store, reopen, v4 decode.

- **Link setting UI.** A link row on the AF-ON editor page; its store goes through codec v4.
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
