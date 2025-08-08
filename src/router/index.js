import { createRouter, createWebHistory } from 'vue-router'
import {useUserStore} from '@/stores/index'
// createRouter 创建路由实例
// createWebHistory 创建 history 模式的路由 地址栏不会显示 #
// createWebHashHistory 创建 hash 模式的路由 地址栏会显示 #
// vue3router是向前兼容vue2的路由跳转方式的,就是$router.push()这种
// 在vue3中composeApi中,steup不支持this.$router,需要使用useRouter()来获取router实例
// 注意useRouter()是获取路由对象,那获取路由参数的话,需要使用useRoute()来获取路由参数,就只有一个r的区别
const router = createRouter({
  // meta.env.BASE_URL是vue3的环境变量,可以在vite.config.js中配置
  history: createWebHistory(import.meta.env.BASE_URL),
  // 路由架设
  routes: [
    { path:'/login',component:()=> import('@/views/login/LoginPage.vue')},
    { path:'/',component:()=> import('@/views/layout/LayoutContainer.vue'),
      redirect:'/article/manage',
      children:[
        {path:'/article/manage',component:()=> import('@/views/article/ArticleManage.vue')},
        {path:'/article/channel',component:()=> import('@/views/article/ArticleChannel.vue')},
        {path:'/user/profile',component:()=>import('@/views/user/UserProfile.vue')},
        {path:'/user/avatar',component:()=>import('@/views/user/UserAvatar.vue')},
        {path:'/user/password',component:()=>import('@/views/user/UserPassword.vue')},
      ]
    },
    {}
  ],
})

router.beforeEach((to)=>{
  const userStore = useUserStore()
  if(!userStore.token&to.path!=='/login') return '/login'
})

export default router
