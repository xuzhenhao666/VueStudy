<script setup>
import { ref, watch } from 'vue'
import { User, Lock } from '@element-plus/icons-vue'
import { userRegisterService, userLoginService } from '@/api/user'
import { useUserStore } from '@/stores'
import { useRouter } from 'vue-router'
const isRegister = ref(false)

const formModel = ref({
  username: '',
  password: '',
  repassword: ''
})

const form = ref()
const register = async () => {
  // 添加表单预校验操作,校验成功->开始注册,校验失败则提示,
  // 本来是失焦时被校验到,但现在我提交时,也会被校验到了
  await form.value.validate()
  await userRegisterService(formModel.value)
  // 这里的ElMessage是全局变量,谁都能用,Elinst声明
  ElMessage.success('注册成功')
  // 切换到登录
  isRegister.value = false
}


// 登录
const userStore = useUserStore()
const router = useRouter()
const login = async () => {
  await form.value.validate()
  const res = await userLoginService(formModel.value)
  userStore.setToken(res.data.token)
  ElMessage.success('登录成功')
  router.push('/')
}

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 5, max: 10, message: '用户名必须是5-10位的字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    {
      pattern: /^\S{6,15}$/,
      message: '密码必须是6-15位的非空字符',
      trigger: 'blur'
    }
  ],
  repassword: [
    { required: true, message: '请再次输入密码', trigger: 'blur' },
    {
      pattern: /^\S{6,15}$/,
      message: '密码必须是6-15的非空字符',
      trigger: 'blur'
    },
    {
      validator: (rule, value, callback) => {
        if (value !== formModel.value.password) {
          callback(new Error('两次输入密码不一致!'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ]
}
// 监视isregister是否发生变化,改变了则表单内容需要修改
watch(isRegister, () => {
  formModel.value = {
    username: '',
    password: '',
    repassword: ''
  }
})
</script>

<template>
  <el-row class="login-page">
    <el-col :span="12" class="bg"></el-col>
    <el-col :span="6" :offset="3" class="form">
      <!-- 在注册和登录界面,我们用的是elementUI封装好的组件,
             1.span表示分割部分,我们把整个界面看成1行,则这一行规定被分为24分,span为分得的行数,比如上面就分了12,登录分了6,然后offset控制离左边隔开3分
             
             2. 校验部分,还是直接看文档来的更快,最主要的就是记住4个东西
                1. :model="ruleForm",绑定表单数据对象，用来存表单所有的数据的,绑定完可以同意管理
                2. :rules="rules",配置规则的,比如用户名和密码的格式
                3. v-model="ruleForm.xxx",这个是绑定input对应的ruleForm里面的属性
                4. prop="xxx",这个是接收表单内容
                说白了就是1,3来配置好规则,绑在大框架上面,2,4用来在里面接收后规则判断数据是否符合格式,然后再通过v-model送出去
            -->

      <!-- 注册界面,使用v-if来确定是否是这个界面 -->
      <el-form :model="formModel" :rules="rules" ref="form" size="large" autocomplete="off" v-if="isRegister">
        <!--提示是注册界面,大标题,用item包起来了-->
        <el-form-item>
          <h1>注册</h1>
        </el-form-item>
        <!-- 输入用户名 -->
        <el-form-item prop="username">
          <el-input v-model="formModel.username" :prefix-icon="User" placeholder="请输入用户名"></el-input>
        </el-form-item>
        <!-- 输入密码 -->
        <el-form-item prop="password">
          <el-input v-model="formModel.password" :prefix-icon="Lock" type="password" placeholder="请输入密码">
          </el-input>
        </el-form-item>
        <!-- 确认密码 -->
        <el-form-item prop="repassword">
          <el-input v-model="formModel.repassword" :prefix-icon="Lock" type="password" placeholder="请再次输入密码">
          </el-input>
        </el-form-item>
        <!-- 注册 -->
        <el-form-item>
          <el-button @click="register" class="button" type="primary" auto-insert-space>注册</el-button>
        </el-form-item>
        <!-- 返回 -->
        <el-form-item>
          <el-link type="info" :underline="false" @click="isRegister = false">返回</el-link>
        </el-form-item>
      </el-form>

      <!-- 登陆界面 -->
      <el-form :model="formModel" :rules="rules" ref="form" size="large" autocomplete="off" v-else>
        <!--提示是注册界面,大标题,用item包起来了-->
        <el-form-item>
          <h1>登录</h1>
        </el-form-item>
        <!-- 输入用户名 -->
        <el-form-item prop="username">
          <el-input v-model="formModel.username" :prefix-icon="User" placeholder="请输入用户名"></el-input>
        </el-form-item>
        <!-- 输入密码 -->
        <el-form-item prop="password">
          <el-input v-model="formModel.password" :prefix-icon="Lock" type="password" placeholder="请输入密码">
          </el-input>
        </el-form-item>
        <!-- 登录 -->
        <el-form-item>
          <el-button class="button" type="primary" auto-insert-space @click="login">登录</el-button>
        </el-form-item>
        <!-- 返回 -->
        <el-form-item>
          <el-link type="info" :underline="false" @click="isRegister = true">注册</el-link>
        </el-form-item>
      </el-form>

    </el-col>
  </el-row>
</template>

<style lang="scss" scoped>
.login-page {
  height: 100vh;
  background-color: #fff;

  .bg {
    background: url('@/assets/logo2.png') no-repeat 60% center / 240px auto,
      url('@/assets/login_bg.jpg') no-repeat center / cover;
    border-radius: 0 20px 20px 0;
  }

  .form {
    display: flex;
    flex-direction: column;
    justify-content: center;
    user-select: none;

    .title {
      margin: 0 auto;
    }

    .button {
      width: 100%;
    }

    .flex {
      width: 100%;
      display: flex;
      justify-content: space-between;
    }
  }
}
</style>