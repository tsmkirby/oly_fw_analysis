// Start 04. Question 1 only: candidate edges, then three hook-free sessions so each
// mode-page entry is the first one of that boot.
import { runReenable } from './t21-reenable.mjs';

const re = await runReenable();
process.stdout.write('T21 q1b ' + re + '\n');
process.exit(re ? 0 : 1);
