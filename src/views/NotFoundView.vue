<template>
  <div class="min-h-screen bg-white flex items-center justify-center">
    <div class="container-custom">
      <div class="max-w-2xl mx-auto text-center">
        
        <!-- 404 Illustration -->
        <div class="mb-8">
          <div class="w-48 h-48 mx-auto bg-primary-100 rounded-full flex items-center justify-center">
            <svg class="w-24 h-24 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>

        <!-- Error Message -->
        <h1 class="text-6xl lg:text-8xl font-bold text-gray-900 mb-4">404</h1>
        <h2 class="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">Page Not Found</h2>
        
        <p class="text-xl text-gray-600 mb-8 leading-relaxed">
          Sorry, we couldn't find the page you're looking for. The page might have been moved, deleted, or you entered an incorrect URL.
        </p>

        <!-- Action Buttons -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <router-link to="/" class="btn-primary">
            Go Home
          </router-link>
          <button @click="goBack" class="btn-outline">
            Go Back
          </button>
        </div>

        <!-- Quick Links -->
        <div class="border-t border-gray-200 pt-8">
          <p class="text-gray-600 mb-4">Here are some helpful links instead:</p>
          <div class="flex flex-wrap justify-center gap-4">
            <router-link 
              v-for="link in quickLinks"
              :key="link.name"
              :to="link.path"
              class="text-primary-600 hover:text-primary-800 font-medium transition-colors"
            >
              {{ link.name }}
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

// Quick navigation links
const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'Projects', path: '/projects' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' }
]

// Navigate back
const goBack = () => {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push('/')
  }
}
</script>