<script setup>
defineProps({
  text: { type: String, required: true },
  link: { type: String, required: true },
  active: { type: Boolean, default: false },
})
</script>

<template>
  <RouterLink
    :to="{ name: 'home', hash: `#${link}` }"
    class="grid w-full place-items-center py-1 transition duration-300 ease-in-out hover:scale-120 text-center text-white text-sm md:min-h-11 md:text-base sidebar:py-3 sidebar:text-2xl font-bold"
    :class="active ? 'underline underline-offset-3' : ''"
    :aria-current="active ? 'location' : undefined"
  >
    {{ text }}
  </RouterLink>
</template>
