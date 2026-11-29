import { Component, enableProdMode, signal } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { makeRows, updateRows } from '../shared/data';
import type { Row } from '../shared/data';

enableProdMode();
@Component({ selector: 'benchmark-app', template: `<table><caption>People</caption><thead><tr><th scope="col">Name</th><th scope="col">Team</th><th scope="col">Projects</th></tr></thead><tbody>@for (row of rows(); track row.id) { <tr><td>{{ row.name }}</td><td>{{ row.team }}</td><td>{{ row.projects }}</td></tr> }</tbody></table>` })
class App {
  readonly rows = signal<Row[]>([]);
  constructor() { Object.assign(window, { benchmark: { create: (count: number): void => this.rows.set(makeRows(count)), update: (): void => this.rows.update(updateRows), reverse: (): void => this.rows.update(rows => [...rows].reverse()), clear: (): void => this.rows.set([]) } }); }
}
bootstrapApplication(App);
