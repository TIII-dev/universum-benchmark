import { renderToString } from 'react-dom/server';
import type { Row } from '../../shared/data';

export const render = (rows: Row[]): string => renderToString(<table><caption>People</caption><thead><tr><th scope="col">Name</th><th scope="col">Team</th><th scope="col">Projects</th></tr></thead><tbody>{rows.map(row => <tr key={row.id}><td>{row.name}</td><td>{row.team}</td><td>{row.projects}</td></tr>)}</tbody></table>);
