import { createRouter, createWebHistory } from 'vue-router'
import MainPortfolio from '@/pages/MainPortfolio.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'portfolio', component: MainPortfolio },
    { path: '/about', name: 'about', redirect: { name: 'portfolio', hash: '#about' } },
    { path: '/contact', name: 'contact', redirect: { name: 'portfolio', hash: '#contact' } },
  ],
  scrollBehavior() {
    return false
  },
})

export default router
