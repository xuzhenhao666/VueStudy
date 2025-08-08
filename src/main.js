import { createApp } from 'vue'

// 这一行对应pinia,就在stores里面
import pinia from '@/stores/index'

import App from './App.vue'
import router from './router'
import '@/assets/main.scss'


const app = createApp(App)
// 直接连写了,这是用的本地化存储
app.use(pinia)
app.use(router)
app.mount('#app')
