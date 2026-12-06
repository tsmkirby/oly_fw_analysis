// fake_v19 (v29, Opus 2026-12-06): gate_v17; afon_hooks_v15; the toy store writes codec v4 with link false (relations_t29_v1 judges v4). v29 sessions are not run in fake mode (exec_v23). Otherwise fake_v18.
// fake_v18 (T15 v26): gate_v16. Otherwise fake_v17.
// fake_v17 (T15 v25): afon_hooks_v14, gate_v15; the toy setter keeps 0x5a11 live, as the hook does. Otherwise fake_v16.
// fake_v16 (T15 v24): gate_v14. Otherwise fake_v15.
// fake_v15 (T15 v23, tasks/T15g-save-path-after-reset/decision.md): gate_v13; the toy seekTitle and fault seekMiss. Otherwise fake_v14.
// fake_v14 (T15 v22, tasks/T15-afon-persistence-stage/decision-code-v21.md): gate_v12; fault resetEarly. Otherwise fake_v13.
// fake_v13 (T15 v21, tasks/T15f-reset-effect-control/decision-owner.md): gate_v11; the toy reset models T15e and T15f: the cells and the half-press
// slots are kept, and the working-copy witness returns to its fresh value 2. Faults resetZero and resetNoop.
// Otherwise fake_v12.
// fake_v12 (T15 v20, tasks/T15-afon-persistence-stage/decision-run4.md): gate_v10; the toy menu lists Initialize All Settings only after the
// Reset/Initialize Settings row is entered, so a plan without that entry fails on the fake too. Otherwise fake_v11.
// fake_v11 (T15 v18, T15d): gate_v9; a toy working-copy C1 witness 0x8b54[163] that Assign saves and Recall
// restores. Otherwise fake_v10.
// fake_v10 (T15 v17): gate_v8 and afon_hooks_v13. Otherwise fake_v9.
// fake_v9 (T15 v16): gate_v7 and afon_hooks_v12. Otherwise fake_v8.
// fake_v8 (T15 v15): gate_v6 and afon_hooks_v11. Otherwise fake_v7.
// fake_v7 (T15 v14): gate_v5; a toy menu depth (OK descends, menu goes back, the save is posted when the top level
// closes), so the save sequence ends on the shooting screen as the final-screen relation requires. Otherwise fake_v6.
// Fake session adapter, v6 (T15 persistence stage). NOT EMULATOR EVIDENCE. Changes from v5:
// - the toy's mirror before any editor entry or load is all 0xFF (as the real image's), not the packed factory half;
// - toy dials step through the codec's zone domain (descriptor order) instead of +1 mod 11;
// - poses include exif8 (word 4, bank 2);
// - persistence sessions (spec.persist) get a toy 0x5b82 cell store (codec v3), a toy settle (store owed at an
//   editor exit, then a changed-record reload), toy menu texts and saves (a fresh posted M, status 0), toy C1, reset,
//   flip and art effects, a toy NVRAM document (M with the cells at offset 16, a checksum at 2..3, a constant E) that
//   seeds a later session through nvramFrom, and the persistence capture fields.
// The run-4 fixture relations cannot apply to the toy; exec_v7 does not evaluate them in fake mode (fixtures null).
// Fake session adapter, v5 (T13d v11: relations_v4; a toy reconcile: a half-press while AF-ON is held gives a
// fixed-size seed zone the converter's 1x1, as relations_v4 expects). v3 (v3: the recorder is created by the install operation, as real_v3; prepare before install
// fails). From v2: a toy camera model for pure-Node tests and freeze capture. NOT EMULATOR EVIDENCE.
// v2: edge windows sample only within the bound and report sample times; faults lateRedraw and frameOnSet; the full
// refresh record is exposed for persistence.
// Every value is computed from the toy's own state by fixed rules (writer formula, editor moves, owner rules);
// nothing is copied from an expectation, a reference record or the identity table. A run on this adapter
// is marked mode 'fake' or 'capture' by the launcher and can never satisfy a real proof (launch_v2.mjs).
// The accepted refresh_v4.mjs recorder runs unchanged on a small fake lab (observe / hook_rt / passthrough).
import { createHash } from 'node:crypto';
import { FACTORY_HALF, LAYOUT, packHalf } from '../../ref/tasks/T8b-afon-integrated-acceptance-generated/run-20261119-153249/work/scripts/lib_map_c1.mjs';
import { ALL, OWNERS, SINGLE, STOCK } from '../../ref/tasks/T9d-afon-display-size-inputs/run-20261119-202459/work/scripts/lib_valid_t9d.mjs';
import { installRefresh } from './refresh_v4.mjs';
import { createGate, guardDelivery } from './gate_v17.mjs';
import { decode, encode as encodeV4, ZONE } from './codec_v4.mjs';
const encode = (p) => encodeV4({ ...p, link: false });
import { LAYOUT as MIRROR_LAYOUT, T15_UNNAMED, mirrorOf, profileOf, recordOfCells } from './afon_hooks_v15.mjs';
import { WRITER_A } from './relations_v4.mjs';
import { seekTitle } from './navtitle_v1.mjs';

