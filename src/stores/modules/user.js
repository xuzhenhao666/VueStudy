import { userGetInfoService } from '@/api/user'
import {defineStore} from 'pinia'
import {ref} from 'vue'

export const useUserStore = defineStore('big-user',()=>{
    const token = ref('')
    const user = ref({})
    // 获取用户信息
    const getUser = async ()=>{
        const res = await userGetInfoService() // 请求获取数据
        user.value = res.data.data
    }
    // 设置用户信息(也可以删除)
    const setUser = (obj)=>{
        user.value = obj
    }

    const setToken = (newtoken) => {
        token.value = newtoken
    }
    // 实际上remove是可以写在setToken里面,就是把token设置为空即可
    const removeToken = ()=>{
        token.value = ''
    }
    return {token,setToken,removeToken,user,getUser,setUser}

},{
    persist:true
})