import fs from 'node:fs';

const log = new URL('../out/loads-test.txt', import.meta.url);
export async function resolve(specifier, context, nextResolve) {
  const resolved = await nextResolve(specifier, context);
  if (resolved && typeof resolved.url === 'string' && resolved.url.startsWith('file:')) {
    fs.appendFileSync(log, resolved.url + '\n');
  }
  return resolved;
}
