import { chromium } from 'playwright';
import { resolve } from 'node:path';

const server = Bun.serve({ hostname: '127.0.0.1', port: 3177, async fetch(request): Promise<Response> {
  const path = new URL(request.url).pathname;
  const file = Bun.file(resolve('dist', `.${path.endsWith('/') ? `${path}index.html` : path}`));
  return await file.exists() ? new Response(file) : new Response('Not found', { status: 404 });
} });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const page = await browser.newPage();
  await page.goto(`${server.url}universum/`);
  await page.waitForFunction(() => 'benchmark' in window);
  const client = await page.context().newCDPSession(page);
  await client.send('Profiler.enable');
  await client.send('Profiler.setSamplingInterval', { interval: 100 });
  await client.send('Profiler.start');
  await page.evaluate((): void => { (window as unknown as { benchmark: { create: (count: number) => void } }).benchmark.create(10000); });
  const { profile } = await client.send('Profiler.stop');
  const hits = new Map<string, number>();
  for (const node of profile.nodes) {
    if (!node.hitCount) continue;
    const name = node.callFrame.functionName || '(anonymous)';
    hits.set(name, (hits.get(name) ?? 0) + node.hitCount);
  }
  console.log(JSON.stringify([...hits].sort((a, b) => b[1] - a[1]).slice(0, 20)));
} finally { await browser.close(); server.stop(); }
