# The one-settle claim

`STATIC` unless marked `INFERRED`. §5.2 says every key edge settles, because `key()` pushes the UI_IN group and both `push_group` (`play.mjs:1578`) and `event()` (`nav.mjs:297`) call `settle`. It concludes that an AF-ON up settles and drops pending moves as `hold-ended` before a new hold starts, so the `earlier-hold` path is not reachable through stock key delivery.

## What `key` actually calls

`STATIC` The harness key is `ctx.key` (`real_v25.mjs:349`), which is `s.key` then `camapp.pump()` (`session_v6.mjs:539`). `s.key` is `PlaySession.key` (`play.mjs:1608`).

`STATIC` `keymap` returns a null index for every code (`play.mjs:1605`). The loop that would call `event` (`play.mjs:1635-1637` and `1662-1665`) therefore does not call `nav.mjs` `event` on a key. `event` does settle (`nav.mjs:292-298`). It is not on this path.

`STATIC` A key that is kind `key`, `shutter`, or `fwkey` posts through `g4_set` or `push_group` (`play.mjs:1627-1631`). `push_group` settles at `play.mjs:1578`. Group 4 settles inside `g4_set` at `play.mjs:1787`. An inject key settles inside `inject` at `play.mjs:1796`. A bit that is already in the requested state is skipped (`play.mjs:1625`) and posts nothing.

`INFERRED` Every key edge that posts a UI_IN code settles inside that `key` call, before `key` returns. The settle that matters is `push_group`, `g4_set`, or `inject`. §5.2's citation of `event()` describes a call `key` does not make. The conclusion that the edge settles still holds.

`STATIC` After `key` returns, `pump` may settle again while delivering display replies (`camapp.mjs:1445-1451`). That is a further settle, not a post without one.

## The rest of `real_v25`

`STATIC` These deliveries post a UI_IN or dial or switch and settle inside that call:

- `dial` and `subdial`: `dial_input` settles on each detent (`play.mjs:1999`; `real_v25.mjs:359`, `415`).
- `switchInput`: `switch_input` settles (`play.mjs:2143`; `real_v25.mjs:414`).
- `seekTitle`, `home`, and `seek` call `rawCtx.key` or `ctx.press`, which are key edges (`real_v25.mjs:392-411`).
- `settleNow` calls `ctx.s.settle` directly (`real_v25.mjs:379`).

`STATIC` These deliveries change the machine and do not call `settle`:

- `set` (`real_v25.mjs:361`, `afon_hooks_v15.mjs:161-162`)
- `plantRecord` (`real_v25.mjs:373-377`), which is a series of `set` calls
- `mode` and `mirror` (`real_v25.mjs:362-363`)
- `flip` (`real_v25.mjs:416-422`)
- `pose` (`real_v25.mjs:360`, `pose.mjs:120-124`)

`INFERRED` None of those five post a UI_IN key. `set` is not `NavSession.set`. The lab `set` of a public id does settle (`nav.mjs:454-466`). The harness `set` is the settings setter and does not.

## Why one settle cannot hold two holds

`STATIC` The gate idles only when `idleMs` is truthy (`gate_v17.mjs:96`). `idleMs: 0` omits that idle. The settle inside `key` still runs.

`STATIC` Order inside the wrapped settle (`afon_hooks_v15.mjs:708-718`):

1. `origSettle` runs the firmware. A claim during an arrow down pushes `qm.pending` here (`851`). An AF-ON up that leaves owner 2 increments `qm.epoch` here (`703`).
2. An owed store runs.
3. A changed record reloads.
4. If the owner is not 2 or the mode is 1, pending is dropped as `hold-ended` and cleared.
5. Pending left after a reload is dropped as `record-reloaded` and cleared.
6. Pending from another epoch is dropped as `earlier-hold`.
7. Whatever is still pending is applied, unless `reloaded && owed`.

`INFERRED` The press is queued in step 1 and applied in step 7 of the same `key` settle, while the owner is still 2. The queue does not survive that settle. The next key, including AF-ON up, starts with `pending` empty, so it does not drop `hold-ended` and does not drop `earlier-hold`.

`INFERRED` `earlier-hold` requires a queued press from an old epoch to still be pending at step 6 while the owner is still 2 (otherwise step 4 already cleared it). Epoch increments only when the owner leaves 2, which is the moment step 4 clears the queue. Key delivery does not put an old press and a new press into one `origSettle`. §5.2 is right that the path is not reachable through stock key delivery. The mechanism is one settle per key, not a second settle from `event()`.

`STATIC` §5.2 says this case is tested in `test_v30` by scripting the owner and the queue. No `test_v30` file is under `ref/tasks/T30-v29-harness`. The acceptance line in §5.2 records the case as a boundary. The session in §3 still asks that `settle` op to satisfy `epoch`.

`INFERRED` `record-reloaded` has the same shape. The arrow down applies the move. `plantRecord` then changes the cells without settling. The later `settle` reloads with `pending` already empty, so the drop is not logged. That path is also unreachable as a drop through this delivery. §5.2 does not call the reload case a boundary. The code treats it like the epoch case.
