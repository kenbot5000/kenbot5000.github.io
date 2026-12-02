<template>
  <a
    href="javascript:;"
    class="group flex flex-col border-2 border-white bg-[#21221D] font-jura"
    @click="$emit('open-display', id)"
  >
    <img
      v-if="image"
      :src="image"
      alt=""
      class="aspect-video w-full object-cover object-top"
    >
    <div
      v-else
      class="aspect-video w-full"
    />
    <div class="grid min-h-18 flex-1 place-items-center px-3 py-2 text-center">
      <span class="text-lg font-bold text-white transition duration-300 ease-in-out group-hover:scale-105">
        {{ title }}
      </span>
    </div>
  </a>
</template>

<script setup>
defineEmits(['open-display'])

defineProps({
  id: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: false,
    default: ''
  },
  image: {
    type: String,
    required: false,
    default: 'https://placehold.co/1920x1080'
  },
  url: {
    type: String,
    required: false,
    default: '#'
  }
})
</script>
