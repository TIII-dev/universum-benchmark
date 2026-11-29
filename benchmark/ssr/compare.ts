import { resolve } from 'node:path';
import { makeRows } from '../../shared/data';
import type { Row } from '../../shared/data';

const [oldPath, newPath, ...extra] = Bun.argv.slice(2);
if (!oldPath || !newPath || extra.length) throw new Error('Pass the old and new compiled Universum SSR bundle paths.');
const before = (await import(resolve(oldPath))).render as (rows: Row[]) => string;
const after = (await import(resolve(newPath))).render as (rows: Row[]) => string;
const encoder = new TextEncoder();
for (const count of [1000, 10000]) {
  const rows = makeRows(count);
  rows[0]!.name = `<script>'"&`;
  if (before(rows) !== after(rows)) throw new Error('The old and new rendered HTML differ.');
  const samples: Record<string, number[]> = { before: [], after: [] };
  for (let run = 0; run < 20; run++) {
    const order: [string, typeof before][] = run % 2 ? [['after', after], ['before', before]] : [['before', before], ['after', after]];
    for (const [name, render] of order) {
      const start = performance.now();
      const bytes = encoder.encode(render(rows)).length;
      const elapsed = performance.now() - start;
      if (!bytes) throw new Error('The renderer returned empty HTML.');
      if (run >= 5) samples[name]!.push(elapsed);
    }
  }
  const median = (numbers: number[]): number => [...numbers].sort((a, b) => a - b)[7]!;
  console.log(JSON.stringify({ count, before: median(samples.before!), after: median(samples.after!), samples }));
}
