<template>
  <div class="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
    <div class="relative h-48 overflow-hidden">
      <img :src="service.image || defaultImage" :alt="service.title" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300">
      <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
      <div class="absolute bottom-4 left-4 text-white">
        <div class="text-3xl mb-2">{{ service.icon }}</div>
      </div>
    </div>
    <div class="p-6">
      <h3 class="text-xl font-bold text-gray-900 mb-3">{{ service.title }}</h3>
      <p class="text-gray-600 mb-4">{{ service.overview || service.description }}</p>
      <div class="flex items-center justify-between">
        <div class="flex items-center text-blue-600 font-medium group-hover:text-blue-700">
          <span>{{ service.cta || 'Learn More' }}</span>
          <svg class="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
          </svg>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Service {
  id?: number
  slug?: string
  title: string
  overview?: string
  description?: string
  icon?: string
  cta?: string
  image?: string
}

defineProps<{
  service: Service
}>()

const defaultImage = 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
</script>