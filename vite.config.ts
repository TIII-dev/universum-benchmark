import { defineConfig } from 'vite';
import angular from '@analogjs/vite-plugin-angular';
import react from '@vitejs/plugin-react';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import solid from 'vite-plugin-solid';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'node:path';
import { existsSync } from 'node:fs';

export default defineConfig({ plugins: [angular(), svelte(), vue(), solid({ include: ['solid/**/*.tsx'] }), react({ include: ['react/**/*.tsx', 'react-memo/**/*.tsx'] })], build: { rollupOptions: { input: { ...(existsSync('node_modules/@tiii-dev/universum-js/package.json') ? { universum: resolve('universum/index.html') } : {}), react: resolve('react/index.html'), angular: resolve('angular/index.html'), vue: resolve('vue/index.html'), svelte: resolve('svelte/index.html'), solid: resolve('solid/index.html'), 'vue-template': resolve('vue-template/index.html'), 'react-memo': resolve('react-memo/index.html') } } } });
