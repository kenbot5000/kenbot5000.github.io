<script setup>
import { computed } from 'vue'
import NavItem from '@/components/navbar/NavItem.vue'
const props = defineProps({ activeSection: { type: String, default: 'home' } })
const navItems = ['home', 'portfolio', 'about', 'contact']

const fontSize = computed(() => {
  if (props.activeSection === 'home') return 'text-xl md:text-5xl'
  return 'text-[21px] md:text-[26px]'
})
</script>

<template>
  <header
    :class="activeSection === 'home' ? 'md:w-[60%]' : 'md:w-[210px]'"
    class="transition-[width] duration-650 ease-[cubic-bezier(0.65,0,0.35,1)] fixed inset-x-0 top-0 z-20 flex h-26 w-full flex-col justify-center border-b border-[#80808024] bg-[#12130f] px-4 py-2 md:inset-y-0 md:right-auto md:left-0 md:h-auto md:border-r-2 md:border-b-0 md:border-r-[#80808012] md:p-6"
  >
    <span
      class="text-center font-quantico md:mb-7 transition-[font-size] duration-650 ease-in-out"
      :class="fontSize"
    >
      kenbot5000
    </span>
    <nav
      aria-label="Main navigation"
      class="flex justify-center gap-2 font-jura md:flex-col md:gap-3"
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
