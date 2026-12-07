import fs from 'node:fs';
const doc = JSON.parse(fs.readFileSync('work/out/real-report.json', 'utf8'));
const lines = [];
for (const r of doc.rows) {
  const ms = Date.parse(r.end) - Date.parse(r.start);
  lines.push(r.tag + ' ' + r.mode + ' ' + ms + 'ms ' + r.start + ' ' + r.end);
}
const text = lines.join('\n') + '\n';
fs.writeFileSync('work/out/durations.txt', text);
process.stdout.write(text);
