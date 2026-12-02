<script setup>
import { ref, watch } from 'vue'

import DisplayCard from '@/components/DisplayCard.vue'
import GithubIcon from '@/components/icons/GithubIcon.vue'

defineProps({
  projects: { type: Array, required: true },
})

const displayOpen = ref(false)
const currentDisplay = ref(null)

function closeOnEscape(event) {
  if (event.key === 'Escape') displayOpen.value = false
}

watch(displayOpen, (isOpen, _, onCleanup) => {
  if (!isOpen) return
  window.addEventListener('keydown', closeOnEscape)
  onCleanup(() => window.removeEventListener('keydown', closeOnEscape))
})

function openDisplay(project) {
  displayOpen.value = true
  currentDisplay.value = project
}
</script>

<template>
  <div class="flex flex-col">
    <div
      class="flex flex-wrap justify-center gap-4 md:px-6"
    >
      <DisplayCard
        v-for="val in projects"
        :id="val.id"
        :key="val.id"
        class="min-w-0 basis-full sm:basis-[calc((100%-1rem)/2)] xl:basis-[calc((100%-2rem)/3)]"
        :title="val.title"
        :url="val.url"
        :image="val.image"
        @open-display="openDisplay(val)"
      />

      <Teleport to="body">
        <!-- Background -->
        <Transition
          enter-active-class="transition-opacity duration-200 ease-out motion-reduce:transition-none"
          leave-active-class="transition-opacity duration-200 ease-in motion-reduce:transition-none"
          enter-from-class="opacity-0"
          leave-to-class="opacity-0"
        >
          <div
            v-if="displayOpen"
            data-screen-overlay
            class="fixed z-40 bg-stone-800/50 w-screen h-screen top-0 left-0"
            @click="displayOpen = false"
          />
        </Transition>
        <!-- Dialog -->
        <Transition
          enter-active-class="transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none"
          leave-active-class="transition-[opacity,transform] duration-200 ease-in motion-reduce:transition-none"
          enter-from-class="opacity-0 motion-safe:transform-[translateY(0.75rem)]"
          leave-to-class="opacity-0 motion-safe:transform-[translateY(0.75rem)]"
        >
          <div
            v-if="displayOpen"
            data-screen-overlay
            class="fixed inset-0 z-50 h-dvh w-full overflow-y-auto overscroll-y-contain bg-stone-800 p-4 font-jura text-white md:inset-auto md:top-1/2 md:left-1/2 md:h-auto md:max-h-[90dvh] md:w-[85vw] md:-translate-1/2 md:rounded-md xl:w-1/2"
          >
            <div class="w-full flex justify-end mb-2">
              <a
                href="javascript:;"
                class="text-white text-2xl hover:cursor-pointer font-black"
                @click="displayOpen = false"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                  class="size-6"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M6 18 18 6M6 6l12 12"
                  />
                </svg>
              </a>
            </div>
            <img
              v-if="currentDisplay.image && !currentDisplay.gallery?.length"
              :src="currentDisplay.image"
              alt=""
              class="mb-4 rounded-md mx-auto"
            >
            <div class="px-5">
              <div class="mb-4 flex flex-wrap items-center gap-3">
                <h2 class="text-3xl font-bold hover:underline">
                  {{ currentDisplay.title }}
                </h2>
                <a
                  v-if="currentDisplay.url"
                  :href="currentDisplay.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="rounded-md border-2 border-stone-700 bg-stone-300 px-4 py-2 font-bold text-stone-800 hover:bg-stone-400"
                >
                  Open Site
                </a>
              </div>
              <p
                v-for="(line, index) in currentDisplay.description"
                :key="index"
                class="mb-3 text-justify"
              >
                {{ line }}
              </p>
              <div
                v-if="currentDisplay.gallery?.length"
                class="my-6 space-y-6"
              >
                <figure
                  v-for="screenshot in currentDisplay.gallery"
                  :key="screenshot.image"
                >
                  <img
                    :src="screenshot.image"
                    :alt="screenshot.alt"
                    class="w-full rounded-md"
                    loading="lazy"
                  >
                  <figcaption class="mt-2">
                    {{ screenshot.caption }}
                  </figcaption>
                </figure>
              </div>
              <a
                v-if="currentDisplay.github"
                :href="currentDisplay.github"
                target="_blank"
                class="my-4"
              >
                <button
                  class="rounded-md bg-stone-300 py-2 px-4 text-stone-800 hover:bg-stone-400 hover:cursor-pointer font-bold border-2 border-stone-700"
                >
                  <div class="inline-flex"><GithubIcon class="mr-2" /> Github</div>
                </button>
              </a>
            </div>
          </div>
        </Transition>
      </Teleport>
    </div>
  </div>
</template>