const sha = (x) => createHash('sha256').update(typeof x === 'string' ? x : JSON.stringify(x)).digest('hex');
const clone = (x) => structuredClone(x);
const NAME = Object.fromEntries(LAYOUT.map((r) => [r.key, r.half]));
const STOCK10 = [14, 2, 2, 0, 27, 0, 39, 0, 0, 0];
const ENTRY = 0x61184dd6;
const GET = 0x60063380;

export const DELIVERY_NAMES = ['key', 'press', 'dial_input', 'inject', 'g4_set', 'set', 'switch_input'];

// T15 toy persistence helpers.
const FF71 = () => new Array(71).fill(0xff);
export function halfOf71(m71) {
  const out = {};
  for (const [key, row] of Object.entries(MIRROR_LAYOUT)) {
    const name = NAME[Number(key)];
    if (!name) continue;
    out[name] = Array.from({ length: row.n }, (_, i) => (row.width === 2 ? m71[row.off + 2 * i] | (m71[row.off + 2 * i + 1] << 8) : m71[row.off + i]));
  }
  return out;
}
const TOY_NAMED = 0x0c80;
export function toyCells() { return Array.from({ length: 16 }, (_, i) => ([5, 12, 13].includes(i) ? TOY_NAMED : 0)); }
export function toyDoc(cells) {
  const M = Buffer.alloc(64);
  cells.forEach((v, i) => M.writeUInt16LE(v & 0xffff, 16 + 2 * i));
  let sum = 0;
  for (let i = 4; i < 64; i++) sum = (sum + M[i]) & 0xffff;
  M.writeUInt16LE(sum, 2);
  return { version: 1, model: 'E147', M: M.toString('base64'), E: Buffer.alloc(32, 7).toString('base64') };
}
export function toyCellsOf(doc) {
  const M = Buffer.from(doc.M, 'base64');
  return Array.from({ length: 16 }, (_, i) => M.readUInt16LE(16 + 2 * i));
}
const TOY_TEXTS = ['2.', 'AF', 'AF Target Mode', '@A02C@Custom Mode', 'C1', 'Assign', 'Recall', 'Reset/Initialize Settings', 'Initialize All Settings', 'Yes', 'Picture Mode/WB', 'Art Filter'];

// Toy writer: a fixed function of the cells at the saved bank. Same function for live and mirror cells.
export function toyWriter(c, b) {
  const pos = c.k5962[b];
  return [14 + (c.k99a1[b] & 15), 2, c.k1dd1[0] & 255, 0, c.k1dd1[1] & 255, 0, c.k84d1[0] & 255, 0, pos & 255, (pos >> 8) & 255];
}

