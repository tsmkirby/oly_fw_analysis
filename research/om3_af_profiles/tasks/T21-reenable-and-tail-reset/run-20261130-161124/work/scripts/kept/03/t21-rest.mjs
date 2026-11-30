// Start 03. Revised re-enable (settle before the menu exit) and the tail reset, one process.
import { runReenable } from './t21-reenable.mjs';
import { runTail } from './t21-tail.mjs';

const re = await runReenable();
const tail = await runTail();
process.stdout.write('T21 rest reenable ' + re + ' tail ' + tail + '\n');
process.exit(re && tail ? 0 : 1);
