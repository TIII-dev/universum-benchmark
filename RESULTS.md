# Local baseline

## Server table optimization

The current framework revision `23d2616` renders table rows without creating temporary server components for each cell. In an interleaved local comparison of compiled Universum bundles, the old and new HTML matched byte for byte, including hydration markers and escaped content. After five warmups, medians of fifteen samples including UTF-8 encoding were:

| Rows | Before (`4881799`) | After (`23d2616`) |
|---:|---:|---:|
| 1,000 | 16.67 ms | 1.02 ms |
| 10,000 | 167.55 ms | 8.73 ms |

The paired run alternated order within one Bun 1.4.4 process on the same Windows Intel i5-12450H workstation; raw observations are in `results-ssr-paired.jsonl`. It measures this table workload, not all SSR use cases. The separately run six-framework measurements in `results-ssr-1000-optimized.json` and `results-ssr-10000-optimized.json` are subject to fixed-order and run-to-run variability. Angular includes a full document and application bootstrap; output markup differs across frameworks.

## Server rendering and keyed reversal

One local run on Windows with Bun 1.4.4 and an Intel i5-12450H, using the pinned Universum revision `4881799`. The server figures below are medians in milliseconds for ten samples after three warmups, including UTF-8 encoding; see `results-ssr-1000.json` and `results-ssr-10000.json` for samples and output sizes. These measurements use production-compiled implementations in one process, with fixed framework order. Angular includes per-render application bootstrap and a complete HTML document; other frameworks render fragments. The generated markup and hydration support differ, so these are workload observations, not an overall ranking.

| Framework | SSR 1,000 | SSR 10,000 |
|---|---:|---:|
| Universum | 11.43 | 147.06 |
| React | 0.92 | 9.75 |
| Angular | 9.03 | 57.83 |
| Vue | 0.19 | 1.24 |
| Svelte | 0.22 | 1.86 |
| Solid | 0.33 | 3.13 |

The browser suite now includes a full keyed reversal after each update and checks node identity during preflight. `results-1000-reverse.json` contains one headless Chrome 158 run with ten samples after three warmups. Its two animation-frame waits and fixed framework order limit interpretation. Solid's initial create now assigns the array directly; updates and reversal reconcile IDs. This run and the SSR results use revised implementations and are not directly comparable to the earlier measurements below.

**Method correction:** Results below were recorded before the harness moved DOM verification outside the timed interval. They include the cost of `querySelectorAll` after rendering and must not be compared directly with newer runs. They are retained as historical data, not as current framework rankings.

## Corrected timing, 10,000 rows

One sequential run of six implementations, ten samples after three warmups; verification occurs after the measured interval. Times are medians in milliseconds, including two animation-frame waits. Raw samples: `results-10000-verify-excluded.json`.

| Framework | Create | Update | Clear |
|---|---:|---:|---:|
| Universum | 372.5 | 64.6 | 34.8 |
| React | 353.2 | 36.4 | 40.0 |
| Angular | 369.4 | 52.9 | 39.8 |
| Vue | 356.8 | 58.7 | 37.8 |
| Svelte | 373.6 | 55.2 | 33.4 |
| Solid | 435.7 | 68.5 | 33.0 |

This run is not a general ranking: implementations differ, framework order is fixed, and two-frame waits and headless browser rendering affect the result. It does not measure interaction-to-paint, memory, virtualization, or AG Grid. React does not use React Compiler or memoized rows, and Vue uses render functions rather than compiled templates. Both deserve separately measured optimized variants.

Two separately run alternatives at 10,000 rows, under the corrected method: Vue's compiled template measured **358.7 / 64.0 / 38.4 ms**, and React with memoized row components measured **343.8 / 16.1 / 37.3 ms** for create / update / clear. These are separate later runs; do not treat differences against the sequential baseline as controlled speedups. Both pass the same content and keyed-identity preflight. Files: `results-10000-vue-template.json` and `results-10000-react-memo.json`.

## Six frameworks, 10,000 rows

Later sequential run of all six using the current local Universum table implementation, Chrome 158, a 512 MB JS heap limit, three warmups and ten samples. Medians are milliseconds, including two animation-frame waits and DOM checks. Raw data: `results-10000-all.json`.

| Framework | Create | Update every tenth | Clear | JS gzip bytes |
|---|---:|---:|---:|---:|
| Universum | 349.2 | 67.8 | 36.9 | 3,508 |
| React | 175.0 | 57.5 | 48.3 | 68,933 |
| Angular | 378.3 | 55.4 | 46.0 | 34,923 |
| Vue | 349.0 | 57.2 | 36.3 | 25,710 |
| Svelte | 362.1 | 52.1 | 32.8 | 16,966 |
| Solid | 426.2 | 66.3 | 30.5 | 6,940 |

The implementations preserve keyed row identity but use framework-specific state and rendering strategies. They are not feature-equivalent grid libraries. A single sequential headless run cannot establish a general performance ranking; bundle sizes include only the JavaScript loaded by these simple example pages.

Measured on Windows, Intel Core i5-12450H, approximately 16 GB RAM, Chrome headless 158.0.8127.38, Bun 1.4.4. Universum commit `76ae18b`, React 19.3.1, Angular 22.3.0, Vite 8.4.0. One sequential run, three warmups and ten samples per operation; medians below are milliseconds including two animation-frame waits.

