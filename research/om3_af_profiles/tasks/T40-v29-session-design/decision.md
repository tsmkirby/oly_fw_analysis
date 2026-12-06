# T40 decision (Opus)

**Verdict: CLOSED. Design (A) REJECT; Grok's check (B) ACCEPT-WITH-CORRECTIONS. The session design is rewritten as
draft 2 (`tasks/T30-v29-harness/v29/SESSIONS.md`), answering A1–A6. B7–B8 are recorded here.** Date: 2026-12-05.

Run `run-20261205-201115` (static) was reviewed in `run-20261205-204316-review` (gpt-6.2-sol, model verified).

## Established (Sol: confirmed)

- **When moves apply.** An ordinary held-arrow move is applied in the settle of the **arrow-down** key. Every posted key
  edge settles; `idleMs: 0` does not batch edges.
- **Drops in acceptance.** The queue is therefore empty at any later settle, so the `hold-ended`, `earlier-hold` and
  `record-reloaded` drops are not produced by key delivery in acceptance.
- **The clamp.** The raw grid stop precedes the preset-ring clamp. A clamp back to the start emits no event. Linked
  moves use the live `0x5871` pair.
- **The nine run-4 sessions.** The v29 capture, binding and SD/C-AF relations are gated away from them. Their equality
  must still be shown by the authenticated comparison at a real identity run. Source reading is not enough, because
  five of them install the v15 hooks and observers.
- **The T15 persistence sessions.** Sessions that complete a store change bytes and relation sources under codec v4,
  so they are judged against v4 expectations with independent fixtures.

## Decisions (Opus)

1. **Link toggle.** The link is set only through the row. The `set` bullet in the old §2 is removed.
2. **Drops.** All three drop paths (`hold-ended`, `earlier-hold`, `record-reloaded`) are tested in `test_v30` through
   the production settle wrapper with scripted owner, queue and reload state, proving the epoch advance and the exact
   new move. In acceptance they are recorded as one **BOUNDARY**: not producible by key delivery. This follows the
   T15 owner-art precedent: the delivery boundary is recorded and the real-route assertions stay mandatory. PLAN R5
   is amended to match.
3. **R10.** The first v4 store is produced without changing any legacy field: a row-on and then a row-off after loading
   the v3 seed. Both stores must preserve every legacy field of the frozen seed exactly.

## B7–B8 (Grok's report), recorded

- **Row and chooser witnesses.** `saveRow` and `saveTitle` cannot prove row ids, selection or the chooser title.
  Draft 2 adds id and selection witnesses.
- **The stock reference.** A hookless stock session has `q.qm = null`, so a stock `move.to` reference is wrong. Stock
  references are captured states.
- **The store check.** `judgeStoreIfAny` returns silently when no store happened, so a store witness must require the
  count to increase.
- **Duplicate op ids** are rejected across sessions, so paired ops use distinct ids.
- **`switch_input`** goes through `g4_set` or `push_group` (`play.mjs:1860`).
- **Owed store.** An owed store can overwrite planted cells before a reload check.
- **The `subjectFrom` anchor** is the op after which Human is expected; the anchor op itself is still judged at 0.
- **Authenticated comparison.** The comparator is kept. The authenticated v29 runner, launcher, freeze and exit-check
  wiring are still to build.
