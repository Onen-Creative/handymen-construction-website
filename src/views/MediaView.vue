<template>
  <div class="min-h-screen bg-white">
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-purple-900 to-purple-800 text-white py-20">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-5xl lg:text-6xl font-bold mb-6">
            Media & Resources
          </h1>
          <p class="text-xl text-purple-100 leading-relaxed">
            Explore our project galleries, videos, and resources showcasing our work across Uganda
          </p>
        </div>
      </div>
    </section>

    <!-- Media Gallery -->
    <section class="py-20">
      <div class="container-custom">
        <!-- Filter Tabs -->
        <div class="flex flex-wrap justify-center gap-4 mb-12">
          <button 
            v-for="category in categories"
            :key="category"
            @click="activeCategory = category"
            :class="[
              'px-6 py-3 rounded-full font-medium transition-all',
              activeCategory === category 
                ? 'bg-purple-600 text-white shadow-lg' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            ]"
          >
            {{ category }}
          </button>
        </div>

        <!-- Media Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="item in filteredMedia"
            :key="item.id"
            class="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
          >
            <div class="relative h-64 overflow-hidden">
              <img :src="item.image" :alt="item.title" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300">
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div class="absolute bottom-4 left-4 right-4">
                  <div class="flex items-center justify-between text-white">
                    <span class="text-sm font-medium">{{ item.category }}</span>
                    <div class="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                      <svg v-if="item.type === 'video'" class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                      <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="p-6">
              <h3 class="text-xl font-bold text-gray-900 mb-2">{{ item.title }}</h3>
              <p class="text-gray-600 mb-4">{{ item.description }}</p>
              <div class="flex items-center justify-between">
                <span class="text-sm text-gray-500">{{ item.date }}</span>
                <button class="text-purple-600 hover:text-purple-700 font-medium">
                  View Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>


  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const activeCategory = ref('All')

const categories = ['All', 'Construction', 'Sanitation', 'Agriculture', 'Transport', 'Consultancy']

const mediaItems = [
  {
    id: 1,
    title: 'School Construction Project',
    description: 'Building modern educational facilities in rural Uganda',
    category: 'Construction',
    type: 'image',
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    date: 'March 2024'
  },
  {
    id: 2,
    title: 'Sanitation Drive Video',
    description: 'Community cleanup and sanitation awareness campaign',
    category: 'Sanitation',
    type: 'video',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    date: 'February 2024'
  },
  {
    id: 3,
    title: 'Agricultural Innovation',
    description: 'Solar-powered irrigation systems for sustainable farming',
    category: 'Agriculture',
    type: 'image',
    image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    date: 'January 2024'
  },
  {
    id: 4,
    title: 'Road Infrastructure',
    description: 'Connecting communities through quality road construction',
    category: 'Construction',
    type: 'image',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    date: 'December 2023'
  },
  {
    id: 5,
    title: 'Transport Fleet',
    description: 'Our modern fleet serving construction and logistics needs',
    category: 'Transport',
    type: 'image',
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    date: 'November 2023'
  },
  {
    id: 6,
    title: 'Project Planning',
    description: 'Strategic planning and project management excellence',
    category: 'Consultancy',
    type: 'image',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    date: 'October 2023'
  }
]



const filteredMedia = computed(() => {
  if (activeCategory.value === 'All') {
    return mediaItems
  }
  return mediaItems.filter(item => item.category === activeCategory.value)
})
</script>