<template>
  <div class="min-h-screen">
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white overflow-hidden">
      <!-- Background Pattern -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute inset-0" style="background-image: url('data:image/svg+xml,%3Csvg width=&quot;60&quot; height=&quot;60&quot; viewBox=&quot;0 0 60 60&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot;%3E%3Cg fill=&quot;none&quot; fill-rule=&quot;evenodd&quot;%3E%3Cg fill=&quot;%23ffffff&quot; fill-opacity=&quot;0.1&quot;%3E%3Ccircle cx=&quot;30&quot; cy=&quot;30&quot; r=&quot;2&quot;/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')"></div>
      </div>
      
      <div class="container-custom relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-screen py-20">
          <!-- Hero Content -->
          <div class="text-center lg:text-left">
            <div class="inline-flex items-center px-4 py-2 bg-blue-700/50 rounded-full text-blue-200 text-sm font-medium mb-6">
              <span class="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
              Building Uganda's Future
            </div>
            
            <h1 class="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              Sustainable
              <span class="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                Infrastructure
              </span>
              for All
            </h1>
            
            <p class="text-xl lg:text-2xl text-blue-100 mb-8 leading-relaxed max-w-2xl">
              We design, construct and maintain resilient infrastructure and sanitation systems — empowering communities, creating jobs, and improving public health across Uganda.
            </p>
            
            <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <router-link to="/services" class="group relative px-8 py-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-semibold rounded-xl hover:from-yellow-400 hover:to-orange-400 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl">
                <span class="relative z-10">Explore Our Services</span>
                <div class="absolute inset-0 bg-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </router-link>
              <router-link to="/contact" class="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-200">
                Get In Touch
              </router-link>
            </div>
            
            <!-- Stats -->
            <div class="grid grid-cols-3 gap-6 text-center">
              <div>
                <div class="text-3xl font-bold text-yellow-400">50+</div>
                <div class="text-blue-200 text-sm">Projects</div>
              </div>
              <div>
                <div class="text-3xl font-bold text-yellow-400">100+</div>
                <div class="text-blue-200 text-sm">Communities</div>
              </div>
              <div>
                <div class="text-3xl font-bold text-yellow-400">500+</div>
                <div class="text-blue-200 text-sm">Jobs Created</div>
              </div>
            </div>
          </div>
          
          <!-- Hero Image -->
          <div class="relative">
            <div class="relative z-10">
              <img src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Construction workers" class="rounded-2xl shadow-2xl w-full h-96 object-cover">
              <div class="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl">
                <div class="flex items-center space-x-3">
                  <div class="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                    <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div>
                    <div class="font-semibold text-gray-900">Quality Assured</div>
                    <div class="text-gray-600 text-sm">ISO Certified</div>
                  </div>
                </div>
              </div>
            </div>
            <div class="absolute -top-4 -left-4 w-24 h-24 bg-yellow-400 rounded-full opacity-20 animate-pulse"></div>
            <div class="absolute -bottom-8 -left-8 w-32 h-32 bg-orange-400 rounded-full opacity-10 animate-pulse" style="animation-delay: 1s"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Section -->
    <section class="py-20 bg-gray-50">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Our Core Services
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive solutions for sustainable development and community empowerment across Uganda
          </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <router-link v-for="service in services" :key="service.id" :to="`/services#${service.slug}`" class="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden block">
            <div class="relative h-48 overflow-hidden">
              <img :src="service.image" :alt="service.title" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300">
              <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div class="absolute bottom-4 left-4 text-white">
                <div class="text-3xl mb-2">{{ service.icon }}</div>
              </div>
            </div>
            <div class="p-6">
              <h3 class="text-xl font-bold text-gray-900 mb-3">{{ service.title }}</h3>
              <p class="text-gray-600 mb-4">{{ service.overview }}</p>
              <div class="flex items-center text-blue-600 font-medium group-hover:text-blue-700">
                <span>Learn More</span>
                <svg class="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </div>
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section class="py-20 bg-white">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Building Tomorrow's
              <span class="text-blue-600">Uganda</span>
            </h2>
            <p class="text-lg text-gray-600 mb-6 leading-relaxed">
              Handymen Construction and Sanitation Company Limited delivers professional construction, sanitation, renewable-powered agriculture, and logistics services across Uganda. Our integrated approach combines engineering excellence with community-focused impact.
            </p>
            <div class="space-y-4">
              <div class="flex items-center space-x-3">
                <div class="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <span class="text-gray-700">ISO Certified Quality Standards</span>
              </div>
              <div class="flex items-center space-x-3">
                <div class="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <span class="text-gray-700">Sustainable Development Focus</span>
              </div>
              <div class="flex items-center space-x-3">
                <div class="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <span class="text-gray-700">Community Empowerment</span>
              </div>
            </div>
            <div class="mt-8">
              <router-link to="/about" class="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
                Learn More About Us
                <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </router-link>
            </div>
          </div>
          <div class="relative">
            <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Team meeting" class="rounded-2xl shadow-xl w-full h-96 object-cover">
            <div class="absolute -top-6 -left-6 w-24 h-24 bg-blue-600 rounded-full opacity-20"></div>
            <div class="absolute -bottom-6 -right-6 w-32 h-32 bg-yellow-400 rounded-full opacity-20"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
      <div class="container-custom text-center">
        <h2 class="text-4xl lg:text-5xl font-bold mb-6">
          Ready to Build Something Amazing?
        </h2>
        <p class="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
          Partner with us to create resilient communities through sustainable infrastructure and innovative solutions.
        </p>
        <div class="flex justify-center">
          <router-link to="/contact" class="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors">
            Start Your Project
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// Static services data with images
const services = [
  {
    id: 1,
    slug: 'construction',
    title: 'Construction',
    overview: 'Building works, roads, drainage, bridges, maintenance',
    icon: '🏗️',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    slug: 'sanitation-waste-management',
    title: 'Sanitation & Waste Management',
    overview: 'Public sanitation, drainage cleaning, waste collection',
    icon: '🚰',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    slug: 'agriculture',
    title: 'Agriculture',
    overview: 'Commercial farming, processing, livestock, poultry with renewable energy',
    icon: '🌱',
    image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 4,
    slug: 'trade-distribution',
    title: 'Trade & Distribution',
    overview: 'Import/export, wholesale, retail of materials and goods',
    icon: '📦',
    image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 5,
    slug: 'transport-logistics',
    title: 'Transport & Logistics',
    overview: 'Cargo, fleet management, passenger services',
    icon: '🚚',
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 6,
    slug: 'consultancy-representation',
    title: 'Consultancy & Representation',
    overview: 'Brokers, agents, project management',
    icon: '📊',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
]
</script>