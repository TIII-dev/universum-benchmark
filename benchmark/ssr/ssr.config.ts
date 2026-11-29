import { defineConfig } from 'vite';
import angular from '@analogjs/vite-plugin-angular';
import react from '@vitejs/plugin-react';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import solid from 'vite-plugin-solid';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'node:path';
import { existsSync } from 'node:fs';

export default defineConfig({
  plugins: [angular(), svelte(), vue(), solid({ ssr: true, include: ['benchmark/ssr/solid.tsx'] }), react({ include: ['benchmark/ssr/react.tsx'] })],
  ssr: { noExternal: [/^@angular\//] },
  build: {
    ssr: true, outDir: 'dist-ssr',
    rollupOptions: { input: { ...Object.fromEntries(['react', 'vue', 'svelte', 'solid', ...(existsSync('node_modules/@tiii-dev/universum-js/package.json') ? ['universum'] : [])].map(name => [name, resolve(`benchmark/ssr/${name}.${name === 'react' || name === 'solid' ? 'tsx' : 'ts'}`)])), angular: resolve('angular/ssr.ts') } },
  },
});
