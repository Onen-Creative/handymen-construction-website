import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

// Define all application routes with TypeScript types
const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/HomeView.vue'), // Lazy load for performance
    meta: {
      title: 'Home - Handymen Construction & Sanitation'
    }
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('@/views/AboutView.vue'),
    meta: {
      title: 'About Us - Handymen Construction & Sanitation'
    }
  },
  {
    path: '/services',
    name: 'Services',
    component: () => import('@/views/ServicesView.vue'),
    meta: {
      title: 'Services - Handymen Construction & Sanitation'
    }
  },


  {
    path: '/media',
    name: 'Media',
    component: () => import('@/views/MediaView.vue'),
    meta: {
      title: 'Media & Resources - Handymen Construction & Sanitation'
    }
  },

  {
    path: '/contact',
    name: 'Contact',
    component: () => import('@/views/ContactView.vue'),
    meta: {
      title: 'Contact - Handymen Construction & Sanitation'
    }
  },

  {
    path: '/:pathMatch(.*)*', // Catch-all route for 404
    name: 'NotFound',
    component: () => import('@/views/NotFoundView.vue'),
    meta: {
      title: 'Page Not Found - Handymen Construction & Sanitation'
    }
  }
]

// Create router instance with web history (clean URLs)
const router = createRouter({
  history: createWebHistory(), // HTML5 history mode
  routes,
  scrollBehavior(to, from, savedPosition) {
    // Scroll to top on route change, or restore saved position
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0, behavior: 'smooth' }
    }
  }
})

// Update document title on route change and check auth
router.beforeEach((to, from, next) => {
  // Add loading class to body
  document.body.classList.add('route-loading')
  
  const title = to.meta?.title as string || 'Handymen Construction & Sanitation'
  document.title = title
  
  next()
})

// Remove loading class after navigation
router.afterEach(() => {
  // Small delay to ensure smooth transition
  setTimeout(() => {
    document.body.classList.remove('route-loading')
  }, 100)
})

export default router