// 以后配置的时候,要么从这里来找,或者去axios官网里直接cv即可
import axios from 'axios'
import { useUserStore } from '@/stores'
import { ElMessage } from 'element-plus'
import router from '@/router'

const baseURL = 'http://big-event-vue-api-t.itheima.net'
const instance = axios.create({
    // 基地址以及超时时间,直接写就行,写个10s吧
    baseURL,
    timeout: 10000
})

// 设置请求拦截,requset就是请求
instance.interceptors.request.use((config)=>{
    // 没有token就无法请求,当然你有了头子之后还要添加到header里面才能进行别的操作
    // const userStore = useUserStore()
    // if(!userStore.token){return config}
    // // 有了头子就加到header里面,前提是要先保留header原有配置
    // config.headers.Authorization = userStore.token
    // return config

    // 书里的写法:
    const userStore = useUserStore()
    if (userStore.token) {
      config.headers.Authorization = userStore.token
    }
    return config
},(err)=>Promise.reject(err))


// 在接口文档中,说明的响应返回的数据中code = 0时说明请求成功,因此就可以基于code来写
instance.interceptors.response.use((res) => {    
    if(res.data.code === 0){
        // 直接从这里出去即可
        return res
    }
    // 到这里意味着就失败了,一般都是先处理成功再处理失败啊
    // TODO 3. 处理业务失败
    ElMessage.error({ message: res.data.message || '服务异常', type: 'error' })
    // TODO 4. 摘取核心响应数据
    return Promise.reject(res.data)
},
(err) => {
// TODO 5. 处理401错误
// 如果出现401说明权限不组也就是没token或者token过期了
// 401是status,那么用if判断,这里用问号是可能会出现请求超时的情况, 只有确实有response且状态码为401时才跳转登录
    ElMessage({ message: err.response.data.message || '服务异常', type: 'error' })
    console.log(err)
    if(err.response?.status === 401){
        router.push('/login')
    }
    return Promise.reject(err)
})

// 默认导出
export default instance
// 按需导出
export {baseURL}