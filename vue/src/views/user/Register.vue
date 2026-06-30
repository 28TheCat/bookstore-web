<template>
  <div class="register-container">
    <div class="register-left">
      <div class="left-content">
        <el-icon class="brand-icon"><Reading /></el-icon>
        <h2 class="brand-title">云香书屋</h2>
        <p class="brand-desc">为您提供优质的图书服务体验</p>
        <div class="brand-features">
          <div class="feature-item">
            <el-icon><Collection /></el-icon>
            <span>海量图书</span>
          </div>
          <div class="feature-item">
            <el-icon><Sell /></el-icon>
            <span>极速配送</span>
          </div>
          <div class="feature-item">
            <el-icon><Lock /></el-icon>
            <span>安全保障</span>
          </div>
        </div>
      </div>
    </div>

    <div class="register-right">
      <div class="right-content">
        <div class="register-card">
          <div class="card-header">
            <h1 class="register-title">用户注册</h1>
            <p class="register-subtitle">创建您的账户，开启阅读之旅</p>
          </div>

          <el-form
            ref="registerFormRef"
            :model="form"
            :rules="rules"
            class="register-form"
            size="large"
          >
            <el-form-item prop="username">
              <el-input
                v-model="form.username"
                placeholder="请输入用户名"
                clearable
                :prefix-icon="User"
              />
            </el-form-item>
            <el-form-item prop="password">
              <el-input
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="请输入密码"
                clearable
                :prefix-icon="Lock"
              >
                <template #suffix>
                  <el-icon @click="showPassword = !showPassword" style="cursor: pointer;">
                    <View v-if="!showPassword" />
                    <Hide v-else />
                  </el-icon>
                </template>
              </el-input>
            </el-form-item>
            <el-form-item prop="checkPassword">
              <el-input
                v-model="form.checkPassword"
                :type="showPassword ? 'text' : 'password'"
                placeholder="请确认密码"
                clearable
                :prefix-icon="Lock"
              >
                <template #suffix>
                  <el-icon @click="showPassword = !showPassword" style="cursor: pointer;">
                    <View v-if="!showPassword" />
                    <Hide v-else />
                  </el-icon>
                </template>
              </el-input>
            </el-form-item>
            <el-form-item prop="email">
              <el-input
                v-model="form.email"
                placeholder="请输入邮箱地址"
                clearable
                :prefix-icon="Message"
              />
            </el-form-item>

            <el-form-item>
              <el-radio-group v-model="form.identity" class="identity-group">
                <el-radio value="ordinary">
                  <span class="radio-text">普通用户</span>
                </el-radio>
                <el-radio value="business">
                  <span class="radio-text">企业用户</span>
                </el-radio>
              </el-radio-group>
            </el-form-item>

            <el-form-item>
              <el-button
                class="register-btn"
                type="primary"
                :loading="loading"
                @click="handleRegister"
              >
                <el-icon v-if="!loading"><Right /></el-icon>
                <span v-if="!loading">立即注册</span>
                <span v-else>注册中...</span>
              </el-button>
            </el-form-item>
          </el-form>

          <div class="register-links">
            <span class="link-text">已有账号？</span>
            <router-link to="/login" class="link-btn">立即登录</router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { defineComponent, reactive, ref, getCurrentInstance } from 'vue'
import { ElMessage } from 'element-plus'
import {
  User,
  Lock,
  View,
  Hide,
  Right,
  Message,
  Reading,
  Collection,
  Sell
} from '@element-plus/icons-vue'
import storage from '@/libs/storage'
import { delCookie } from '@/util'
import { userApi } from '@/api'

