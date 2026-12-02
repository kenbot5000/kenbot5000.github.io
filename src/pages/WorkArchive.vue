<script setup>
import ProjectCards from '@/components/ProjectCards.vue'
import { archivedProjects } from '@/data/text.js'
</script>

<template>
  <div>
    <div
      class="mb-6 md:mx-20 px-4 py-2 md:py-5 text-white bg-[#21221D] md:rounded-md *:my-4 *:text-lg font-spacemono"
    >
      <p>
        This archive brings together older projects I built and still have records of. I’ll add more as I uncover them. These projects show how I worked at the time and how far I’ve come since.
      </p>
    </div>
    <ProjectCards :projects="archivedProjects" />
  </div>
</template>
