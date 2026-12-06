// gate_v17 (v29, Opus 2026-12-05): plan_v16; the plantRecord and settle deliveries; a malformed plantRecord is refused
// before capture and delivery. Otherwise gate_v16.
// gate_v16 (T15 v26): plan_v15. Otherwise gate_v15.
// gate_v15 (T15 v25): plan_v14. Otherwise gate_v14.
// gate_v14 (T15 v24, tasks/T15-afon-persistence-stage/decision-code-v23.md): plan_v13; a malformed seekTitle is refused before delivery. Otherwise gate_v13.
// gate_v13 (T15 v23): plan_v12; the seekTitle delivery. Otherwise gate_v12.
// gate_v12 (T15 v22): plan_v11. Otherwise gate_v11.
// gate_v11 (T15 v21): plan_v10. Otherwise gate_v10.
// gate_v10 (T15 v20): plan_v9. Otherwise gate_v9.
// gate_v9 (T15 v18): plan_v8. Otherwise gate_v8.
// gate_v8 (T15 v17): plan_v7. Otherwise gate_v7.
// gate_v7 (T15 v16): plan_v6. Otherwise gate_v6.
// gate_v6 (T15 v15): plan_v5. Otherwise gate_v5.
// gate_v5 (T15 v14): plan_v4. Otherwise gate_v4.
// The only delivery path (design_v2 §3), v4 (T15 persistence stage): adds load, walk, home, seek, switch, subdial and flip,
// each a delivery through the adapter's private functions; plan_v3. v3: adds the install action (display instrumentation after preparation,
// run-results review run-20261120-231437-review). v2: an edge-window settle returns its sample times. EMULATOR-ONLY.
// - Commit class is decided here from the key alone (ok, menu, afon, s1); a plan flag cannot change it.
// - A commit is refused before any delivery when its identity row is absent (presence check).
// - Delivery APIs of the session are wrapped by guardDelivery and throw unless this gate is delivering.
// - The executor never holds the delivery functions: the session adapter passes them to createGate privately.
import { COMMIT_KEYS, plantProblems, seekTitleProblems } from './plan_v16.mjs';

const COMMIT = new Set(COMMIT_KEYS);

export function classifyCommit(op) {
  return !!op && op.action === 'key' && COMMIT.has(op.key);
}

// Wrap named delivery methods of obj so they throw outside a delivery. Returns the originals, which only the
// session adapter keeps (closure-private) and hands to createGate.
export function guardDelivery(obj, names, isDelivering, label) {
  const raw = {};
  for (const name of names) {
    const f = obj[name];
    if (typeof f !== 'function') continue;
    const bound = f.bind(obj);
    raw[name] = bound;
    obj[name] = (...args) => {
      if (!isDelivering()) throw new Error('raw ' + label + '.' + name + ' outside the gate');
      return bound(...args);
    };
  }
  return raw;
}

// deliver: { key(k, d), dial(), pose(name), set(key, index, value), mode(v), mirror(bytes), enter(), setup(name), check(), prepare() }
// deps: { capture(frame) -> state, frame() -> sig|null, idle(ms), settleWindow(op) -> Promise<sig>, identityNow(),
//         presence(sessionId, op) -> { ok, problems }, requireFrame(op) -> bool }
export function createGate(sessionId, deliver, deps) {
  let delivering = false;
  let deliveries = 0;
  let refused = 0;
  const performed = [];

  async function perform(op, value) {
    if (!op || typeof op.id !== 'string') throw new Error('gate operation is missing');
    const commit = classifyCommit(op);
    if (commit) {
      const presence = deps.presence(sessionId, op);
      if (!presence.ok) {
        refused += 1;
        throw new Error(op.id + ' refused before delivery: ' + presence.problems.join('; '));
      }
    }
    // v14 (tasks/T15-afon-persistence-stage/decision-code-v23.md): a malformed seekTitle (any key but Left, a bad title, bound or wait) is refused before capture
    // and delivery, so it cannot deliver a commit key past the presence check.
    if (op.action === 'seekTitle') {
      const bad = seekTitleProblems(op);
      if (bad.length) { refused += 1; throw new Error(op.id + ' refused before delivery: seekTitle ' + bad.join('; ')); }
    }
    if (op.action === 'plantRecord') {
      const bad = plantProblems(op);
      if (bad.length) { refused += 1; throw new Error(op.id + ' refused before delivery: plantRecord ' + bad.join('; ')); }
    }
    const needsFrame = deps.requireFrame(op);
    const beforeFrame = needsFrame ? deps.frame() : null;
    if (needsFrame && beforeFrame == null) throw new Error(op.id + ' null frame before');
    const before = deps.capture(beforeFrame, op, 'before');
    if (delivering) throw new Error('gate re-entered at ' + op.id);
    delivering = true;
    deliveries += 1;
    let result;
    try {
      result = dispatch(op, value);
    } finally {
      delivering = false;
    }
    let afterFrame = null;
    let settle = null;
    if (op.settle === 'edge-window') {
      // settleWindow returns { frame, t0, times, boundNs }: every sample time, and the frame of the last sample.
      settle = await deps.settleWindow(op);
      afterFrame = settle ? settle.frame : null;
    }
    else if (op.idleMs) deps.idle(op.idleMs);
    const ident = commit ? deps.identityNow() : null;
    if (needsFrame && afterFrame == null) afterFrame = deps.frame();
    if (needsFrame && afterFrame == null) throw new Error(op.id + ' null frame after');
    const after = deps.capture(afterFrame, op, 'after');
    performed.push(op.id);
    return { before, after, ident, commit, settle, result: result === undefined ? null : result };
  }

  function dispatch(op, value) {
    switch (op.action) {
      case 'key': return deliver.key(op.key, op.dir, op.budget);
      case 'dial': return deliver.dial();
      case 'pose': return deliver.pose(op.poseName);
      case 'set': return deliver.set(op.setterKey, op.index, value);
      case 'mode': return deliver.mode(op.value);
      case 'mirror': return deliver.mirror(op.bytes);
      case 'enter': return deliver.enter();
      case 'setup': return deliver.setup(op.setup);
      case 'check': return undefined;
      case 'prepare': return deliver.prepare();
      case 'install': return deliver.install();
      case 'load': return deliver.load();
      case 'walk': return deliver.walk(op.pattern, !!op.optional);
      case 'home': return deliver.home(op.max);
      case 'seek': return deliver.seek(op.key, op.pattern, op.max);
      case 'seekTitle': return deliver.seekTitle(op.key, op.title, op.max, op.downIdle, op.upIdle);
      case 'plantRecord': return deliver.plantRecord(op.cells.slice());
      case 'settle': return deliver.settleNow();
      case 'switch': return deliver.switchInput(op.input, op.value);
      case 'subdial': return deliver.subdial(op.which);
      case 'flip': return deliver.flip();
      default: throw new Error('action ' + op.action);
    }
  }

  return {
    perform,
    delivering: () => delivering,
    deliveries: () => deliveries,
    refused: () => refused,
    performed: () => performed.slice(),
  };
}
