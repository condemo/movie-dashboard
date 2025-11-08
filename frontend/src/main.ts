import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'
import './style.css';
import { useConfigStore } from './stores/config';
import Toast, { PluginOptions, POSITION } from 'vue-toastification'
import 'vue-toastification/dist/index.css'

const pinia = createPinia()

const app = createApp(App)
app.use(pinia)

const notifyOptions: PluginOptions = {
  position: POSITION.BOTTOM_CENTER,
  timeout: 2000,
  hideProgressBar: true,
  icon: false,
}
app.use(Toast, notifyOptions)


useConfigStore()
app.mount('#app')
