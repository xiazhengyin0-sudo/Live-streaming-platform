import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/Home.vue')
  },
  {
    path: '/script/create',
    name: 'ScriptCreate',
    component: () => import('../views/ScriptCreate.vue')
  },
  {
    path: '/script/:id',
    name: 'ScriptDetail',
    component: () => import('../views/ScriptDetail.vue')
  },
  {
    path: '/live',
    name: 'Live',
    component: () => import('../views/LiveIndex.vue')
  },
  {
    path: '/live/assist/:scriptId',
    name: 'LiveAssist',
    component: () => import('../views/LiveAssist.vue')
  },
  {
    path: '/phrases',
    name: 'Phrases',
    component: () => import('../views/PhraseLib.vue')
  },
  {
    path: '/toolbox',
    name: 'Toolbox',
    component: () => import('../views/Toolbox.vue')
  },
  {
    path: '/install',
    name: 'InstallGuide',
    component: () => import('../views/InstallGuide.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