| Framework | Create 1,000 | Update every tenth | Clear | JS bytes | gzip bytes |
|---|---:|---:|---:|---:|---:|
| Universum | 56.4 | 63.1 | 19.0 | 7,026 | 3,125 |
| React | 42.3 | 19.4 | 31.0 | 219,748 | 68,933 |
| Angular | 43.1 | 17.9 | 29.8 | 105,197 | 34,923 |

These numbers describe this machine and one small native table, not overall framework performance or AG Grid functionality. Universum currently replaces all rows on changes; React and Angular retain keyed rows. This explains a material difference in work, and is a limitation of the current table implementation. Frame scheduling adds a floor to each measurement; results need repetitions across browsers, workloads and devices before making public generalizations. See `results.json` for raw observations and `benchmark/benchmark.md` for the full method.

## After keyed row reconciliation

One later run with the same browser, machine and methodology, using the local keyed-table changes (raw samples: `results-after.json`):

| Framework | Create 1,000 | Update every tenth | Clear | gzip bytes |
|---|---:|---:|---:|---:|
| Universum | 58.9 | 19.8 | 30.8 | 3,409 |
| React | 41.7 | 21.0 | 31.1 | 68,933 |
| Angular | 41.5 | 19.3 | 31.4 | 34,923 |

These are single-run comparisons with frame scheduling noise, not proof of a general ranking. The original baseline paragraph describes the earlier implementation, not the keyed version.

## After native table row creation

The next local run keeps keyed updates but creates plain native DOM rows on the browser path. Server rendering and hydration still use managed components. Raw samples: `results-fast.json`.

| Framework | Create 1,000 | Update every tenth | Clear | gzip bytes |
|---|---:|---:|---:|---:|
| Universum | 41.4 | 23.6 | 30.9 | 3,508 |
| React | 38.0 | 19.8 | 30.4 | 68,933 |
| Angular | 43.9 | 18.7 | 30.7 | 34,923 |

These are medians of ten samples from one sequential run including two animation-frame waits. There is no basis for a general performance ranking from this result.

## Larger, non-virtualized tables

Same machine and browser, with a 512 MB JavaScript heap limit and a 45-second limit per operation. Each row contains three cells. Times include frame waits and DOM correctness checks; 10,000 rows uses 3 warmups and 10 samples (medians), while 100,000 rows is one cold sample per framework. These are different run conditions and should not be compared directly across row counts.

| Rows | Framework | Create | Update every tenth | Clear |
|---:|---|---:|---:|---:|
| 10,000 | Universum | 346.9 ms | 56.3 ms | 32.5 ms |
| 10,000 | React | 174.4 ms | 47.3 ms | 49.3 ms |
| 10,000 | Angular | 355.3 ms | 53.6 ms | 39.8 ms |
| 100,000 | Universum | 4,060.6 ms | 688.4 ms | 393.5 ms |
| 100,000 | React | exceeded 45 seconds on create | not run | not run |
| 100,000 | Angular | 3,803.9 ms | 607.8 ms | 412.6 ms |
| 1,000,000 | All three | exceeded 45 seconds on create | not run | not run |

The React timeout is a bounded-run failure, not a measured completion time. The million-row tests did not complete; there are no valid update or clear timings at that scale. The JavaScript heap setting is not a total browser or DOM memory limit. These tests render every row and do not test virtualization; use virtual scrolling or pagination for such datasets. Raw completed observations are in `results-10000.json`, `results-100000-universum.json`, and `results-100000-angular.json`.

## Vue, Svelte and Solid additions

Separate later runs on the same machine and browser; Vue 3.5.46, Svelte 5.59.2 and Solid 1.9.20. They use keyed rows and pass a preflight identity and content check. Counts up to 10,000 are medians of ten measured cycles after three warmups; 100,000 is a single cold sample. Timings include frame waits and DOM checks, in milliseconds. The JavaScript gzip size includes shared chunks and represents only this example.

| Rows | Framework | Create | Update every tenth | Clear | JS gzip bytes |
|---:|---|---:|---:|---:|---:|
| 1,000 | Vue | 45.0 | 15.8 | 30.8 | 25,710 |
| 1,000 | Svelte | 43.6 | 16.6 | 30.9 | 16,966 |
| 1,000 | Solid | 41.0 | 18.4 | 31.0 | 6,940 |
| 10,000 | Vue | 359.3 | 57.3 | 35.3 | 25,710 |
| 10,000 | Svelte | 363.4 | 55.4 | 33.1 | 16,966 |
| 10,000 | Solid | 429.7 | 65.3 | 33.8 | 6,940 |
| 100,000 | Vue | 4,019.3 | 807.5 | 361.5 | 25,710 |
| 100,000 | Svelte | 4,241.5 | 527.9 | 279.1 | 16,966 |
| 100,000 | Solid | 4,714.8 | 598.8 | 272.8 | 6,940 |
| 1,000,000 | All three | exceeded 45 seconds on create | not run | not run | — |

Solid uses store reconciliation by ID so its rows retain DOM identity when row objects are replaced; Vue uses shallow state, and Svelte uses raw state. These later runs were not interleaved with the earlier framework runs, so machine load, ordering and browser state limit direct comparisons. See `results-<rows>-<framework>.json` for individual raw samples. These figures are not evidence that any framework is generally faster.
