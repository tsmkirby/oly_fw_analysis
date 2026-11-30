process.env.OM_EMU_MODEL = 'E147';
const e = await import('../../om-emu/emu/checks/lib/env.mjs');
import fs from 'node:fs';
for (const [n, p] of [['ORIGINAL', e.ORIGINAL], ['BLOCK', e.BLOCK], ['NAND', e.NAND]]) {
  process.stdout.write(n + ' ' + (!!p && fs.existsSync(p)) + ' ' + p + '\n');
}
