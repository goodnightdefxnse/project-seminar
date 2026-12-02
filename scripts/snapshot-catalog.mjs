import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';

const backend = resolve(process.argv[2] ?? '../apple-store-backend');
const origin = 'http://localhost:1452';
const output = 'dist/site/catalog-data';
const server = spawn(process.execPath, ['dist/index.js'], {
  cwd: backend, env: { ...process.env, DATABASE_URL: 'file:./dev.db' }, stdio: 'inherit',
});

try {
  let products;
  for (let attempt = 0; attempt < 30; attempt++) {
    if (server.exitCode !== null) throw new Error('Backend stopped early');
    try {
      const response = await fetch(origin + '/api/products/', { signal: AbortSignal.timeout(2000) });
      const data = await response.json();
      if (response.ok && Array.isArray(data) && data.length) {
        products = data;
        break;
      }
    } catch {
      // The server might still be starting.
    }
    await wait(1000);
  }
  if (!products) throw new Error('The backend did not return products');

  await mkdir(output + '/image', { recursive: true });
  const imagePaths = new Set(products.flatMap(product => product.images ?? [])
    .filter(path => /^image\/[a-z\d_.-]+\.(jpg|jpeg|webp|png)$/i.test(path)));
  for (const path of imagePaths) {
    const response = await fetch(origin + '/' + path);
    if (response.ok) await writeFile(output + '/' + path, Buffer.from(await response.arrayBuffer()));
  }
  await writeFile(output + '/products.json', JSON.stringify(products));
  console.log('Saved', products.length, 'products from the backend API');
} finally {
  server.kill();
}

