<script setup>
import ProjectCards from '@/components/ProjectCards.vue'
import { archivedProjects } from '@/data/text.js'
</script>

<template>
  <ProjectCards :projects="archivedProjects" />
</template>
