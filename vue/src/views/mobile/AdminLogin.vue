<template>
  <div class="mobile-login-container">
    <div class="login-header">
      <div class="logo">
        <el-icon size="48">
          <User />
        </el-icon>
      </div>
      <h2>管理后台</h2>
      <p>Admin Management System</p>
    </div>
    
    <el-form :model="form" :rules="rules" ref="formRef" class="login-form">
      <el-form-item prop="username">
        <el-input v-model="form.username" placeholder="管理员账号" size="large" prefix-icon="User" />
      </el-form-item>
      <el-form-item prop="password">
        <el-input v-model="form.password" :type="showPassword ? 'text' : 'password'" placeholder="密码" size="large"
          prefix-icon="Lock" @keyup.enter="handleLogin">
          <template #suffix>
            <el-icon @click="showPassword = !showPassword" class="password-toggle">
              <View v-if="!showPassword" />
              <Hide v-else />
            </el-icon>
          </template>
        </el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" size="large" style="width: 100%" :loading="loading" @click="handleLogin">
          登 录
        </el-button>
      </el-form-item>
    </el-form>
    
    <div class="login-footer">
      <span>© 2026 管理后台</span>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { User, Lock, View, Hide } from '@element-plus/icons-vue'
import { login } from '@/api/auth'

const router = useRouter()
const formRef = ref(null)
const loading = ref(false)
const showPassword = ref(false)

const form = reactive({
  username: '',
  password: ''
})

const rules = {
  username: [
    { required: true, message: '请输入管理员账号', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' }
  ]
}

const handleLogin = async () => {
  if (!formRef.value) return
  await formRef.value.validate((valid) => {
    if (!valid) return
  })

  loading.value = true
  try {
    const res = await login(form.username, form.password)
    if (res.code === 200) {
      const role = res.data?.role || 'user'
      if (role !== 'admin') {
        ElMessage.error('请使用管理员账号登录')
        loading.value = false
        return
      }
      localStorage.setItem('token', res.token)
      localStorage.setItem('role', 'admin')
      localStorage.setItem('username', res.data?.username || form.username)
      ElMessage.success('登录成功')
      router.push('/m/admin')
    } else {
      ElMessage.error(res.message || '登录失败')
    }
  } catch (error) {
    ElMessage.error('登录失败：' + (error.message || '网络错误'))
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.mobile-login-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #2d3748 0%, #1a202c 50%, #171923 100%);
  padding: 20px;
}

.login-header {
  text-align: center;
  margin-bottom: 40px;
}

.logo {
  margin-bottom: 20px;
}

.logo :deep(.el-icon) {
  color: #ff9500;
}

.login-header h2 {
  margin: 0 0 8px 0;
  font-size: 28px;
  font-weight: 700;
  color: #fff;
}

.login-header p {
  margin: 0;
  color: rgba(255, 255, 255, 0.7);
  font-size: 14px;
}

.login-form {
  width: 100%;
  max-width: 320px;
  background: #fff;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
}

.login-form :deep(.el-input__wrapper) {
  padding: 6px 16px;
}

.password-toggle {
  cursor: pointer;
  color: #909399;
}

.login-footer {
  margin-top: 30px;
  text-align: center;
  color: rgba(255, 255, 255, 0.5);
  font-size: 12px;
}
</style>
