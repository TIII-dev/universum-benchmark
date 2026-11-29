import { mount } from '@tiii-dev/universum-js/component';
import { state } from '@tiii-dev/universum-js/reactivity';
import { table } from '@tiii-dev/universum-js/table';
import { makeRows, updateRows } from '../shared/data';

const rows = state(makeRows(0));
mount(document.getElementById('root')!, table({ caption: 'People', rows, key: row => row.id, columns: [
  { label: 'Name', value: row => row.name }, { label: 'Team', value: row => row.team }, { label: 'Projects', value: row => row.projects },
] }));
Object.assign(window, { benchmark: { create: (count: number): void => { rows.value = makeRows(count); }, update: (): void => { rows.value = updateRows(rows.value); }, reverse: (): void => { rows.value = [...rows.value].reverse(); }, clear: (): void => { rows.value = []; } } });
