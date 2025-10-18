import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // Import the router

createApp(App).use(router).mount('#app') // Tell Vue to use the router