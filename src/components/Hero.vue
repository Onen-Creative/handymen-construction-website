<template>
  <!-- Reusable hero component -->
  <section 
    class="bg-gradient-to-br from-primary-50 to-primary-100 relative overflow-hidden"
    :class="paddingClass"
  >
    <div class="container-custom">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        <!-- Hero content -->
        <div class="text-center lg:text-left" :class="contentAlignment">
          <h1 class="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            {{ title }}
          </h1>
          
          <p 
            v-if="subtitle"
            class="text-xl lg:text-2xl text-gray-700 mb-8 leading-relaxed"
            :class="subtitleClass"
          >
            {{ subtitle }}
          </p>
          
          <!-- CTA Buttons -->
          <div 
            v-if="ctas && ctas.length > 0"
            class="flex flex-col sm:flex-row gap-4"
            :class="ctaAlignment"
          >
            <router-link 
              v-for="cta in ctas"
              :key="cta.text"
              :to="cta.url"
              :class="cta.class"
            >
              {{ cta.text }}
            </router-link>
          </div>
        </div>
        
        <!-- Hero image/illustration -->
        <div v-if="showIllustration" class="relative">
          <div class="bg-primary-200 rounded-2xl h-80 lg:h-96 flex items-center justify-center">
            <slot name="illustration">
              <!-- Default illustration slot -->
              <span class="text-primary-600 text-lg">Hero Illustration</span>
            </slot>
          </div>
        </div>
      </div>
    </div>

    <!-- Background decoration -->
    <div class="absolute top-0 right-0 w-1/3 h-1/3 bg-primary-200 rounded-full -translate-y-1/2 translate-x-1/2 opacity-50"></div>
    <div class="absolute bottom-0 left-0 w-1/4 h-1/4 bg-secondary-200 rounded-full translate-y-1/2 -translate-x-1/2 opacity-50"></div>
  </section>
</template>

<script setup lang="ts">
// Define component props
interface CTA {
  text: string
  url: string
  class: string
}

interface Props {
  title: string
  subtitle?: string
  ctas?: CTA[]
  padding?: 'normal' | 'large'
  alignment?: 'left' | 'center'
  showIllustration?: boolean
}

// Set default props
withDefaults(defineProps<Props>(), {
  padding: 'normal',
  alignment: 'left',
  showIllustration: true,
  ctas: () => []
})

// Compute classes based on props
const paddingClass = computed(() => ({
  'py-12 lg:py-20': props.padding === 'normal',
  'py-20 lg:py-32': props.padding === 'large'
}))

const contentAlignment = computed(() => ({
  'text-center': props.alignment === 'center',
  'text-left': props.alignment === 'left'
}))

const subtitleClass = computed(() => ({
  'max-w-2xl mx-auto': props.alignment === 'center',
  'max-w-xl': props.alignment === 'left'
}))

const ctaAlignment = computed(() => ({
  'justify-center': props.alignment === 'center',
  'justify-start': props.alignment === 'left'
}))
</script>