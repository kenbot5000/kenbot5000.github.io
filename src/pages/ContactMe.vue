<script setup>
import { onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import PortfolioIconCard from '@/components/PortfolioIconCard.vue'
import EmailIcon from '@/components/icons/EmailIcon.vue'
import { portfolioLinks } from '@/data/portfolioLinks.js'

const email = 'rionnken@outlook.com'
const route = useRoute()
const toast = ref('')
let toastTimeout

function clearToast() {
  clearTimeout(toastTimeout)
  toast.value = ''
}

async function copyEmail() {
  clearToast()
  let message
  try {
    await navigator.clipboard.writeText(email)
    message = 'Email address copied to clipboard.'
  } catch {
    message = 'Couldn’t copy the email address.'
  }

  if (route.name !== 'contact') return
  clearTimeout(toastTimeout)
  toast.value = message
  toastTimeout = setTimeout(clearToast, 3000)
}

watch(() => route.name, clearToast)
onUnmounted(clearToast)
</script>

<template>
  <div>
    <div class="flex flex-wrap justify-center gap-4">
      <PortfolioIconCard
        v-for="link in portfolioLinks"
        :key="link.label"
        :text="link.label"
        :url="link.href"
      >
        <component
          :is="link.icon"
          width="50px"
          height="50px"
          fill="currentColor"
          aria-hidden="true"
        />
      </PortfolioIconCard>
      <PortfolioIconCard
        :text="email"
        :aria-label="`Copy email address: ${email}`"
        @click="copyEmail"
      >
        <span class="grid size-[50px] place-items-center">
          <EmailIcon class="size-[50px]" aria-hidden="true" />
        </span>
      </PortfolioIconCard>
    </div>

    <Teleport to="body">
      <div
        role="status"
        class="pointer-events-none fixed inset-x-4 bottom-[calc(env(safe-area-inset-bottom)+1rem)] z-50 flex justify-center"
      >
        <p
          v-if="toast"
          class="rounded-md border border-white/30 bg-[#21221D] px-4 py-3 text-center font-quantico text-white shadow-lg"
        >
          {{ toast }}
        </p>
      </div>
    </Teleport>
  </div>
</template>
