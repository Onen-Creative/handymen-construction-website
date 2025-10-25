<template>
  <!-- Contact form component with validation -->
  <form @submit.prevent="handleSubmit" class="space-y-6">
    
    <!-- Name and Email row -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      
      <!-- Name field -->
      <div>
        <label for="name" class="block text-sm font-medium text-gray-700 mb-2">
          Name <span class="text-red-500">*</span>
        </label>
        <input
          id="name"
          v-model="form.name"
          type="text"
          required
          class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
          :class="{ 'border-red-500': errors.name }"
          placeholder="Your full name"
        >
        <p v-if="errors.name" class="mt-1 text-sm text-red-600">{{ errors.name }}</p>
      </div>

      <!-- Email field -->
      <div>
        <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
          Email <span class="text-red-500">*</span>
        </label>
        <input
          id="email"
          v-model="form.email"
          type="email"
          required
          class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
          :class="{ 'border-red-500': errors.email }"
          placeholder="your.email@example.com"
        >
        <p v-if="errors.email" class="mt-1 text-sm text-red-600">{{ errors.email }}</p>
      </div>
    </div>

    <!-- Phone and Organization row -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      
      <!-- Phone field -->
      <div>
        <label for="phone" class="block text-sm font-medium text-gray-700 mb-2">
          Phone
        </label>
        <input
          id="phone"
          v-model="form.phone"
          type="tel"
          class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
          placeholder="+256 XXX XXX XXX"
        >
      </div>

      <!-- Organization field -->
      <div>
        <label for="organization" class="block text-sm font-medium text-gray-700 mb-2">
          Organization
        </label>
        <input
          id="organization"
          v-model="form.organization"
          type="text"
          class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
          placeholder="Your company or organization"
        >
      </div>
    </div>

    <!-- Subject field -->
    <div>
      <label for="subject" class="block text-sm font-medium text-gray-700 mb-2">
        Subject <span class="text-red-500">*</span>
      </label>
      <input
        id="subject"
        v-model="form.subject"
        type="text"
        required
        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
        :class="{ 'border-red-500': errors.subject }"
        placeholder="What is this regarding?"
      >
      <p v-if="errors.subject" class="mt-1 text-sm text-red-600">{{ errors.subject }}</p>
    </div>

    <!-- Message field -->
    <div>
      <label for="message" class="block text-sm font-medium text-gray-700 mb-2">
        Message <span class="text-red-500">*</span>
      </label>
      <textarea
        id="message"
        v-model="form.message"
        required
        rows="6"
        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors resize-vertical"
        :class="{ 'border-red-500': errors.message }"
        placeholder="Please describe your inquiry in detail..."
      ></textarea>
      <p v-if="errors.message" class="mt-1 text-sm text-red-600">{{ errors.message }}</p>
    </div>



    <!-- Submit button -->
    <div>
      <button
        type="submit"
        class="w-full btn-primary"
      >
        Send Message
      </button>
    </div>


  </form>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'

// Form state
const form = reactive({
  name: '',
  email: '',
  phone: '',
  organization: '',
  subject: '',
  message: ''
})



// Validation errors
const errors = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
})



// Validate form
const validateForm = (): boolean => {
  let isValid = true
  
  // Reset errors
  Object.keys(errors).forEach(key => {
    errors[key as keyof typeof errors] = ''
  })
  
  // Name validation
  if (!form.name.trim()) {
    errors.name = 'Name is required'
    isValid = false
  }
  
  // Email validation
  if (!form.email.trim()) {
    errors.email = 'Email is required'
    isValid = false
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Please enter a valid email address'
    isValid = false
  }
  
  // Subject validation
  if (!form.subject.trim()) {
    errors.subject = 'Subject is required'
    isValid = false
  }
  
  // Message validation
  if (!form.message.trim()) {
    errors.message = 'Message is required'
    isValid = false
  } else if (form.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters long'
    isValid = false
  }
  
  return isValid
}

// Handle form submission
const handleSubmit = () => {
  // Validate form
  if (!validateForm()) {
    return
  }
  
  // Create mailto link
  const subject = encodeURIComponent(form.subject)
  const body = encodeURIComponent(
    `Name: ${form.name}\n` +
    `Email: ${form.email}\n` +
    `Phone: ${form.phone}\n` +
    `Organization: ${form.organization}\n\n` +
    `Message:\n${form.message}`
  )
  
  const mailtoLink = `mailto:contact@handymenconstruction.com?subject=${subject}&body=${body}`
  window.location.href = mailtoLink
}
</script>

<style scoped>
.loading {
  cursor: wait;
}
</style>