export default defineComponent({
  name: 'RegisterPage',
  setup () {
    const { proxy } = getCurrentInstance()
    const registerFormRef = ref(null)
    const loading = ref(false)
    const showPassword = ref(false)

    const form = reactive({
      username: '',
      password: '',
      checkPassword: '',
      email: '',
      identity: 'ordinary'
    })

    const validateCheckPassword = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请确认密码'))
      } else if (value !== form.password) {
        callback(new Error('两次输入的密码不一致'))
      } else {
        callback()
      }
    }

    const rules = {
      username: [
        { required: true, message: '请输入用户名称', trigger: 'blur' },
        { min: 6, max: 20, message: '用户名长度为6-20个字符', trigger: 'blur' },
        { pattern: /^[a-zA-Z_][a-zA-Z0-9_]*$/, message: '用户名只能包含字母、数字、下划线，且不能以数字开头', trigger: 'blur' }
      ],
      password: [
        { required: true, message: '请输入用户密码', trigger: 'blur' },
        { min: 8, max: 20, message: '密码长度为8-20个字符', trigger: 'blur' },
        { pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]+$/, message: '密码必须包含大小写字母和数字', trigger: 'blur' }
      ],
      checkPassword: [
        { required: true, validator: validateCheckPassword, trigger: 'blur' }
      ],
      email: [
        { required: true, message: '请输入邮箱地址', trigger: 'blur' },
        { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
      ]
    }

    const checkUsername = () => {
      return userApi.checkUserExist(form.username).then(res => {
        if (res.data === '用户名已存在') {
          ElMessage.error('用户名已被注册')
          return false
        }
        return true
      }).catch(() => {
        return true
      })
    }

    const handleRegister = () => {
      registerFormRef.value.validate(async valid => {
        if (!valid) return

        const isAvailable = await checkUsername()
        if (!isAvailable) return

        loading.value = true

        const data = {
          username: form.username,
          password: form.password,
          identity: form.identity,
          email: form.email
        }

        userApi.register(data)
          .then(res => {
            if (res.data === '注册成功') {
              ElMessage.success('注册成功，请登录')
              proxy.$router.push({ path: '/login' })
            } else {
              ElMessage.error(res.data)
            }
          })
          .catch(() => {
            ElMessage.error('注册失败，请稍后重试')
          })
          .finally(() => {
            loading.value = false
          })
      })
    }

    return {
      User,
      Lock,
      View,
      Hide,
      Right,
      Message,
      Reading,
      Collection,
      Sell,
      registerFormRef,
      form,
      rules,
      loading,
      showPassword,
      handleRegister
    }
  }
})
</script>

<style scoped>
.register-container {
  display: flex;
  height: 100vh;
}

.register-left {
  flex: 1.2;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.register-left::before {
  content: '';
  position: absolute;
  width: 300px;
  height: 300px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  top: -100px;
  right: -100px;
}

.register-left::after {
  content: '';
  position: absolute;
  width: 200px;
  height: 200px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 50%;
  bottom: -50px;
  left: -50px;
}

.left-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  color: #fff;
  z-index: 1;
}

.brand-icon {
  font-size: 72px;
  color: #fff;
  margin-bottom: 24px;
}

.brand-title {
  font-size: 36px;
  font-weight: 700;
  margin: 0 0 12px 0;
  letter-spacing: 2px;
}

.brand-desc {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.8);
  margin: 0 0 48px 0;
}

.brand-features {
  display: flex;
  gap: 48px;
}

.feature-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.feature-item .el-icon {
  font-size: 32px;
  color: #fff;
  padding: 16px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 12px;
  transition: all 0.3s;
}

.feature-item:hover .el-icon {
  background: rgba(255, 255, 255, 0.25);
  transform: translateY(-4px);
}

.feature-item span {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.9);
}

.register-right {
  flex: 1;
  background: #f0f2f5;
  display: flex;
  align-items: center;
  justify-content: center;
}

.right-content {
  width: 90%;
  max-width: 420px;
}

.register-card {
  background: #fff;
  border-radius: 16px;
  padding: 40px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
}

.card-header {
  text-align: center;
  margin-bottom: 32px;
}

.register-title {
  font-size: 28px;
  font-weight: 700;
  color: #1f2329;
  margin: 0 0 8px 0;
}

.register-subtitle {
  font-size: 14px;
  color: #909399;
  margin: 0;
}

.register-form {
  margin-top: 0;
}

.register-form :deep(.el-input__wrapper) {
  padding: 4px 16px;
  border-radius: 8px;
}

.register-form :deep(.el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px #409eff inset;
}

.register-form :deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 1px #409eff inset;
}

.identity-group {
  display: flex;
  justify-content: center;
  width: 100%;
  gap: 32px;
}

.radio-text {
  color: #606266;
}

.register-btn {
  width: 100%;
  height: 48px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
}

.register-btn:not(.is-loading):hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(64, 158, 255, 0.4);
}

.register-links {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 24px;
}

.link-text {
  font-size: 14px;
  color: #909399;
}

.link-btn {
  font-size: 14px;
  color: #409eff;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s;
}

.link-btn:hover {
  color: #66b1ff;
}

@media (max-width: 768px) {
  .register-container {
    flex-direction: column;
  }

  .register-left {
    flex: none;
    padding: 40px 20px;
  }

  .brand-icon {
    font-size: 48px;
  }

  .brand-title {
    font-size: 24px;
  }

  .brand-features {
    gap: 24px;
  }

  .feature-item .el-icon {
    font-size: 24px;
    padding: 12px;
  }

  .register-right {
    flex: none;
    padding: 30px 20px;
  }

  .register-card {
    padding: 24px;
  }
}
</style>
