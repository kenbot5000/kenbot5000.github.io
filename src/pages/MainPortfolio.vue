<script setup>
import ProjectCards from '@/components/ProjectCards.vue'
import { portfolioProjects } from '@/data/text.js'
</script>

<template>
  <ProjectCards :projects="portfolioProjects" />
</template>
