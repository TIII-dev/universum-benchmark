/** @jsxImportSource solid-js */
import { For } from 'solid-js';
import { createStore, reconcile } from 'solid-js/store';
import { render } from 'solid-js/web';
import { makeRows, updateRows } from '../shared/data';
import type { Row } from '../shared/data';

const App = (): ReturnType<typeof renderTable> => {
  const [state, setState] = createStore<{ rows: Row[] }>({ rows: [] });
  Object.assign(window, { benchmark: { create: (count: number): void => setState('rows', makeRows(count)), update: (): void => setState('rows', reconcile(updateRows(state.rows))), reverse: (): void => setState('rows', reconcile([...state.rows].reverse())), clear: (): void => setState('rows', []) } });
  const renderTable = () => <table><caption>People</caption><thead><tr><th scope="col">Name</th><th scope="col">Team</th><th scope="col">Projects</th></tr></thead><tbody><For each={state.rows}>{row => <tr><td>{row.name}</td><td>{row.team}</td><td>{row.projects}</td></tr>}</For></tbody></table>;
  return renderTable();
};
render(() => <App />, document.getElementById('root')!);
