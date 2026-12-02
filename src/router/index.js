import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/pages/Home.vue'
import { sectionIds } from './sections.js'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: Home },
    ...sectionIds.map(id => ({ path: `/${id}/`, name: id, component: Home })),
  ],
  scrollBehavior() {
    return false
  },
})

router.beforeEach(to => {
  const section = to.hash.slice(1)
  if (to.name === 'home' && (section === 'home' || sectionIds.includes(section))) {
    return { name: section, query: to.query, replace: true }
  }
})

export default router
