# Universum benchmark

- Use Bun. Run `bun run typecheck`, `bun run build`, and `bun run build:ssr` after relevant changes; `bun run typecheck:public` works without the private Universum submodule.
- The public repository can run the other frameworks without `vendor/universum-js`. With access, initialize the submodule and install dependencies before building; keep its pinned revision explicit.
- Compare equivalent workloads using production builds and each framework's appropriate idioms. Preserve correctness, escaping, keyed identity, and reorder preflight checks.
- Run browser and SSR benchmarks separately; see `benchmark/benchmark.md` and `benchmark/ssr/ssr.md` for commands and limits. Record raw samples, revisions and conditions, and distinguish failures from timings. Do not claim a general ranking from a single local run.
