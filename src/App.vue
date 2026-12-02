<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import MainNavbar from '@/components/navbar/MainNavbar.vue'
import ThreeBackground from '@/components/ThreeBackground.vue'
import MainPortfolio from '@/pages/MainPortfolio.vue'
import OtherWorks from '@/pages/OtherWorks.vue'
import WorkArchive from '@/pages/WorkArchive.vue'
import AboutMe from '@/pages/AboutMe.vue'
import ContactMe from '@/pages/ContactMe.vue'
import Home from '@/pages/Home.vue'

const route = useRoute()
const router = useRouter()
const transitionName = ref('screen-down')
const activeSection = computed(() => {
  if (route.hash && slides.some(slide => `#${slide.id}` === route.hash)) {
    return route.hash.slice(1)
  }

  if (route.name === 'home' || route.path === '/') {
    return 'home'
  }

  return 'portfolio'
})
const slides = [
  {
    id: 'home',
    title: "",
    component: Home,
  },
  {
    id: 'portfolio',
    title: "Portfolio",
    component: MainPortfolio,
  },
  { id: 'other-works', title: 'Other Works', component: OtherWorks },
  { id: 'archive', title: 'Archive', component: WorkArchive },
  { id: 'about', title: 'About Me', component: AboutMe },
  { id: 'contact', title: 'Contact Me', component: ContactMe },
]
let lockedUntil = 0
let lastWheel = 0
let wheelDistance = 0
let touchStart = null

function overlayOpen() {
  return Boolean(document.querySelector('[data-screen-overlay]'))
}

// Let long slides and nested controls consume scrolling before changing screens.
function canScroll(target, delta) {
  for (let element = target; element instanceof HTMLElement; element = element.parentElement) {
    if (/(auto|scroll)/.test(getComputedStyle(element).overflowY)) {
      if (delta > 0 && element.scrollTop + element.clientHeight < element.scrollHeight - 2) return true
      if (delta < 0 && element.scrollTop > 2) return true
    }
    if (element.id === 'main-content') break
  }
  return false
}

function switchScreen(step) {
  if (performance.now() < lockedUntil || overlayOpen()) return
  const index = slides.findIndex(slide => slide.id === activeSection.value)
  const next = slides[index + step]
  if (!next) return
  lockedUntil = performance.now() + 750
  let tagString = `#${next.id}`;
  if (next.id === 'home') {
    tagString = ''
  }
  router.push({ name: 'home', hash: tagString })
}

function onWheel(event) {
  if (event.ctrlKey || overlayOpen() || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
  const now = performance.now()
  const idle = now - lastWheel > 180
  lastWheel = now
  if (now < lockedUntil || (!idle && wheelDistance === null)) {
    event.preventDefault()
    return
  }
  if (canScroll(event.target, event.deltaY)) {
    wheelDistance = 0
    return
  }
  event.preventDefault()
  const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1)
  if (idle || Math.sign(delta) !== Math.sign(wheelDistance)) wheelDistance = 0
  wheelDistance += delta
  if (Math.abs(wheelDistance) >= 40) {
    switchScreen(Math.sign(wheelDistance))
    wheelDistance = null // Ignore momentum until the next distinct gesture.
  }
}

function onKeydown(event) {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || overlayOpen()) return
  if (event.target.closest('input, textarea, select, button, a, [contenteditable="true"]')) return
  const step = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1, ' ': event.shiftKey ? -1 : 1 }[event.key]
  if (!step) return
  const section = document.getElementById(activeSection.value)
  if (canScroll(section, step)) return
  event.preventDefault()
  switchScreen(step)
}

function onTouchStart(event) {
  touchStart = event.touches.length === 1
    ? { x: event.touches[0].clientX, y: event.touches[0].clientY, target: event.target, scrollable: false }
    : null
}
function onTouchMove(event) {
  if (!touchStart || overlayOpen() || event.touches.length !== 1) return
  const delta = touchStart.y - event.touches[0].clientY
  if (canScroll(touchStart.target, delta)) touchStart.scrollable = true
  else event.preventDefault()
}
function onTouchEnd(event) {
  if (!touchStart) return
  const delta = touchStart.y - event.changedTouches[0].clientY
  const horizontal = Math.abs(touchStart.x - event.changedTouches[0].clientX)
  if (!touchStart.scrollable && Math.abs(delta) > 60 && Math.abs(delta) > horizontal) switchScreen(Math.sign(delta))
  touchStart = null
}

