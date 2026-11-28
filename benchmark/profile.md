# Universum create profile

Run `bun run build` and `bun benchmark/profile.ts`. Requires Google Chrome. Starts a local server and headless Chrome, samples CPU during one synchronous create of 10,000 rows, and prints the twenty hottest sampled function names with hit counts. It writes no files. The profile is a diagnostic sample, not an end-to-end or comparative timing; minification can obscure function names and browser-native work may not be attributed to JavaScript functions.