export function toyRender(target) {
  const t = Array.from(target);
  const body = { boxes: [{ x: 400 + t[2] * 8, y: 250 + t[4] * 4, w: 19 + t[6], h: 21 }], pixels: t.reduce((a, b) => a + b, 0) * 3, n31: t[0] };
  return { ...body, sha256: sha(body) };
}

// Toy references for display relations in fake mode (the real ones are T9d files; see run_v2 real refs).
export function fakeRefs() {
  return {
    display: {
      k1eFrame: { a: toyRender(WRITER_A), b: toyRender(SINGLE) },
      k2Edges: OWNERS.map(() => toyRender(ALL)),
      k1Frame: toyRender(STOCK),
      idlePeriodMs: 100,
      boundMs: 200,
    },
  };
}

function fakeLab(clock) {
  const observers = new Map();
  const hooks = new Map();
  return {
    hooks,
    lab_time: () => clock.t,
    observe(addr, fn) { if (!observers.has(addr)) observers.set(addr, []); observers.get(addr).push(fn); },
    hook_rt(addr, fn) { hooks.set(addr, fn); },
    passthrough() {},
    fire(addr, r) { for (const fn of observers.get(addr) || []) fn(this, r); },
    ret(addr, r) { const fn = hooks.get(addr); if (fn) fn({}, r); },
  };
}

