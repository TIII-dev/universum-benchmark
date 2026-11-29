import { createApp, h, shallowRef } from 'vue';
import { makeRows, updateRows } from '../shared/data';
import type { Row } from '../shared/data';

const App = { setup() {
  const rows = shallowRef<Row[]>([]);
  Object.assign(window, { benchmark: { create: (count: number): void => { rows.value = makeRows(count); }, update: (): void => { rows.value = updateRows(rows.value); }, reverse: (): void => { rows.value = [...rows.value].reverse(); }, clear: (): void => { rows.value = []; } } });
  return () => h('table', [h('caption', 'People'), h('thead', [h('tr', ['Name', 'Team', 'Projects'].map(label => h('th', { scope: 'col' }, label)))]), h('tbody', rows.value.map(row => h('tr', { key: row.id }, [h('td', row.name), h('td', row.team), h('td', row.projects)])))]);
} };
createApp(App).mount('#root');
