<script lang="ts">
  import { makeRows, updateRows } from '../shared/data';
  import type { Row } from '../shared/data';
  let rows = $state.raw<Row[]>([]);
  Object.assign(window, { benchmark: { create: (count: number): void => { rows = makeRows(count); }, update: (): void => { rows = updateRows(rows); }, reverse: (): void => { rows = [...rows].reverse(); }, clear: (): void => { rows = []; } } });
</script>
<table><caption>People</caption><thead><tr><th scope="col">Name</th><th scope="col">Team</th><th scope="col">Projects</th></tr></thead><tbody>{#each rows as row (row.id)}<tr><td>{row.name}</td><td>{row.team}</td><td>{row.projects}</td></tr>{/each}</tbody></table>