// faults: test-only switches that make the toy misbehave (each must make a run fail).
export function createFakeAdapter(faults = {}) {
  return {
    name: 'fake',
    async runSession(spec, body, env) {
      const clock = { t: 0 };
      const lab = fakeLab(clock);
      const display = spec.kind === 'display';
      const stock = spec.image === 'stock';
      const hooks = !!spec.hooks;
      const m = {
        half: clone(FACTORY_HALF), mirror: null, tail: FACTORY_HALF.k1de1.concat(FACTORY_HALF.k1df1).map((v) => v & 255),
        seedHead: null, flag: 255, owner: 255, target: STOCK10.slice(), halfTarget: STOCK10.slice(),
        size: Array.from({ length: 72 }, (_, i) => (i * 7) & 255), pose: 0, bank: 0, screen: 'shooting',
        pressed: new Set(), writer: 0, readBank: null, links: { 0x1db1: 0, 0x1dc1: 0 }, focusArg: null,
      };
      // T15 toy persistence state.
      const persistMode = !!spec.persist;
      const seedDoc = persistMode && spec.nvramFrom && env.nvramSeedFor ? env.nvramSeedFor(spec) : null;
      const P = {
        cells: seedDoc ? toyCellsOf(seedDoc) : toyCells(), armed: false, stores: 0, loads: 0, storeOwed: false, lastRecord: null,
        saves: [], menuDirty: false, c1: null, resetArmed: false, creative: false, work163: 2, rsOpen: false,
      };
      const loadToy = (why) => {
        const profile = decode(recordOfCells(P.cells));
        if (profile) { const m71 = mirrorOf(profile); m.mirror = halfOf71(m71); m.tail = m71.slice(55); }
        else { m.mirror = null; m.tail = FF71().slice(55); }
        P.lastRecord = Array.from(recordOfCells(P.cells));
        P.loads += 1;
        return profile;
      };
      const storeToy = () => {
        const bytes = encode(profileOf(mirror71()));
        let o = 0;
        for (const i of T15_UNNAMED) { P.cells[i] = bytes[o] | (bytes[o + 1] << 8); o += 2; }
        P.lastRecord = Array.from(bytes);
        P.stores += 1;
      };
      const settleToy = () => {
        if (!persistMode || !hooks) return;
        if (P.storeOwed) { P.storeOwed = false; storeToy(); }
        if (P.armed && m.flag !== 1 && JSON.stringify(Array.from(recordOfCells(P.cells))) !== JSON.stringify(P.lastRecord)) loadToy('record-changed');
      };
      const leaveToy = () => { if (persistMode && hooks && P.armed) P.storeOwed = true; };
      if (display && !stock) { m.target = ALL.slice(); m.halfTarget = ALL.slice(); }
      const live = () => m.half;
      const editCells = () => (hooks && m.flag === 1 && m.mirror ? m.mirror : m.half);
      const movePos = () => {
        const c = editCells();
        c.k5962[m.bank] = (c.k5962[m.bank] + 1053 - 117) % 1053; // v6: kept within the codec's position domain
        if (m.bank === 0) c.k88b2[0] = c.k5962[0];
      };
      // The displayed frame follows the target; with lateRedraw it changes only once the bound has passed.
      let shown = null;
      let shownFrom = 0;
      // The toy reconcile changes record bytes 4 and 6 only; the drawn frame does not follow them (T13f), so the frame
      // keeps the pre-reconcile record until the owner changes (m.drawn).
      const drawnTarget = () => (m.drawn ? m.drawn : m.target);
      const displayed = () => {
        if (!faults.lateRedraw || shown === null) return drawnTarget();
        return clock.t - shownFrom > env.refs.display.boundMs * 1e6 ? drawnTarget() : shown;
      };
      const frameOf = () => (display ? toyRender(faults.frameOnSet && m.setCount ? m.target.map((v, i) => (i === 9 ? v ^ m.setCount : v)) : displayed()) : null);
      let refresh = null;
      const tick = (ms) => {
        clock.t += ms * 1e6;
        if (refresh) {
          const ra = 0x60001000 + (clock.t % 7);
          lab.fire(ENTRY, { mdr: ra });
          if (stock) {
            lab.fire(GET, { d0: 0x88b2, d1: 0, mdr: 0x60002000 });
            lab.ret(0x60002000, { d0: 526 });
          } else if (hooks) {
            const rec = refresh.noteGetter({ t: clock.t, key: 0x88b2, index: 0, back: 0x60002000, ret: 529, refresh: refresh.currentId() }, null);
            void rec;
          }
          if (!faults.unclosedRefresh) lab.ret(ra, {});
        }
      };
      const mirror71 = () => {
        if (!m.seedHead && !m.mirror) return FF71().slice(0, 55).concat(m.tail);
        const head = m.seedHead ? m.seedHead.slice() : packHalf(m.mirror);
        return head.concat(m.tail);
      };
      const slots = () => {
        const out = [];
        for (const row of LAYOUT) for (let i = 0; i < row.n; i++) out.push({ key: row.key, index: i, value: live()[row.half][i] });
        return out;
      };
      const capture = (frame, op, when) => {
        const s = {
          slots: slots(), half: clone(live()), mirror71: mirror71(), sizeRecord: m.size.slice(), flag: m.flag,
          target: m.target.slice(), halfTarget: m.halfTarget.slice(), owner: m.owner, subject: faults.subject ? 1 : 0,
          poseWord: m.pose, screen: m.screen, edge: { status: 0, enabled: 1 },
          readBank: when === 'after' && op && op.key === 'afon' && op.dir === 'down' && hooks && !display ? m.readBank : null,
          frame: frame || null,
        };
        s.mirror = s.mirror71.slice(0, 55);
        if (persistMode) {
          s.cells5b82 = P.cells.slice();
          s.work = { 163: P.work163 };
          s.persist = hooks ? { armed: P.armed, stores: P.stores, loads: P.loads, storeOwed: P.storeOwed, lastRecord: P.lastRecord ? P.lastRecord.slice() : null } : null;
          s.saves = P.saves.map((e) => ({ ...e }));
          if (when === 'after' && op && op.screenText) { s.texts = m.screen === 'menu' ? toyTexts() : ['shooting']; s.highlight = m.screen === 'menu' ? 'AF Target Mode' : null; }
        }
        if (faults.dropField && when === 'after' && op && op.id === faults.dropField) delete s.edge;
        return s;
      };
      const toySession = {
        key: (k, d) => toyKey(k, d),
        dial_input: () => toyDial(),
        press: () => { throw new Error('toy press'); },
        set: (key, index, value) => toySet(key, index, value),
        switch_input: () => {},
      };
      function toyKey(k, d) {
        if (k === 'up') {
          if (d === 'down') {
            if (m.screen === 'shooting') m.screen = 'direct';
            movePos();
          }
        } else if (k === 'ok') {
          if (d === 'up' && m.screen === 'direct') { m.screen = 'shooting'; if (m.flag === 1) { m.flag = 0; leaveToy(); } }
          else if (d === 'up' && persistMode && m.screen === 'menu') {
            // v7 toy menu depth: OK descends one level (at most 2); at level 2 it commits the option and returns to 1.
            if ((P.depth || 0) >= 2) { P.depth = 1; P.menuDirty = true; } else P.depth = (P.depth || 0) + 1;
          }
        } else if (k === 'right' || k === 'left' || k === 'down') {
          if (k === 'down' && d === 'down' && m.screen === 'direct') { const c = editCells(); c.k5962[m.bank] = (c.k5962[m.bank] + 117) % 1053; if (m.bank === 0) c.k88b2[0] = c.k5962[0]; }
          if (k === 'right' && d === 'up' && persistMode && m.screen === 'menu') P.menuDirty = true;
        } else if (k === 'menu') {
          if (d === 'down') {
            if (m.screen === 'direct') { m.screen = 'menu'; if (m.flag === 1) { m.flag = 0; leaveToy(); } }
            else if (m.screen === 'menu' && persistMode && (P.depth || 0) > 0) P.depth -= 1; // v7: back one level
            else if (m.screen === 'menu') {
              m.screen = 'shooting';
              if (persistMode && P.menuDirty) { P.menuDirty = false; P.saves.push({ store: 'M', posted: true, status: 0 }); }
            } else if (persistMode && m.screen === 'shooting') { m.screen = 'menu'; P.depth = 0; }
          }
        } else if (k === 's1') {
          if (d === 'down') {
            m.pressed.add('s1');
            if (stock) return;
            if (display && m.pressed.has('afon') && m.seedHead && [0, 1, 2, 3, 5, 10].includes(m.seedHead[0])) {
              if (!m.drawn) m.drawn = m.target.slice();
              m.target[4] = 1; m.target[6] = 1;
            }
            if (!m.pressed.has('afon')) {
              m.owner = 1;
              const rec = display ? ALL.slice() : toyWriter(live(), m.bank);
              m.halfTarget = rec.slice();
              m.target = rec.slice();
            }
          } else {
            m.pressed.delete('s1');
            if (stock) return;
            m.owner = m.pressed.has('afon') ? 2 : 0;
          }
        } else if (k === 'afon') {
          if (d === 'down') {
            m.pressed.add('afon');
            if (stock) return;
            m.owner = 2;
            m.drawn = null;
            if (display) m.target = m.seedHead ? [0x11, 2, m.seedHead[0x20], 0, m.seedHead[0x16], 0, m.seedHead[0x17], 0, 0, 0] : ALL.slice();
            else if (hooks && persistMode && !m.mirror) m.target = ALL.slice(); // toy: no profile, the All record (T6)
            else if (hooks) {
              m.writer += 1;
              m.readBank = faults.readBank != null ? faults.readBank : m.bank;
              m.target = toyWriter(m.mirror || live(), m.bank);
              if (faults.pressByte != null) m.target[faults.pressByte] ^= 1;
            } else m.target = [14, 2, live().k99a1[m.bank] + 1, 0, 1, 0, 1, 0, 0, 0];
          } else {
            m.pressed.delete('afon');
            if (stock) return;
            m.drawn = null;
            m.owner = m.pressed.has('s1') ? 1 : 0;
            m.target = display ? ALL.slice() : toyWriter(live(), m.bank);
          }
        }
      }
      function toyDial() {
        if (m.screen === 'direct') { const c = editCells(); const at = ZONE.indexOf(c.k99a1[m.bank]); c.k99a1[m.bank] = ZONE[(at + 1) % ZONE.length]; }
        if (persistMode && P.creative) P.cells[12] = (P.cells[12] + 1) & 0xffff;
      }
      // v12: Initialize All Settings is listed only on the Reset/Initialize Settings page (entered by a walk).
      function toyTexts() { return TOY_TEXTS.filter((t) => t !== 'Initialize All Settings' || P.rsOpen); }
      function toySet(key, index, value) {
        if (key === 0x1db1 || key === 0x1dc1) { m.links[key] = value; return; }
        if (key === 0x8b54) { if (index === 163) P.work163 = value; return; } // v11: the toy working-copy C1 witness
        const name = NAME[key];
        if (!name) return;
        // v17 (tasks/T15n-editor-5871-source/decision.md): as afon_hooks_v14, 0x5a11 always goes to the live cells.
        const c = hooks && m.flag === 1 && m.mirror && key !== 0x5a11 ? m.mirror : m.half;
        c[name][index] = value;
      }
      let gate = null;
      const raw = guardDelivery(toySession, DELIVERY_NAMES, () => !!gate && gate.delivering(), 'fake.s');
      const deliver = {
        key: (k, d) => { shown = m.target.slice(); shownFrom = clock.t; const r = raw.key(k, d); settleToy(); return r; },
        dial: () => { const r = raw.dial_input('main', 1); settleToy(); return r; },
        pose: (name) => {
          m.pose = { landscape: 1, exif6: 2, exif8: 4 }[name]; m.bank = { 1: 0, 2: 4, 4: 2 }[m.pose];
          if (faults.loseLink && name === 'exif6') m.links[0x1db1] = 0;
        },
        set: (key, index, value) => { m.setCount = (m.setCount || 0) + 1; return raw.set(key, index, value); },
        mode: (v) => { m.flag = v; },
        mirror: (bytes) => { m.seedHead = Array.from(bytes); },
        enter: () => {
          if (m.flag === 1) throw new Error('enter while the flag is set');
          m.flag = 1;
          if (!m.mirror) m.mirror = clone(live());
          m.tail = FACTORY_HALF.k1de1.concat(FACTORY_HALF.k1df1).map((v) => v & 255);
        },
        setup: (name) => {
          if (name === 'lever') raw.switch_input('lever', 1);
          if (name === 'focus-arg') { m.focusArg = 0x2a; return m.focusArg; }
          return undefined;
        },
        install: () => {
          if (spec.kind !== 'display') throw new Error('install outside a display session');
          if (refresh) throw new Error('install twice');
          if (spec.recorder) refresh = installRefresh({ l: lab, native: (a) => a }, { hookGetter: stock, phase: () => 'edges', category: () => null });
          return { recorder: !!refresh };
        },
        // T15 toy deliveries.
        load: () => { if (!persistMode || !hooks) throw new Error('load outside a persistence session with the hook'); P.armed = true; return { decoded: !!loadToy('load-op') }; },
        walk: (pattern, optional) => {
          const re = new RegExp(pattern);
          const texts = m.screen === 'menu' ? toyTexts() : [];
          const hit = texts.find((t) => re.test(t));
          if (!hit) { if (optional) return { skipped: true }; throw new Error('walk: no row matches ' + pattern); }
          if (hit === 'Assign') P.c1 = { half: clone(m.half), work163: P.work163 };
          else if (hit === 'Recall' && P.c1) { m.half = clone(P.c1.half); P.work163 = P.c1.work163; }
          else if (hit === 'Reset/Initialize Settings') P.rsOpen = true;
          // v14 fault resetEarly (Sol correction 1): navigation restores the witness and the confirmation does nothing.
          else if (hit === 'Initialize All Settings') { P.resetArmed = true; if (faults.resetEarly) P.work163 = 2; }
          // v13 (T15e, T15f): the stock reset keeps 0x5b82 and the 63 half-press slots, and restores the working copy.
          // Faults: resetZero is the old expectation (cells zeroed), resetNoop a reset that does nothing.
          else if (hit === 'Yes' && P.resetArmed) { P.resetArmed = false; if (faults.resetZero) P.cells = new Array(16).fill(0); if (!faults.resetNoop && !faults.resetEarly) P.work163 = 2; }
          settleToy();
          return { row: hit };
        },
        home: () => { if (m.screen !== 'shooting') m.screen = 'shooting'; P.depth = 0; P.rsOpen = false; settleToy(); return { presses: 0 }; },
        seek: (key, pattern) => { if (m.screen !== 'menu') throw new Error('seek outside the menu'); const re = new RegExp(pattern); const hit = toyTexts().find((t) => re.test(t)); if (!hit) throw new Error('seek: no match'); return { found: hit, presses: 0 }; },
        // v15: the toy menu has one page; seekTitle reads its title (fault seekMiss: the title never matches).
        seekTitle: (key, title, max, downIdle, upIdle) => {
          if (m.screen !== 'menu') throw new Error('seekTitle outside the menu');
          const r = seekTitle({ texts: () => (faults.seekMiss ? [] : toyTexts()), key: () => {}, idle: (ms) => { clock.t += ms * 1e6; } }, key, title, max, downIdle, upIdle);
          return { title: r.title, presses: r.presses };
        },
        switchInput: (name, value) => { if (name === 'creative_dial') P.creative = value === 3; raw.switch_input(name, value); },
        subdial: () => { if (P.creative) P.cells[12] = (P.cells[12] + 1) & 0xffff; },
        flip: () => { P.cells[0] ^= 1; settleToy(); return { flipped: P.cells[0] }; },
        prepare: () => {
          if (spec.recorder && !refresh) throw new Error('prepare before install');
          tick(env.refs.display.idlePeriodMs);
          if (refresh) refresh.sample(toyRender(m.target), clock.t);
        },
      };
      gate = createGate(spec.id, deliver, {
        capture,
        frame: () => frameOf(),
        idle: (ms) => { clock.t += ms * 1e6; },
        settleWindow: async () => {
          const t0 = clock.t;
          const boundNs = env.refs.display.boundMs * 1e6;
          const times = [];
          let shot = null;
          while (clock.t + 25e6 <= t0 + boundNs || faults.sampleLate) {
            tick(25);
            shot = toyRender(faults.frameDrift ? displayed().map((v) => v ^ 1) : displayed());
            times.push(clock.t);
            if (refresh) refresh.sample(shot, clock.t);
            if (faults.sampleLate && clock.t > t0 + boundNs) break;
          }
          return { frame: shot, t0, times, boundNs };
        },
        identityNow: () => ({ title: sha('title:' + m.screen + (faults.title ? ':x' : '')), highlight: null, screen: m.screen }),
        presence: env.presence,
        requireFrame: (op) => !!op.requireFrame,
      });
      const observe = {
        hooksRefresh: () => {},
        markReads: () => {},
        armWatches: () => {},
        poseWatch: () => (faults.poseLeak ? ['5962@fake'] : []),
        readGetter: (key) => m.links[key] ?? 0,
        writerCount: () => m.writer + (faults.writerExtra || 0),
        refreshProblems: () => {
          const problems = refresh ? refresh.problems() : ['no recorder'];
          return { problems, windows: refresh ? refresh.windows.length : 0, calls: refresh ? refresh.windows.reduce((n, w) => n + w.calls.length, 0) + refresh.outside.length : 0, outside: refresh ? refresh.outside.length : 0 };
        },
        shot: () => ({ file: null }),
        refreshRecord: () => (refresh ? { windows: refresh.windows, outside: refresh.outside, orphans: refresh.orphans, samples: refresh.samples } : { windows: [], outside: [], orphans: [], samples: [] }),
        guarded: toySession,
      };
      await body({ gate, observe });
      if (persistMode && env.onNvram) env.onNvram(spec, toyDoc(P.cells), seedDoc ? createHash('sha256').update(JSON.stringify(seedDoc)).digest('hex') : null);
    },
  };
}
