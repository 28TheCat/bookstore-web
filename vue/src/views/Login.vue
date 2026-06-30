<template>
  <div class="login-container">
    <div class="login-left">
      <div class="brand-content">
        <h1>管理系统</h1>
        <p>Enterprise Management System</p>
        <div class="features">
          <div class="feature-item">
            <el-icon>
              <Check />
            </el-icon>
            <span>高效便捷的用户管理</span>
          </div>
          <div class="feature-item">
            <el-icon>
              <Check />
            </el-icon>
            <span>安全可靠的数据保障</span>
          </div>
          <div class="feature-item">
            <el-icon>
              <Check />
            </el-icon>
            <span>简洁友好的操作体验</span>
          </div>
        </div>
      </div>
    </div>
    <div class="login-right">
      <div class="login-box">
        <div class="login-header">
          <h2>用户登录</h2>
          <p>请输入您的账号信息</p>
        </div>
        <el-form :model="form" :rules="rules" ref="formRef" class="login-form">
          <el-form-item prop="username">
            <el-input v-model="form.username" placeholder="用户名 / 手机号" size="large" prefix-icon="User" />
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
          <span>© 2026 管理系统 All Rights Reserved</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { User, Lock, View, Hide, Check } from '@element-plus/icons-vue'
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
    { required: true, message: '请输入用户名', trigger: 'blur' }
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
      localStorage.setItem('token', res.token)
      localStorage.setItem('role', role)
      localStorage.setItem('username', res.data?.username || form.username)
      ElMessage.success('登录成功')
      if (role === 'admin') {
        router.push('/admin/users')
      } else {
        router.push('/user/home')
      }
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
.login-container {
  min-height: 100vh;
  display: flex;
}

.login-left {
  flex: 1;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.login-left::before {
  content: '';
  position: absolute;
  width: 300px;
  height: 300px;
  background: linear-gradient(135deg, rgba(64, 158, 255, 0.3), rgba(118, 75, 162, 0.3));
  border-radius: 50%;
  top: -100px;
  left: -100px;
}

.login-left::after {
  content: '';
  position: absolute;
  width: 200px;
  height: 200px;
  background: linear-gradient(135deg, rgba(118, 75, 162, 0.3), rgba(64, 158, 255, 0.3));
  border-radius: 50%;
  bottom: -50px;
  right: -50px;
}

.brand-content {
  z-index: 1;
  color: #fff;
  padding: 40px;
}

.brand-content h1 {
  font-size: 48px;
  font-weight: 700;
  margin: 0 0 16px 0;
  letter-spacing: 4px;
}

.brand-content p {
  font-size: 18px;
  margin: 0 0 40px 0;
  opacity: 0.8;
  letter-spacing: 2px;
}

.features {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 16px;
  opacity: 0.9;
}

.feature-item .el-icon {
  color: #409eff;
  font-size: 20px;
}

.login-right {
  flex: 1;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.login-box {
  width: 320px;
  padding: 20px;
}

.login-header {
  margin-bottom: 32px;
}

.login-header h2 {
  margin: 0 0 8px 0;
  font-size: 28px;
  font-weight: 600;
  color: #303133;
}

.login-header p {
  margin: 0;
  color: #909399;
  font-size: 14px;
}

.login-form {
  margin-bottom: 24px;
}

.login-form :deep(.el-input__wrapper) {
  padding: 4px 16px;
}

.password-toggle {
  cursor: pointer;
  color: #909399;
  transition: color 0.3s;
}

.password-toggle:hover {
  color: #409eff;
}

.login-footer {
  text-align: center;
  color: #c0c4cc;
  font-size: 12px;
}
</style>
