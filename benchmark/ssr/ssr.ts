import { resolve } from 'node:path';
import { makeRows } from '../../shared/data';
import type { Row } from '../../shared/data';

process.env.NODE_ENV = 'production';
const count = Number(Bun.argv[2] ?? 1000);
if (![1000, 10000].includes(count)) throw new Error('Choose 1000 or 10000 rows.');
if (!await Bun.file('dist-ssr/react.js').exists()) throw new Error('Build server benchmarks first with bun run build:ssr.');
const hasUniversum = await Bun.file('dist-ssr/universum.js').exists();
if (!hasUniversum) console.error('Universum is omitted: initialize its private submodule, install dependencies, and rebuild to include it.');
const frameworks = [...(hasUniversum ? ['universum'] : []), 'react', 'angular', 'vue', 'svelte', 'solid'];
const rows = makeRows(count);
rows[0]!.name = '<script>&';
const encoder = new TextEncoder();
const results = [];
for (const framework of frameworks) {
  const module = await import(resolve('dist-ssr', `${framework}.js`)) as { render: (rows: Row[]) => string | Promise<string> };
  const verify = (html: string): void => {
    if ((html.match(/<tr(?:\s|>)/g) ?? []).length !== count + 1 || !html.includes('Person 999') || html.includes('<script>') || !/&lt;script(?:&gt;|>)&amp;/.test(html)) {
      throw new Error(`${framework} returned invalid or unescaped table HTML.`);
    }
  };
  const initial = await module.render(rows);
  verify(initial);
  const samples = [];
  for (let run = 0; run < 13; run++) {
    const start = performance.now();
    const html = await module.render(rows);
    const htmlBytes = encoder.encode(html).length;
    const elapsed = performance.now() - start;
    if (htmlBytes === 0) throw new Error(`${framework} produced an empty response.`);
    verify(html);
    if (run >= 3) samples.push(elapsed);
  }
  const ordered = [...samples].sort((left, right) => left - right);
  results.push({ framework, medianMs: (ordered[4]! + ordered[5]!) / 2, htmlBytes: encoder.encode(initial).length, samples });
}
console.log(JSON.stringify({ runtime: `Bun ${Bun.version}`, rows: count, warmups: 3, runs: 10, results }, null, 2));
