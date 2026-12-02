<script setup>
import { computed } from 'vue'
import NavItem from '@/components/navbar/NavItem.vue'
import PortfolioLinks from '@/components/navbar/PortfolioLinks.vue'
const props = defineProps({ activeSection: { type: String, default: 'home' } })
const navItems = [
  { id: 'home', label: 'home' },
  { id: 'portfolio', label: 'portfolio' },
  { id: 'other-works', label: 'other works' },
  { id: 'archive', label: 'archive' },
  { id: 'about', label: 'about' },
  { id: 'contact', label: 'contact' },
]

const fontSize = computed(() => {
  if (props.activeSection === 'home') return 'text-xl md:text-3xl sidebar:text-5xl'
  return 'text-[21px] md:text-[26px]'
})
</script>

<template>
  <header
    :class="activeSection === 'home' ? 'navbar--home sidebar:w-[calc(60%-var(--portfolio-rail-width))]' : 'sidebar:w-[210px]'"
    class="transition-[width] duration-650 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none fixed inset-x-0 top-0 z-20 flex h-[var(--mobile-header-height,6.5rem)] w-full flex-col justify-center border-b border-[#80808024] bg-[#12130f] px-4 py-2 sidebar:inset-y-0 sidebar:right-auto sidebar:left-[var(--portfolio-rail-width)] sidebar:h-auto sidebar:border-r-2 sidebar:border-b-0 sidebar:border-r-[#80808012] sidebar:p-6"
  >
    <span
      class="navbar-brand text-left font-quantico"
      :class="fontSize"
    >
      kenbot5000
    </span>
    <Transition
      :appear="activeSection === 'home'"
      type="animation"
      appear-active-class="heading-slot-on-load"
    >
      <div
        class="home-heading-slot"
        :aria-hidden="activeSection !== 'home'"
      >
        <div class="home-heading-clip">
          <Transition
            :appear="activeSection === 'home'"
            type="animation"
            appear-active-class="heading-on-load"
          >
            <h1
              id="home-heading"
              class="home-heading mb-2 text-left font-spacemono sidebar:mb-7"
            >
              Rionn Kenshin Pineda | Full Stack Engineer
            </h1>
          </Transition>
        </div>
      </div>
    </Transition>
    <PortfolioLinks />
    <nav
      aria-label="Main navigation"
      class="nav-links grid grid-cols-3 gap-x-2 font-jura"
      :class="{ 'nav-links--home': activeSection === 'home' }"
      :style="{ '--link-count': navItems.length }"
    >
      <NavItem
        v-for="(item, index) in navItems"
        :key="item.id"
        class="nav-link"
        :style="{
          '--link-index': index,
          '--home-row': Math.floor(index / 3),
          '--home-column': index % 3,
        }"
        :text="item.label"
        :link="item.id"
        :active="activeSection === item.id"
      />
    </nav>
  </header>
</template>

<style scoped>
.navbar-brand {
  transition: font-size 650ms ease-in-out, margin-bottom 220ms ease-in-out;
}

.navbar--home .navbar-brand {
  margin-bottom: 0.25rem;
  transition-delay: 0ms, 650ms;
}

.home-heading-slot {
  display: grid;
  flex: none;
  grid-template-rows: 0fr;
  transition: grid-template-rows 220ms ease-in-out 220ms;
}

.navbar--home .home-heading-slot {
  grid-template-rows: 1fr;
  transition-delay: 650ms;
}

.home-heading-clip {
  container-type: inline-size;
  min-height: 0;
  overflow: hidden;
}

.home-heading {
  /* Space Mono uses 0.6em per character. Fit all 42 characters in the slot. */
  font-size: min(3rem, 3.8cqi);
  white-space: nowrap;
  opacity: 0;
  translate: 0 0.5rem;
  transition: opacity 220ms ease, translate 220ms ease;
}

.navbar--home .home-heading {
  opacity: 1;
  translate: 0 0;
  transition-delay: 870ms;
}

@media (prefers-reduced-motion: no-preference) {
  .navbar--home .heading-slot-on-load {
    animation: open-heading-slot 220ms ease-in-out both;
  }

  .navbar--home .heading-on-load {
    animation: heading-rise 220ms ease-out 220ms both;
  }
}

@keyframes open-heading-slot {
  from {
    grid-template-rows: 0fr;
  }

  to {
    grid-template-rows: 1fr;
  }
}

@keyframes heading-rise {
  from {
    opacity: 0;
    translate: 0 0.5rem;
  }

  to {
    opacity: 1;
    translate: 0 0;
  }
}

@media (min-width: 64rem) and (orientation: landscape) {
  .navbar-brand {
    margin-bottom: 1.75rem;
  }

  .navbar--home .navbar-brand {
    margin-bottom: 0.5rem;
  }

  .nav-links {
    --row-height: 3rem;
    --row-gap: 0.75rem;
    --row-step: calc(var(--row-height) + var(--row-gap));
    --rows: var(--link-count);
    --columns: 1;
    position: relative;
    display: block;
    height: calc(var(--rows) * var(--row-step) - var(--row-gap));
    transition: height 650ms cubic-bezier(0.65, 0, 0.35, 1);
  }

  .nav-links--home {
    --rows: 2;
    --columns: 3;
  }

  .nav-link {
    --row: var(--link-index);
    --column: 0;
    position: absolute;
    top: calc(var(--row) * var(--row-step));
    left: calc(var(--column) * 100% / var(--columns));
    width: calc(100% / var(--columns));
    height: var(--row-height);
    white-space: nowrap;
    transition-property: top, left, width, scale;
    transition-duration: 650ms;
    transition-timing-function: cubic-bezier(0.65, 0, 0.35, 1);
  }

  .nav-links--home .nav-link {
    --row: var(--home-row);
    --column: var(--home-column);
  }
}

@media (prefers-reduced-motion: reduce) {
  .navbar-brand,
  .home-heading-slot,
  .home-heading,
  .navbar--home :is(.navbar-brand, .home-heading-slot, .home-heading),
  .nav-links,
  .nav-link {
    transition-duration: 0ms;
    transition-delay: 0ms;
  }
}
</style>
