import { register } from 'node:module';

register(new URL('./load-hook.mjs', import.meta.url).href, {
  parentURL: import.meta.url,
  data: { log: process.env.LOAD_LOG },
});
