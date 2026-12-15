import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import NotFoundView from './views/NotFoundView.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView, meta: { title: '首页' } },
    {
      path: '/posts/:id', name: 'post', props: true, meta: { title: '文章' },
      component: () => import('./views/PostView.vue'),
    },
    {
      path: '/write', name: 'write', meta: { title: '写文章' },
      component: () => import('./views/WriteView.vue'),
    },
    { path: '/404', name: 'missing', component: NotFoundView, meta: { title: '页面未找到' } },
    { path: '/:rest(.*)*', component: NotFoundView, meta: { title: '页面未找到' } },
  ],
  scrollBehavior(_to, _from, saved) {
    return saved ?? { top: 0 }
  },
})

router.beforeEach(to => {
  if (to.name === 'post' && !/^[a-z0-9-]{1,50}$/i.test(to.params.id)) {
    return { name: 'missing', replace: true }
  }
})

router.afterEach((to, _from, failure) => {
  if (!failure) document.title = to.name === 'home' ? 'Vue 博客' : `${to.meta.title} · Vue 博客`
})

export default router
