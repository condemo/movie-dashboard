import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'
import './style.css';
import { useConfigStore } from './stores/config';

const pinia = createPinia()

const app = createApp(App)
app.use(pinia)
useConfigStore()

app.mount('#app')
