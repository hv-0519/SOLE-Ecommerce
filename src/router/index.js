import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { productById } from '../data/catalog'

const routes = [
  { path: '/', name: 'home', component: HomeView, meta: { title: 'Sneaker Boutique' } },
  { path: '/shop', name: 'shop', component: () => import('../views/ShopView.vue'), meta: { title: 'Shop all' } },
  {
    path: '/product/:id',
    name: 'product',
    component: () => import('../views/ProductView.vue'),
    beforeEnter: (to) => (productById[to.params.id] ? true : { name: 'not-found', params: { pathMatch: to.path.slice(1).split('/') } }),
  },
  { path: '/cart', name: 'cart', component: () => import('../views/CartView.vue'), meta: { title: 'Your bag' } },
  { path: '/wishlist', name: 'wishlist', component: () => import('../views/WishlistView.vue'), meta: { title: 'Wishlist' } },
  { path: '/checkout', name: 'checkout', component: () => import('../views/CheckoutView.vue'), meta: { title: 'Checkout (demo)' } },
  { path: '/order/:orderId', name: 'order', component: () => import('../views/OrderView.vue'), meta: { title: 'Order confirmed (demo)' } },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('../views/NotFoundView.vue'), meta: { title: 'Not found' } },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, saved) {
    // Filter changes on /shop replace the query; keep the scroll position.
    if (to.name === from.name && to.name === 'shop') return false
    // Pages swap with an out-in transition (~250ms). Scrolling before the old
    // page has left would be undone by the layout change, so wait for it.
    const delay = to.path === from.path ? 0 : 280
    return new Promise((resolve) =>
      setTimeout(() => {
        if (saved) resolve(saved)
        // offset by the real sticky-header height (it differs by breakpoint)
        else if (to.hash) resolve({ el: to.hash, top: (document.querySelector('header')?.offsetHeight || 0) + 16 })
        else resolve({ top: 0 })
      }, delay),
    )
  },
})

router.afterEach((to) => {
  const product = to.name === 'product' ? productById[to.params.id] : null
  const title = product ? product.name : to.meta.title
  document.title = title ? `${title} — SOLE` : 'SOLE'
})

export default router
