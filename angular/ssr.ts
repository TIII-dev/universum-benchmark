import { Component, InjectionToken, enableProdMode, inject } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import type { BootstrapContext } from '@angular/platform-browser';
import { renderApplication } from '@angular/platform-server';
import type { Row } from '../shared/data';

const tableRows = new InjectionToken<Row[]>('table rows');
enableProdMode();
@Component({ selector: 'benchmark-app', template: `<table><caption>People</caption><thead><tr><th scope="col">Name</th><th scope="col">Team</th><th scope="col">Projects</th></tr></thead><tbody>@for (row of rows; track row.id) { <tr><td>{{ row.name }}</td><td>{{ row.team }}</td><td>{{ row.projects }}</td></tr> }</tbody></table>` })
class App { readonly rows = inject(tableRows); }

export const render = (rows: Row[]): Promise<string> => renderApplication(
  (context: BootstrapContext) => bootstrapApplication(App, { providers: [{ provide: tableRows, useValue: rows }] }, context),
  { document: '<!doctype html><html><body><benchmark-app></benchmark-app></body></html>' },
);
