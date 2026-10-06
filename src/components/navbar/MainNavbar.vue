<script setup>
import NavItem from '@/components/navbar/NavItem.vue'
defineProps({ activeSection: { type: String, default: 'portfolio' } })
const navItems = ['portfolio', 'about', 'contact']
</script>

<template>
  <header class="site-header">
    <RouterLink
      :to="{ name: 'portfolio', hash: '#portfolio' }"
      class="site-brand font-quantico"
    >
      kenbot5000
    </RouterLink>
    <nav
      aria-label="Main navigation"
      class="site-nav font-jura"
    >
      <NavItem
        v-for="item in navItems"
        :key="item"
        :text="item"
        :link="item"
        :active="activeSection === item"
      />
    </nav>
  </header>
</template>
