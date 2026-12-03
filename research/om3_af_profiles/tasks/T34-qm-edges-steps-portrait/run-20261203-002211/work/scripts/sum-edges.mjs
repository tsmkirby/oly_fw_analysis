import { readFileSync } from 'node:fs';
const j = JSON.parse(readFileSync(process.argv[2], 'utf8'));
for (const z of j.zones) {
  const name = z.zone && z.zone.name;
  if (z.error) { console.log(name, 'ERROR', z.error.split('\n')[0]); continue; }
  console.log('ZONE', name, 'code', z.selected && z.selected.zone0, 'reached', z.selected && z.selected.reached, 'step', z.selected && z.selected.step, 'kind', z.selected && z.selected.kind, 'size0', z.selected && z.selected.size && z.selected.size.slice(0, 2));
  for (const edge of ['right', 'left', 'up', 'down']) {
    const e = z.edges[edge];
    const seq = e.walk.steps.map((s) => s.index + (s.probe ? ' b' + s.probe.boundIn + '>' + s.probe.boundOut + (s.probe.boundChanged ? '*' : '') + ' a' + s.probe.adjustIn + '>' + s.probe.adjustOut + (s.probe.adjustChanged ? '*' : '') + ' sel' + s.probe.select + ' n' + s.probe.boundN + '/' + s.probe.adjustN : '')).join(' | ');
    console.log(' ', edge, 'seed', e.seed, 'read', e.seeded && e.seeded.live, 'stop', e.walk.stop && e.walk.stop.index, 'c' + (e.walk.stop && e.walk.stop.col), 'r' + (e.walk.stop && e.walk.stop.row));
    console.log('   ', seq);
  }
}
