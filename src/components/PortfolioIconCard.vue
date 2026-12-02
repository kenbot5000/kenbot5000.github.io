<script setup>
defineProps({
  text: { type: String, required: true },
  url: { type: String, default: undefined },
})
</script>

<template>
  <component
    :is="url ? 'a' : 'button'"
    :href="url"
    :target="url ? '_blank' : undefined"
    :rel="url ? 'noopener noreferrer' : undefined"
    :type="url ? undefined : 'button'"
    :class="url ? 'w-36' : 'w-44 text-sm'"
    class="flex h-36 cursor-pointer flex-col items-center justify-center gap-2 rounded-md border-4 border-white bg-[#12130F] px-2 text-center font-quantico text-white hover:bg-[#21221D] focus-visible:outline-2 focus-visible:outline-offset-4"
  >
    <slot />
    <span class="whitespace-nowrap">{{ text }}</span>
  </component>
</template>
