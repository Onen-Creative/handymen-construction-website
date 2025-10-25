<template>
  <!-- Main app container -->
  <div id="app" class="min-h-screen bg-white flex flex-col">
    <!-- Global header component -->
    <Header />
    
    <!-- Main content area with router views -->
    <main class="flex-grow">
      <router-view />
    </main>
    
    <!-- Global footer component -->
    <Footer />
  </div>
</template>

<script setup lang="ts">
// Import components
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
</script>

<style>
/* Smooth scrolling for better UX */
html {
  scroll-behavior: smooth;
}

/* Custom scrollbar styling */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
}

::-webkit-scrollbar-thumb {
  background: #0ea5e9;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #0284c7;
}
</style>