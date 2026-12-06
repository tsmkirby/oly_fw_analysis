// Where each edge arm's zone/start check sits relative to the screen opener and the walk.
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const P = await import(pathToFileURL(path.resolve('work/harness/plan_v16.mjs')).href);
const lines = [];
const ids = ['v-k-edges', 'v-q-edgem', ...P.V29_EDGE_ARMS.flatMap((a) => ['v-k-edge-' + a[0], 'v-q-edge-' + a[0]])];
for (const id of ids) {
  const ops = P.PLAN.sessions[id].ops;
  const ix = (pred) => ops.findIndex(pred);
  const open = ix((o) => typeof o.id === 'string' && o.id.endsWith('-open-down'));
  const start = ix((o) => typeof o.id === 'string' && (o.id.endsWith('-start') || o.id.endsWith('-afon-down')));
  const walk = ix((o) => typeof o.id === 'string' && /-right0-down$/.test(o.id));
  const checks = [];
  ops.forEach((o, i) => {
    const list = o.v29Check ? (Array.isArray(o.v29Check) ? o.v29Check : [o.v29Check]) : [];
    for (const c of list) {
      if (['mirrorByte', 'edgeMatch', 'live', 'cells'].includes(c.kind) && i <= Math.max(walk, start)) {
        const extra = c.kind === 'live' ? c.key + '[' + c.index + ']=' + c.value : c.kind === 'mirrorByte' ? 'off' + c.offset + '=' + c.value : c.kind === 'cells' ? JSON.stringify(c.want) : (c.ref ? c.ref.op : '');
        checks.push(i + ':' + o.id + ':' + c.kind + ':' + extra);
      }
    }
  });
  lines.push([id, 'open', open, 'zoneOrAfon', start, ops[start] && ops[start].id, 'walk', walk, ops[walk] && ops[walk].id, 'walkAfterZone', walk > start && start >= 0].join(' '));
  for (const c of checks) lines.push('  ' + c);
}
const text = lines.join('\n') + '\n';
const fs = await import('node:fs');
fs.writeFileSync('work/out/edge-order.txt', text);
process.stdout.write(text);
