import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import NumeriserViewView from '../views/NumeriserView.vue'
import AccompagnerViewView from '../views/AccompagnerView.vue'
import OptimiserViewView from '../views/OptimiserView.vue'
import DefendreViewWiew from '../views/DefendreView.vue'
import ConcevoirViewWiew from '../views/ConcevoirView.vue'
import OnenparleViewWiew from '../views/OnenparleView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/numeriser',
    name: 'numeriser',
    component: NumeriserViewView
  },

  {
    path: '/accompagner',
    name: 'accompagner',
    component: AccompagnerViewView
  },

  {
    path: '/optimiser',
    name: 'optimiser',
    component: OptimiserViewView
  },

  {
    path: '/defendre',
    name: 'defendre',
    component: DefendreViewWiew
  },

  {
    path: '/concevoir',
    name: 'concevoir',
    component: ConcevoirViewWiew
  },

  {
    path: '/onenparle',
    name: 'onenparle',
    component: OnenparleViewWiew
  }

]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
