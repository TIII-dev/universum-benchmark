# Universum table benchmark

Compare production builds of native three-column tables in Universum JS, React, Angular, Vue, Svelte and Solid. Browser workloads create rows, update every tenth row, reverse the list and clear it; the server workload renders the table to UTF-8 HTML. Install Bun and Google Chrome, then:

```sh
git clone https://github.com/TIII-dev/universum-benchmark.git
cd universum-benchmark
bun install
bun run build
bun run bench
bun run build:ssr
bun run bench:ssr
```

The Universum source is currently a private Git submodule. Without access to it, the build and runners explicitly omit Universum and still run the other frameworks. With access, run `git submodule update --init`, then `bun install` and rebuild to include the pinned revision. `bun run typecheck:public` checks the public code; `bun run typecheck` also checks Universum and requires that submodule.

The recorded results are local observations, not general rankings. Browser timings include two animation-frame waits and vary by environment; SSR timings include UTF-8 encoding but exclude networking and hydration. Angular's SSR measurement also includes application bootstrap and a complete HTML document. See the benchmark directories for the full method and limitations.

Run larger cases separately, for example `bun benchmark/benchmark.ts 10000 solid` or `bun benchmark/ssr/ssr.ts 10000`. Browser cases of 100,000 and 1,000,000 render all rows and can exhaust resources or time out. Raw samples and incomplete runs are in `RESULTS.md`.
