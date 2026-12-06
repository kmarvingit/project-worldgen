import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import PlaceholderView from '@/views/PlaceholderView.vue'
import CartView from '@/views/CartView.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/product',
      name: 'product',
      component: () => import('@/views/ProductView.vue'),
      props: { title: 'Product' },
    },
    {
      path: '/cart',
      name: 'cart',
      component: CartView,
      props: { title: 'Shopping Cart' },
    },
    {
      path: '/contact',
      name: 'contact',
      component: PlaceholderView,
      props: { title: 'Contact' },
    },
    {
      path: '/imprint',
      name: 'imprint',
      component: PlaceholderView,
      props: { title: 'Imprint' },
    },
    {
      path: '/privacy',
      name: 'privacy',
      component: PlaceholderView,
      props: { title: 'Privacy Policy' },
    },
    {
      path: '/license',
      name: 'license',
      component: PlaceholderView,
      props: { title: 'Software License' },
    },
    {
      path: '/accessibility',
      name: 'accessibility',
      component: PlaceholderView,
      props: { title: 'Accessibility' },
    },
    {
      path: '/checkout',
      name: 'checkout',
      component: () => import('@/views/CheckoutView.vue'),
    },
    {
      path: '/order-confirmation',
      name: 'order-confirmation',
      component: () => import('@/views/OrderConfirmationView.vue'),
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('@/views/ContactView.vue'),
    },
    {
      path: '/copyright',
      name: 'copyright',
      component: () => import('@/views/CopyrightView.vue'),
    },
    {
      path: '/about-us',
      name: 'about-us',
      component: () => import('@/views/AboutView.vue'),
    },
    {
      path: '/order-review',
      name: 'order-review',
      component: () => import('@/views/OrderReviewView.vue'),
    },
    {
      path: '/accessibility',
      name: 'accessibility',
      component: () => import('@/views/AccessibilityView.vue'),
    },
    {
      path: '/imprint',
      name: 'imprint',
      component: () => import('@/views/ImprintView.vue'),
    },
    {
      path: '/privacy',
      name: 'privacy',
      component: () => import('@/views/PrivacyPolicyView.vue'),
    },
  ],

  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }

    return { top: 0, left: 0 }
  },
})

export default router
