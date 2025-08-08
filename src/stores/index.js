// 单独导出pinia,便于维护,只需要在main.js中加入import
import { createPinia } from 'pinia'
import persist from 'pinia-plugin-persistedstate'

const pinia = createPinia()
pinia.use(persist)

export default pinia

// 我们从index.js里去拿user
// 然后在组件里就可以直接写 import {useUserStore} from '@/stores/index.js'
export * from '@/stores/modules/user.js'