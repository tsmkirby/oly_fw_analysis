# T19 decision (Opus)

**Verdict: ACCEPTED-WITH-CORRECTIONS (static).** Date: 2026-11-30.
Run `run-20261130-115134` (static only; zero emulator starts) was reviewed in `run-20261130-134730-review`
(gpt-6.2-sol, model verified): ACCEPT-WITH-CORRECTIONS, all 64 manifest entries and the brief hash matching.

## Established (confirmed by Sol, with Sol's corrections applied)

- `STATIC`: **OI.Share "myset" backup and restore** exist: CGI table `0x6194ac8c`, export event `0x41b0065`
  (`FUN_618ced68`), import event `0x41b0066` (`FUN_618cef44`), shared transfer descriptor `FUN_618cea76`.
- `STATIC` (Sol): **USB/PTP vendor operations** reach the same request bodies: `0x9700` registers `0x618ced63`
  (`0x618ca78d`–`0x618ca79c`) and `0x9703` registers `0x618cef3f` (`0x618ca7ca`–`0x618ca7d9`); `0x9702` selects the
  outgoing buffer, `0x9707` sets the incoming length, `0x9708` receives data. That OM Workspace uses them is
  unverified. The link from the events to shooting commands `0x201bb`/`0x201bc` is `INFERRED`.
- `STATIC`: the file is **text**, built by `FUN_619fd013` and parsed by `FUN_619fd6b9`. Record types: 1 header;
  2 one UI id per line from the still (1507), movie (1143) and mask-`0x100` (1794) lists; 3 terminator; 4 key `0x1cb4`
  (the parser skips its payload); and (Sol) **5**, `5,%s\r\n` at `0x61a06329`, name-id table `0x6035fae0`, ids
  15335–15454. It is not a raw copy of the M/E save image.
- `STATIC`: `0x5b82`'s only UI ids are 2017, 2031 and 2034 (indices 5, 12, 13). **None is on any export list**, and
  the Type 5 table holds none of them. The 13 unnamed words have no UI id, so they are not exported.
- `STATIC`, scoped to the inspected parser and callbacks: import writes through the per-index mapped setter
  `FUN_6041937f` → `FUN_60063431` and the `0x8b54`/`0x8b64` writers; it does not reach the whole-key default, span copy
  or replay. Sol checked the two callback targets the scan dropped (`0x603f9b53`, `0x60401520`): both return at once.

## Sol's corrections, recorded here (the run files are not edited)

1. Add the PTP `0x9700`/`0x9703` registrations and handlers (above), separating verified wire handlers from the
   inferred shooting-command link and the unverified OM Workspace use.
2. Document Type 5, the non-current Type 2 getter (`0x619fd347` reads non-`0x100` banks via `0x604197b1`) and the
   parser's Type 4 skip.
3. **No in-camera card save/load was identified**; absence is not proven (menu dispatch and settings file I/O were not
   traced). The emulator boundary applies to the identified paths.
4. Writer coverage is the recorded graph plus the inspected callbacks, not exhaustive over indirect or deferred
   writes. At import entry `0x60419b27`/`0x60419c0e` (at `0x619fd73a`/`0x619fd741`) set up the low-id shadow, so the
   named words' possible rewrite through `0x60419c7d` is not simply from the pre-import shadow. Named words are outside
   the codec record either way.
5. The manifest omits cited sources (`618ca392.c`, `618d07aa.c`, `618cfda1.c`, `61a2346e.c` and others).

## What this settles (`INFERRED`, Opus)

- **A myset backup does not carry the AF-ON profile, and a restore does not change it**, within the inspected writers.
  A restored camera keeps whatever profile it had; a camera restored from another camera's backup keeps its own.
  If an uninspected path ever did write an unnamed word, the CRC would fail and AF-ON would fall back to All (T16b),
  the residual risk the owner accepted with Q7 (a).
- **Design point 5 (for the pre-hardware owner summary):** backups exclude the profile. **Recommendation:** accept and
  document. Including it would need a new UI id or a change to the backup format, which is outside the Q7 (a) design.

## Open

- An in-camera card save/load path, if one exists under another name (bounded search only).
- The receiver of event ids `0x14c`/`0x14d`; connection-mode gating of the `0x970x` operations.
- An emulator trial needs PTP or OI.Share delivery in OM-Emu (pinned-tool development; owner approval needed). Not
  requested: the static answer and the safe-failure property are enough for the emulator stage.
