import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/pages/Home.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: Home },
    { path: '/other-works', name: 'other-works', redirect: { name: 'home', hash: '#other-works' } },
    { path: '/archive', name: 'archive', redirect: { name: 'home', hash: '#archive' } },
    { path: '/about', name: 'about', redirect: { name: 'home', hash: '#about' } },
    { path: '/contact', name: 'contact', redirect: { name: 'home', hash: '#contact' } },
  ],
  scrollBehavior() {
    return false
  },
})

export default router