watch(activeSection, async (current, previous) => {
  transitionName.value = slides.findIndex(slide => slide.id === current) > slides.findIndex(slide => slide.id === previous)
    ? 'screen-down'
    : 'screen-up'
  lockedUntil = performance.now() + 750
  const focusWasInSlide = document.getElementById(previous)?.contains(document.activeElement)
  await nextTick()
  document.getElementById(current).scrollTop = 0
  if (focusWasInSlide) document.getElementById('main-content').focus({ preventScroll: true })
})

onMounted(() => {
  window.addEventListener('wheel', onWheel, { passive: false })
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('touchstart', onTouchStart, { passive: true })
  window.addEventListener('touchmove', onTouchMove, { passive: false })
  window.addEventListener('touchend', onTouchEnd)
})
onUnmounted(() => {
  window.removeEventListener('wheel', onWheel)
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('touchstart', onTouchStart)
  window.removeEventListener('touchmove', onTouchMove)
  window.removeEventListener('touchend', onTouchEnd)
})
</script>

<template>
  <a
    class="fixed top-3 left-3 z-100 -translate-y-[200%] bg-[#21221d] p-3 focus:translate-y-0"
    href="#main-content"
  >Skip to content</a>
  <div
    class="site-shell relative isolate"
    :class="{ 'site-shell--home': activeSection === 'home' }"
  >
    <ThreeBackground :active-section="activeSection" />
    <MainNavbar :active-section="activeSection" />
    <main
      id="main-content"
      class="relative mt-[var(--mobile-header-height)] h-[calc(100dvh-var(--mobile-header-height))] min-w-0 overflow-hidden transition-[margin-left] duration-650 ease-[cubic-bezier(0.65,0,0.35,1)] sidebar:mt-0 sidebar:h-dvh"
      :class="activeSection === 'home' ? 'sidebar:ml-[60%]' : 'sidebar:ml-[calc(210px+var(--portfolio-rail-width))]'"
      tabindex="-1"
    >
      <Transition
        v-for="(slide, index) in slides"
        :key="slide.id"
        enter-active-class="transition-transform duration-650 ease-[cubic-bezier(0.65,0,0.35,1)] pointer-events-none"
        leave-active-class="transition-transform duration-650 ease-[cubic-bezier(0.65,0,0.35,1)] pointer-events-none"
        :enter-from-class="transitionName === 'screen-down' ? 'translate-y-full' : '-translate-y-full'"
        :leave-to-class="transitionName === 'screen-down' ? '-translate-y-full' : 'translate-y-full'"
      >
        <section
          v-show="activeSection === slide.id"
          :id="slide.id"
          :inert="activeSection !== slide.id"
          class="absolute inset-0 flex h-full w-full flex-col justify-start overflow-y-auto overscroll-y-contain border-b border-[#80808024] px-4 pt-8 pb-5 md:px-6 md:pt-12 md:pb-6"
          :aria-labelledby="`${slide.id}-heading`"
        >
          <div class="m-auto w-full max-w-[1440px] shrink-0">
            <h2
              v-if="slide.title"
              :id="`${slide.id}-heading`"
              class="mx-auto mb-8 max-w-[1000px] text-center font-spacemono text-[clamp(1.5rem,2.5vw,2.5rem)] leading-[1.4]"
            >
              {{ slide.title }}
            </h2>
            <component :is="slide.component" />
          </div>
          <RouterLink
            v-if="index < slides.length - 1"
            :to="{ name: 'home', hash: `#${slides[index + 1].id}` }"
            class="flex justify-center gap-3 self-center px-3 pt-6 font-jura text-[#b8baaf] hover:text-white"
          >
            {{ slides[index + 1].title }} <span aria-hidden="true">↓</span>
          </RouterLink>
          <RouterLink
            v-else
            :to="{ name: 'home', hash: '#portfolio' }"
            class="flex justify-center gap-3 self-center px-3 pt-6 font-jura text-[#b8baaf] hover:text-white"
          >
            Back to top <span aria-hidden="true">↑</span>
          </RouterLink>
        </section>
      </Transition>
    </main>
  </div>
</template>

<style scoped>
@property --mobile-header-height {
  syntax: '<length>';
  inherits: true;
  initial-value: 140px;
}

.site-shell {
  --portfolio-rail-width: 3rem;
  --mobile-header-height: 8.75rem;
  transition: --mobile-header-height 220ms ease-in-out 220ms;
}

.site-shell--home {
  --mobile-header-height: 12.75rem;
  transition-delay: 650ms;
}

@media (min-width: 48rem) {
  .site-shell {
    --mobile-header-height: 11.5rem;
  }

  .site-shell--home {
    --mobile-header-height: 15rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .site-shell {
    transition: none;
  }
}
</style>
