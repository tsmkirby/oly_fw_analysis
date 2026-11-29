# T15h: the profile B editor exit (emulator trace)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-11-28 · Workspace: `om-emu\` (pinned OM-Emu), `ref\` (research tree), `inputs\`

## 0. Context and rules

Read these first:
- `ref\tasks\T15-afon-persistence-stage\decision-run7.md`;
- the run record `ref\tasks\T15-afon-persistence-stage\run-20261128-193013\`, in particular
  `work\out\t15r7-identity\log.jsonl`: the `pbs-*` rows, lines 760–895;
- that record's harness `work\harness\`:
  - `plan_v13.mjs`: `p-b-save`, `zoneCandSession`, `p-a-save` (`pas-enter-x8` and the steps after it) and
    `p-k1e-x8`;
  - `afon_hooks_v13.mjs`: `initMirror`, `noteEntry`, `leave`, `storeProfile`, `loadProfile`, the exit observers and the
    store owed after an exit;
  - `real_v21.mjs`: the `enter` action and key delivery;
  - `codec_v3.mjs` and `relations_t15_v8.mjs` (`mirrorFixture`, `storedFixture`);
  - `fixtures\profile_b.json`;
- your T15g trace (`ref\tasks\T15g-save-path-after-reset\run-20261128-173018\work\scripts\`), which you may adapt.

**Rules.**
- **Emulator only.** No hardware. Do not modify OM-Emu, any harness file, or anything under `ref\`.
- **Analyse the retained records first.** Write your own scripts under `work\scripts\`, importing the harness modules
  read-only.
- **At most five emulator process starts in total**, counting every start, including failed imports and
  wrong-argument runs. A dry import that starts no session does not count.
  - Keep a ledger in `work\out\cmd\ledger.md` listing every start and dry import, counted or not.
  - For each start, save the launching shell's own transcript as `work\out\cmd\<nn>-shell.txt`. It contains the
    command line and the printed `$LASTEXITCODE`. Save the command, stdout and stderr in separate files too.
  - Use `node26` by name.
  - Use passthrough instrumentation only, and change no hook answer.
- **Labels.** Label every claim `OBSERVED-EMU`, `STATIC` (file and line, or address), or `INFERRED`.

## 1. Questions

1. **Per step, hooked.** Replay `p-b-save` (hooked, as in the plan) from `pbs-custom-flag-clear` through
   `pbs-presave`. After `pbs-custom-flag-clear`, `pbs-zcand-custom-af-up`, `pbs-exit-enter` and each edge of Up, Down
   and OK, and after the settle that follows OK, report:
   - the 71-byte mirror (decoded with `codec_v3`'s `profileOf`);
   - the 13 unnamed `0x5b82` cells and their decode;
   - the editor flag, the screen, and the live and half-press targets;
   - each hook store and load row, with the step it fell in.

   Name the first step at which the landscape bank leaves fixture B.
2. **The writer.** For that step, identify what wrote the mirror bytes: a stock routine (address), or a hook path
   (file and line). Passthrough write watches on the mirror range are allowed.
3. **Stock control.** From a stock (unhooked) start with the same custom-zone landscape target, run the same entry and
   Up, Down, OK in the direct editor. Report what the stock direct editor does to the AF target and zone. Does a
   custom zone stay a custom zone after Up then Down, or does it become a single target?
4. **A path that keeps profile B (description only).** Give the minimal change that makes the stored record
   `encode(fixture B)`. For example, a different exit sequence in the plan, or a change in the hook. Say which of these
   matches stock behaviour and say what the change would mean for the AF-ON profile design. If your trace allows it
   within the cap, try a plan-side change in one session and report it as `OBSERVED-EMU`. Do not edit the harness.

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\editor-exit.md` (questions 1–4) and `work\out\cmd\` (the ledger and each start's records).
- `work\evidence-manifest.json`.

## 3. Out of scope

Changing the hook, the plan or the harness; any acceptance decision; hardware.
