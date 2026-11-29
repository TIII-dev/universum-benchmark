<script setup lang="ts">
import { shallowRef } from 'vue';
import { makeRows, updateRows } from '../shared/data';
import type { Row } from '../shared/data';
const rows = shallowRef<Row[]>([]);
Object.assign(window, { benchmark: { create: (count: number): void => { rows.value = makeRows(count); }, update: (): void => { rows.value = updateRows(rows.value); }, reverse: (): void => { rows.value = [...rows.value].reverse(); }, clear: (): void => { rows.value = []; } } });
</script>
<template><table><caption>People</caption><thead><tr><th scope="col">Name</th><th scope="col">Team</th><th scope="col">Projects</th></tr></thead><tbody><tr v-for="row in rows" :key="row.id"><td>{{ row.name }}</td><td>{{ row.team }}</td><td>{{ row.projects }}</td></tr></tbody></table></template>
