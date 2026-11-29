import { renderToString } from '@tiii-dev/universum-js/server';
import { table } from '@tiii-dev/universum-js/table';
import type { Row } from '../../shared/data';

export const render = (rows: Row[]): string => renderToString(() => table({ caption: 'People', rows, key: row => row.id, columns: [
  { label: 'Name', value: row => row.name }, { label: 'Team', value: row => row.team }, { label: 'Projects', value: row => row.projects },
] }));
