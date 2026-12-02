import { copyFile, mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'

import { sectionIds } from './src/router/sections.js'

const sectionPages = {
  name: 'section-pages',
  apply: 'build',
  writeBundle: {
    order: 'post',
    async handler({ dir }) {
      await Promise.all(sectionIds.map(async section => {
        const directory = join(dir, section)
        await mkdir(directory, { recursive: true })
        await copyFile(join(dir, 'index.html'), join(directory, 'index.html'))
      }))
    },
  },
}

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [vue(), vueDevTools(), tailwindcss(), sectionPages],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
