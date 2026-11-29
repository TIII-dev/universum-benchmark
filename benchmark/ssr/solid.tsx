/** @jsxImportSource solid-js */
import { For } from 'solid-js';
import { renderToString } from 'solid-js/web';
import type { Row } from '../../shared/data';

export const render = (rows: Row[]): string => renderToString(() => <table><caption>People</caption><thead><tr><th scope="col">Name</th><th scope="col">Team</th><th scope="col">Projects</th></tr></thead><tbody><For each={rows}>{row => <tr><td>{row.name}</td><td>{row.team}</td><td>{row.projects}</td></tr>}</For></tbody></table>);
