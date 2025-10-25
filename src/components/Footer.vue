<template>
  <!-- Main footer with multiple sections -->
  <footer class="bg-gray-900 text-white">
    <div class="container-custom">
      
      <!-- Main footer content -->
      <div class="py-12 lg:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
        
        <!-- Company info -->
        <div class="lg:col-span-2">
          <div class="flex items-center space-x-3 mb-4">
            <img 
              src="/Selected logo for Handymen.png" 
              alt="Handymen Construction and Sanitation"
              class="h-12 w-12 object-contain"
            >
            <div>
              <h3 class="text-xl font-bold">Handymen Construction</h3>
              <p class="text-gray-300 text-sm">& Sanitation Company Limited</p>
            </div>
          </div>
          
          <p class="text-gray-300 mb-4 max-w-md">
            Building sustainable infrastructure and cleaner communities across Uganda through professional construction, sanitation, and agricultural services. Tackling unemployment and food insecurity through excellence in service delivery.
          </p>
          
          <!-- Registration info -->
          <p class="text-sm text-gray-400 mb-4">
            Registered with Uganda Registration Services Bureau (URSB)<br>
            TIN: 1042330059
          </p>
          
          <!-- Social links -->
          <div class="flex space-x-4">
            <a 
              v-for="social in socialLinks" 
              :key="social.platform"
              :href="social.url" 
              target="_blank" 
              rel="noopener noreferrer"
              class="text-gray-400 hover:text-white transition-colors duration-200"
              :aria-label="`Follow us on ${social.platform}`"
            >
              <component :is="social.icon" class="h-5 w-5" />
            </a>
          </div>
        </div>

        <!-- Quick links -->
        <div>
          <h4 class="text-lg font-semibold mb-4">Quick Links</h4>
          <nav class="space-y-2">
            <router-link 
              v-for="link in quickLinks" 
              :key="link.name"
              :to="link.path"
              class="block text-gray-300 hover:text-white transition-colors duration-200"
            >
              {{ link.name }}
            </router-link>
          </nav>
        </div>

        <!-- Contact info -->
        <div>
          <h4 class="text-lg font-semibold mb-4">Contact Info</h4>
          <div class="space-y-3 text-gray-300">
            <div class="flex items-start space-x-3">
              <MapPinIcon class="h-5 w-5 mt-0.5 flex-shrink-0" />
              <span>Queens Avenue, Gulu City, Uganda</span>
            </div>
            <div class="flex items-start space-x-3">
              <PhoneIcon class="h-5 w-5 mt-0.5 flex-shrink-0" />
              <div class="space-y-1">
                <a 
                  href="tel:+256779938116" 
                  class="block hover:text-white transition-colors"
                >
                  +256 779 938 116
                </a>
                <a 
                  href="tel:+256782792059" 
                  class="block hover:text-white transition-colors"
                >
                  +256 782 792 059
                </a>
              </div>
            </div>
            <div class="flex items-start space-x-3">
              <EnvelopeIcon class="h-5 w-5 mt-0.5 flex-shrink-0" />
              <a 
                href="mailto:contact@handymenconstruction.com" 
                class="hover:text-white transition-colors"
              >
                contact@handymenconstruction.com
              </a>
            </div>
            <div class="flex items-start space-x-3">
              <ClockIcon class="h-5 w-5 mt-0.5 flex-shrink-0" />
              <div class="text-sm">
                <div><strong>Weekdays:</strong> 8:00 AM - 5:00 PM</div>
                <div><strong>Saturday:</strong> 8:00 AM - 2:00 PM</div>
                <div><strong>Sunday:</strong> Closed</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer bottom -->
      <div class="border-t border-gray-800 py-6 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        
        <!-- Copyright -->
        <div class="text-gray-400 text-sm">
          © 2025 Handymen Construction and Sanitation Company Limited. All rights reserved.
        </div>
        
        <!-- Developer credit -->
        <div class="flex items-center space-x-2 text-gray-400 text-sm">
          <span>Website by</span>
          <img 
            src="/Onen Creative Logo.png" 
            alt="Onen Creative"
            class="h-6 w-auto object-contain"
          >
          <span>Onen Creative</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
// Import icons from Heroicons (you can replace with actual icon components)
const MapPinIcon = {
  template: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`
}

const EnvelopeIcon = {
  template: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`
}

const PhoneIcon = {
  template: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>`
}

const ClockIcon = {
  template: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`
}

// Social media links with icons
const socialLinks = [
  {
    platform: 'whatsapp',
    url: 'https://wa.me/256779938116',
    icon: {
      template: `<svg fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893-.001-3.189-1.262-6.209-3.553-8.485"/></svg>`
    }
  },
  {
    platform: 'x',
    url: 'https://x.com/handymenug',
    icon: {
      template: `<svg fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`
    }
  },
  {
    platform: 'linkedin',
    url: 'https://linkedin.com/company/handymen-construction-uganda',
    icon: {
      template: `<svg fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>`
    }
  },
  {
    platform: 'facebook',
    url: 'https://facebook.com/handymenconstructionug',
    icon: {
      template: `<svg fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`
    }
  }
]

// Quick navigation links
const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Media', path: '/media' },
  { name: 'Contact', path: '/contact' },
]
</script>