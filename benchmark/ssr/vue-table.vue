<script setup lang="ts">
import type { Row } from '../../shared/data';
defineProps<{ rows: Row[] }>();
</script>
<template><table><caption>People</caption><thead><tr><th scope="col">Name</th><th scope="col">Team</th><th scope="col">Projects</th></tr></thead><tbody><tr v-for="row in rows" :key="row.id"><td>{{ row.name }}</td><td>{{ row.team }}</td><td>{{ row.projects }}</td></tr></tbody></table></template>
