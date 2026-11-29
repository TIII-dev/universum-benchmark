import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import Table from './vue-table.vue';
import type { Row } from '../../shared/data';

export const render = (rows: Row[]): Promise<string> => renderToString(createSSRApp(Table, { rows }));
