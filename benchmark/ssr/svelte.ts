import { render as renderComponent } from 'svelte/server';
import Table from './svelte-table.svelte';
import type { Row } from '../../shared/data';

export const render = (rows: Row[]): string => renderComponent(Table, { props: { rows } }).body;
