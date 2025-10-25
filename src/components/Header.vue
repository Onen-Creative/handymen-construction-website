<template>
  <!-- Top contact bar -->
  <div class="bg-primary-600 text-white py-2 text-sm">
    <div class="container-custom">
      <div class="flex flex-col sm:flex-row justify-between items-center space-y-1 sm:space-y-0">
        <div class="flex items-center space-x-4">
          <a href="tel:+256779938116" class="flex items-center space-x-1 hover:text-primary-200 transition-colors">
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
            </svg>
            <span>+256 779 938 116</span>
          </a>
          <a href="tel:+256782792059" class="flex items-center space-x-1 hover:text-primary-200 transition-colors">
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
            </svg>
            <span>+256 782 792 059</span>
          </a>
        </div>
        <a href="mailto:contact@handymenconstruction.com" class="flex items-center space-x-1 hover:text-primary-200 transition-colors">
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
          </svg>
          <span>contact@handymenconstruction.com</span>
        </a>
      </div>
    </div>
  </div>
  
  <!-- Main header with responsive navigation -->
  <header class="bg-white shadow-sm sticky top-0 z-50 transition-all duration-300">
    <div class="container-custom">
      <div class="flex items-center justify-between h-16 lg:h-20">
        
        <!-- Logo and company name -->
        <div class="flex items-center space-x-3">
          <img 
            src="/Selected logo for Handymen.png" 
            alt="Handymen Construction and Sanitation Company Limited"
            class="h-10 w-10 lg:h-12 lg:w-12 object-contain"
          >
          <div class="hidden sm:block">
            <h1 class="text-lg lg:text-xl font-bold text-gray-900">
              Handymen Construction
            </h1>
            <p class="text-xs text-gray-600">
              & Sanitation Company Limited
            </p>
          </div>
        </div>

        <!-- Desktop navigation -->
        <nav class="hidden lg:flex items-center space-x-6">
          <router-link 
            v-for="item in navigation" 
            :key="item.name"
            :to="item.path"
            class="text-gray-700 hover:text-primary-600 font-medium transition-colors duration-200 px-3 py-2 rounded-md"
            :class="{ 'text-primary-600 bg-primary-50': $route.path === item.path }"
          >
            {{ item.name }}
          </router-link>
          <router-link 
            to="/contact"
            class="text-gray-700 hover:text-primary-600 font-medium transition-colors duration-200 px-3 py-2 rounded-md"
            :class="{ 'text-primary-600 bg-primary-50': $route.path === '/contact' }"
          >
            Contact
          </router-link>

        </nav>

        <!-- Mobile menu button -->
        <button 
          @click="isMobileMenuOpen = !isMobileMenuOpen"
          class="lg:hidden p-2 rounded-md text-gray-700 hover:text-primary-600 hover:bg-gray-100 transition-colors"
          aria-label="Toggle mobile menu"
        >
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path 
              v-if="!isMobileMenuOpen"
              stroke-linecap="round" 
              stroke-linejoin="round" 
              stroke-width="2" 
              d="M4 6h16M4 12h16M4 18h16" 
            />
            <path 
              v-else
              stroke-linecap="round" 
              stroke-linejoin="round" 
              stroke-width="2" 
              d="M6 18L18 6M6 6l12 12" 
            />
          </svg>
        </button>
      </div>

      <!-- Mobile menu -->
      <div 
        v-if="isMobileMenuOpen"
        class="lg:hidden border-t border-gray-200 py-4 space-y-2"
      >
        <router-link 
          v-for="item in navigation" 
          :key="item.name"
          :to="item.path"
          @click="closeMobileMenu"
          class="block py-3 px-4 text-gray-700 hover:text-primary-600 hover:bg-primary-50 font-medium transition-colors rounded-md mx-2"
          :class="{ 'text-primary-600 bg-primary-50': $route.path === item.path }"
        >
          {{ item.name }}
        </router-link>
        <router-link 
          to="/contact"
          @click="closeMobileMenu"
          class="block py-3 px-4 text-gray-700 hover:text-primary-600 hover:bg-primary-50 font-medium transition-colors rounded-md mx-2"
          :class="{ 'text-primary-600 bg-primary-50': $route.path === '/contact' }"
        >
          Contact
        </router-link>

      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// Reactive state for mobile menu
const isMobileMenuOpen = ref(false)

// Close mobile menu function
const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

// Close mobile menu when route changes
watch(() => route.path, () => {
  closeMobileMenu()
})

// Navigation items array
const navigation = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Media', path: '/media' },
]
</script>