# Universum table benchmark

Six production browser applications render the same native three-column table: Universum JS, React, Angular, Vue, Svelte and Solid. Clone with `git clone --recurse-submodules`; access to the private Universum repository is required. Run `bun install`, `bun run build`, then `bun run bench`. Angular is ahead-of-time compiled and zoneless; React uses a production build. The Universum dependency is pinned by the Git submodule. Install Google Chrome for the benchmark runner.

The methodology, validation and limitations are in `benchmark/benchmark.md`. `results.json` contains one local run's raw samples; rerun after any change. The bundle size includes JavaScript chunks used by the test page and does not imply feature equivalence. No data-grid library is tested.

Run larger cases separately, for example `bun benchmark/benchmark.ts 100000 universum`. Counts 10000, 100000 and 1000000 are supported; the latter two can exhaust resources or time out. Results and incomplete runs are recorded in `RESULTS.md`.
