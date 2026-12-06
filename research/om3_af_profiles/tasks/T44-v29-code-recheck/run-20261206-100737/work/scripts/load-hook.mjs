import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

let logPath;
export function initialize(data) {
  logPath = data && data.log;
}

export async function load(url, context, nextLoad) {
  const result = await nextLoad(url, context);
  if (logPath && url.startsWith('file:')) {
    try {
      const p = fileURLToPath(url);
      const b = fs.readFileSync(p);
      fs.appendFileSync(logPath, JSON.stringify({ path: p, sha256: createHash('sha256').update(b).digest('hex'), bytes: b.length }) + '\n');
    } catch (e) {
      fs.appendFileSync(logPath, JSON.stringify({ url, error: String(e && e.message ? e.message : e) }) + '\n');
    }
  }
  return result;
}
