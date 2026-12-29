import { createApp } from 'vue'
import App from './App.vue'

import "@/@iconify/icons-bundle";
import "@/assets/font.css";
import "@/assets/base.css";
import "@/assets/global.css";
import registerServices from '@/core/registerService';

const app = createApp(App)

registerServices(app)

app.config.errorHandler = (err, instance, info) => {
    console.error('Global Vue Error:', err)
    console.log('Component Instance:', instance?.$options?.name)
    console.log('Vue Error Info:', info)
}

app.mount('#app')
