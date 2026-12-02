import { cp, mkdir, writeFile } from 'node:fs/promises';

await mkdir('dist/site', { recursive: true });
await Promise.all([
  cp('angular-app/dist/browser', 'dist/site/angular', { recursive: true }),
  cp('vue-app/dist', 'dist/site/vue', { recursive: true }),
  writeFile('dist/site/.nojekyll', ''),
  writeFile('dist/site/index.html', `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Cyber store</title><style>
body{font:1rem system-ui;max-width:38rem;margin:15vh auto;padding:0 1.5rem;color:#171717}
a{display:inline-block;margin:0 1rem 1rem 0;padding:.75rem 1.25rem;border-radius:.5rem;background:#171717;color:#fff}
</style></head><body><h1>Cyber store</h1><p>Choose an implementation of the store.</p><a href="./angular/">Angular</a><a href="./vue/">Vue</a></body></html>`),
]);

