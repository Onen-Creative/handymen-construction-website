<template>
  <div class="min-h-screen bg-white">
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-blue-900 to-blue-800 text-white py-20">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-5xl lg:text-6xl font-bold mb-6">
            Our Services
          </h1>
          <p class="text-xl text-blue-100 leading-relaxed">
            Comprehensive solutions for sustainable development and community empowerment across Uganda
          </p>
        </div>
      </div>
    </section>

    <!-- Services Overview -->
    <section class="py-20">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="text-4xl font-bold text-gray-900 mb-4">
            Services & Example Projects
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            We deliver comprehensive solutions across multiple sectors, creating sustainable impact through professional excellence.
          </p>
        </div>
        
        <div class="space-y-12">
          <div 
            v-for="service in servicesData"
            :key="service.sector"
            :id="service.slug"
            class="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
          >
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-0">
              <div class="relative h-64 lg:h-auto">
                <img :src="service.image" :alt="service.sector" class="w-full h-full object-cover">
                <div class="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"></div>
                <div class="absolute bottom-6 left-6 text-white">
                  <div class="text-4xl mb-2">{{ service.icon }}</div>
                  <h3 class="text-2xl font-bold">{{ service.sector }}</h3>
                </div>
              </div>
              
              <div class="p-8">
                <p class="text-gray-600 mb-6">{{ service.description }}</p>
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 class="text-lg font-semibold text-gray-900 mb-4">Services & Activities</h4>
                    <ul class="space-y-2">
                      <li 
                        v-for="activity in service.activities"
                        :key="activity"
                        class="flex items-center text-gray-700"
                      >
                        <svg class="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                        </svg>
                        {{ activity }}
                      </li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 class="text-lg font-semibold text-gray-900 mb-4">Example Projects</h4>
                    <ul class="space-y-2">
                      <li 
                        v-for="project in service.examples"
                        :key="project"
                        class="flex items-center text-gray-700"
                      >
                        <svg class="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {{ project }}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 bg-gray-50">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <h2 class="text-4xl font-bold text-gray-900 mb-6">
            Ready to Start Your Project?
          </h2>
          <p class="text-xl text-gray-700 mb-8 leading-relaxed">
            Contact us today to discuss your construction, sanitation, or agricultural project needs.
          </p>
          <div class="flex justify-center">
            <router-link to="/contact" class="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
              Get In Touch
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// Services data with detailed information
const servicesData = [
  {
    sector: 'Construction',
    slug: 'construction',
    description: 'Building works, roads, drainage, bridges, maintenance',
    icon: '🏗️',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    activities: [
      'Building works and infrastructure',
      'Road construction and maintenance',
      'Drainage systems installation',
      'Bridge construction and repair',
      'General maintenance services'
    ],
    examples: [
      'School buildings',
      'Housing projects',
      'Office buildings',
      'Community centers'
    ]
  },
  {
    sector: 'Sanitation & Waste Management',
    slug: 'sanitation-waste-management',
    description: 'Public sanitation, drainage cleaning, waste collection',
    icon: '🚰',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    activities: [
      'Public sanitation facility design',
      'Drainage cleaning services',
      'Waste collection systems',
      'Sanitation infrastructure maintenance',
      'Environmental health consulting'
    ],
    examples: [
      'Community sanitation drives',
      'Market cleanup services',
      'Public toilet facilities',
      'Waste management systems'
    ]
  },
  {
    sector: 'Agriculture',
    slug: 'agriculture',
    description: 'Commercial farming, processing, livestock, poultry',
    icon: '🌱',
    image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    activities: [
      'Commercial farming operations',
      'Agricultural processing facilities',
      'Livestock management',
      'Poultry farming systems',
      'Renewable energy integration'
    ],
    examples: [
      'Poultry farms',
      'Vegetable farming projects',
      'Solar irrigation systems',
      'Livestock management systems'
    ]
  },
  {
    sector: 'Trade & Distribution',
    slug: 'trade-distribution',
    description: 'Import/export, wholesale, retail of materials and goods',
    icon: '📦',
    image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    activities: [
      'Import/export operations',
      'Wholesale distribution',
      'Retail supply chains',
      'Materials procurement',
      'Supply chain management'
    ],
    examples: [
      'Regional distribution hubs',
      'Construction materials supply',
      'Agricultural products distribution',
      'Equipment procurement'
    ]
  },
  {
    sector: 'Transport & Logistics',
    slug: 'transport-logistics',
    description: 'Cargo, fleet management, passenger services',
    icon: '🚚',
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    activities: [
      'Cargo transportation',
      'Fleet management services',
      'Passenger transport',
      'Logistics coordination',
      'Route optimization'
    ],
    examples: [
      'Construction materials delivery fleet',
      'Agricultural products transport',
      'Equipment logistics',
      'Passenger services'
    ]
  },
  {
    sector: 'Consultancy & Representation',
    slug: 'consultancy-representation',
    description: 'Brokers, agents, project management',
    icon: '📊',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    activities: [
      'Project management consulting',
      'Brokerage services',
      'Agent representation',
      'Feasibility studies',
      'Contract administration'
    ],
    examples: [
      'Project advisory services',
      'Bid representation',
      'Contract negotiations',
      'Project oversight'
    ]
  }
]
</script>