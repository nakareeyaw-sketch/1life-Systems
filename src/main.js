import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/styles/main.css'
import './style.css'
import '@fontsource/sarabun'
createApp(App)
  .use(router)
  .mount('#app')