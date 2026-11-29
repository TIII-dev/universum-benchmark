import { memo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { makeRows, updateRows } from '../shared/data';
import type { Row } from '../shared/data';

const TableRow = memo(({ row }: { row: Row }): React.JSX.Element => <tr><td>{row.name}</td><td>{row.team}</td><td>{row.projects}</td></tr>);
const App = (): React.JSX.Element => {
  const [rows, setRows] = useState<Row[]>([]);
  Object.assign(window, { benchmark: { create: (count: number): void => setRows(makeRows(count)), update: (): void => setRows(updateRows), reverse: (): void => setRows(rows => [...rows].reverse()), clear: (): void => setRows([]) } });
  return <table><caption>People</caption><thead><tr><th scope="col">Name</th><th scope="col">Team</th><th scope="col">Projects</th></tr></thead><tbody>{rows.map(row => <TableRow key={row.id} row={row} />)}</tbody></table>;
};
createRoot(document.getElementById('root')!).render(<App />);
