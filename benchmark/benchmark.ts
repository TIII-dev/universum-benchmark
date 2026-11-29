import { chromium } from 'playwright';
import { gzipSync } from 'node:zlib';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const count = Number(Bun.argv[2] ?? 1000);
const selected = Bun.argv[3];
if (![1000, 10000, 100000, 1000000].includes(count)) throw new Error('Choose 1000, 10000, 100000 or 1000000 rows.');
if (!await Bun.file('dist/react/index.html').exists()) throw new Error('Build browser benchmarks first with bun run build.');
const hasUniversum = await Bun.file('dist/universum/index.html').exists();
if (!hasUniversum) console.error('Universum is omitted: initialize its private submodule, install dependencies, and rebuild to include it.');
const frameworks = [...(hasUniversum ? ['universum'] : []), 'react', 'angular', 'vue', 'svelte', 'solid', 'react-memo', 'vue-template'];
if (selected && !frameworks.includes(selected)) throw new Error(`Choose one of: ${frameworks.join(', ')}.`);
const warmups = count >= 100000 ? 0 : 3;
const runs = count >= 100000 ? 1 : 10;
const server = Bun.serve({ hostname: '127.0.0.1', port: 3177, async fetch(request): Promise<Response> {
  const path = new URL(request.url).pathname;
  const file = Bun.file(resolve('dist', `.${path.endsWith('/') ? `${path}index.html` : path}`));
  return await file.exists() ? new Response(file) : new Response('Not found', { status: 404 });
} });
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--js-flags=--max-old-space-size=512'] });
try {
  const results = [];
  for (const framework of (selected ? [selected] : frameworks)) {
    const page = await browser.newPage();
    await page.goto(`${server.url}${framework}/`);
    await page.waitForFunction(() => 'benchmark' in window);
    await page.evaluate(async (): Promise<void> => {
      const api = (window as unknown as { benchmark: { create: (count: number) => void; update: () => void; reverse: () => void; clear: () => void } }).benchmark;
      const settle = (): Promise<void> => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
      api.create(20); await settle();
      const original = [...document.querySelectorAll('tbody tr')];
      if (original.length !== 20) throw new Error('Preflight create failed');
      api.update(); await settle();
      const updated = [...document.querySelectorAll('tbody tr')];
      if (updated.some((row, index) => row !== original[index])) throw new Error('Preflight keyed identity failed');
      for (let index = 0; index < 20; index++) if (updated[index]?.lastElementChild?.textContent !== String(index + (index % 10 === 0 ? 1 : 0))) throw new Error('Preflight update failed');
      api.reverse(); await settle();
      const reversed = [...document.querySelectorAll('tbody tr')];
      if (reversed.length !== 20 || reversed.some((row, index) => row !== original[19 - index])) throw new Error('Preflight keyed reverse failed');
      api.clear(); await settle();
      if (document.querySelector('tbody tr')) throw new Error('Preflight clear failed');
    });
    const samples: Record<string, number[]> = { create: [], update: [], reverse: [], clear: [] };
    for (let run = 0; run < warmups + runs; run++) {
      for (const operation of ['create', 'update', 'reverse', 'clear'] as const) {
        const elapsed = await Promise.race([page.evaluate(async ({ operation, count }): Promise<number> => {
          const api = (window as unknown as { benchmark: { create: (count: number) => void; update: () => void; reverse: () => void; clear: () => void } }).benchmark;
          const start = performance.now();
          if (operation === 'create') api.create(count); else api[operation]();
          await new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
          const elapsed = performance.now() - start;
          const expected = operation === 'clear' ? 0 : count;
          if (document.querySelectorAll('tbody tr').length !== expected) throw new Error('Incorrect row count');
          if (operation === 'update' && document.querySelector('tbody tr td:last-child')?.textContent !== '1') throw new Error('Incorrect updated value');
          if (operation === 'reverse' && document.querySelector('tbody tr td')?.textContent !== `Person ${count - 1}`) throw new Error('Incorrect row order');
          return elapsed;
        }, { operation, count }), new Promise<never>((_, reject) => { setTimeout(() => reject(new Error(`${framework} ${operation} exceeded 45 seconds at ${count} rows`)), 45000).unref(); })]);
        if (run >= warmups) samples[operation]!.push(elapsed);
      }
    }
    const html = await readFile(resolve('dist', framework, 'index.html'), 'utf8');
    const files = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+\.js)"/g)].map(match => match[1]!);
    const bytes = await Promise.all(files.map(path => readFile(resolve('dist', `.${path}`))));
    results.push({ framework, samples, javascriptBytes: bytes.reduce((sum, value) => sum + value.length, 0), gzipBytes: bytes.reduce((sum, value) => sum + gzipSync(value).length, 0) });
    await page.close();
  }
  console.log(JSON.stringify({ browser: browser.version(), rows: count, warmups, runs, heapLimitMB: 512, results }, null, 2));
} finally { await browser.close(); server.stop(); }
