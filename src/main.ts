import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './styles/main.css'

// Create Vue application instance
const app = createApp(App)

// Use plugins
app.use(router) // Routing

// Mount app to DOM
app.mount('#app')