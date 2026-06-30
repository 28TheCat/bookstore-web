<template>
  <div class="login-container">
    <div class="login-left">
      <div class="left-content">
        <el-icon class="brand-icon"><component :is="Reading" /></el-icon>
        <h2 class="brand-title">云香书屋</h2>
        <p class="brand-desc">为您提供优质的图书服务体验</p>
        <div class="brand-features">
          <div class="feature-item">
            <el-icon><component :is="Collection" /></el-icon>
            <span>海量图书</span>
          </div>
          <div class="feature-item">
            <el-icon><component :is="Sell" /></el-icon>
            <span>极速配送</span>
          </div>
          <div class="feature-item">
            <el-icon><component :is="Lock" /></el-icon>
            <span>安全保障</span>
          </div>
        </div>
      </div>
    </div>

    <div class="login-right">
      <div class="right-content">
        <div class="login-card">
          <div class="card-header">
            <h1 class="login-title">欢迎回来</h1>
            <p class="login-subtitle">请登录您的账号</p>
          </div>

          <el-form
            ref="loginFormRef"
            :model="form"
            :rules="rules"
            class="login-form"
            size="large"
            @keyup.enter="handleLogin"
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

            <div class="form-options">
              <el-checkbox v-model="rememberMe">记住我</el-checkbox>
              <span class="forgot-link">忘记密码？</span>
            </div>

            <el-form-item>
              <el-button
                class="login-btn"
                type="primary"
                :loading="loading"
                @click="handleLogin"
              >
                <el-icon v-if="!loading"><Right /></el-icon>
                <span v-if="!loading">登 录</span>
                <span v-else>登录中...</span>
              </el-button>
            </el-form-item>
          </el-form>

          <div class="login-links">
            <span class="link-text">还没有账号？</span>
            <router-link to="/register" class="link-btn">立即注册</router-link>
          </div>

          <el-divider>
            <span class="divider-text">其他登录方式</span>
          </el-divider>

          <div class="social-login">
            <el-button circle :icon="Iphone" class="social-btn" title="手机验证码登录" />
            <el-button circle :icon="UserFilled" class="social-btn" title="扫码登录" />
            <el-button circle :icon="QuestionFilled" class="social-btn" title="游客体验" @click="handleGuestLogin" />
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
  Iphone,
  UserFilled,
  QuestionFilled,
  Reading,
  Collection,
  Sell
} from '@element-plus/icons-vue'
import storage from '@/libs/storage'
import { setCookie } from '@/util'
import { useUserStore } from '@/stores/userStore'

export default defineComponent({
  name: 'LoginPage',
  components: {
    View,
    Hide,
    Right
  },
  setup () {
    const { proxy } = getCurrentInstance()
    const loginFormRef = ref(null)
    const loading = ref(false)
    const showPassword = ref(false)
    const rememberMe = ref(false)

    const form = reactive({
      username: '',
      password: ''
    })

    const rules = {
      username: [
        { required: true, message: '请输入用户名', trigger: 'blur' }
      ],
      password: [
        { required: true, message: '请输入密码', trigger: 'blur' },
        { min: 6, message: '密码长度至少6位', trigger: 'blur' }
      ]
    }

    const { setUser } = useUserStore()

    const handleLogin = () => {
      loginFormRef.value.validate(valid => {
        if (!valid) return

        loading.value = true
        const { username, password } = form

        proxy.$axios
          .get('/user/loginnew', {
            params: { username, password }
          })
          .then(res => {
            if (res.data.status !== '0') {
              res.data.user.password = password
              res.data.user.loginTime = Date.now()
              storage.set('user', res.data.user)
              storage.set('sessionId', res.data.sessionId)
              setUser(res.data.user)

              const expireDays = 1000 * 60 * 60
              setCookie('userId', 'userId=' + res.data.userId, expireDays)
              setCookie('uuid', 'uuid=' + res.data.uuid, expireDays)
              setCookie('st', 'st=' + res.data.sessionId, expireDays)

              ElMessage.success('登录成功')
              proxy.$router.push({ path: '/bookIndex' })
            } else {
              ElMessage.error(res.data.msg)
            }
          })
          .catch(() => {
            ElMessage.error('登录失败，请稍后重试')
          })
          .finally(() => {
            loading.value = false
          })
      })
    }

    const handleGuestLogin = () => {
      form.username = 'guest'
      form.password = 'guest123'
      ElMessage.info('已填充游客账号，请点击登录')
    }

    return {
      User,
      Lock,
      View,
      Hide,
      Right,
      Iphone,
      UserFilled,
      QuestionFilled,
      Reading,
      Collection,
      Sell,
      loginFormRef,
      form,
      rules,
      loading,
      showPassword,
      rememberMe,
      handleLogin,
      handleGuestLogin
    }
  }
})
</script>

<style scoped>
.login-container {
  display: flex;
  height: 100vh;
}

.login-left {
  flex: 1.2;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  top: -100px;
  right: -100px;
}

.login-left::after {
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

.login-right {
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

.login-card {
  background: #fff;
  border-radius: 16px;
  padding: 40px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
}

.card-header {
  text-align: center;
  margin-bottom: 32px;
}

.login-title {
  font-size: 28px;
  font-weight: 700;
  color: #1f2329;
  margin: 0 0 8px 0;
}

.login-subtitle {
  font-size: 14px;
  color: #909399;
  margin: 0;
}

.login-form {
  margin-top: 0;
}

.login-form :deep(.el-input__wrapper) {
  padding: 4px 16px;
  border-radius: 8px;
}

.login-form :deep(.el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px #409eff inset;
}

.login-form :deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 1px #409eff inset;
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.forgot-link {
  font-size: 14px;
  color: #409eff;
  cursor: pointer;
  transition: color 0.3s;
}

.forgot-link:hover {
  color: #66b1ff;
}

.login-btn {
  width: 100%;
  height: 48px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.login-btn:not(.is-loading):hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(64, 158, 255, 0.4);
}

.login-links {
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

.el-divider {
  margin: 24px 0;
}

.divider-text {
  font-size: 12px;
  color: #c0c4cc;
}

.social-login {
  display: flex;
  justify-content: center;
  gap: 16px;
}

.social-btn {
  width: 44px;
  height: 44px;
  border: 1px solid #dcdfe6;
  background: #fff;
  color: #606266;
  transition: all 0.3s;
}

.social-btn:hover {
  border-color: #409eff;
  color: #409eff;
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .login-container {
    flex-direction: column;
  }

  .login-left {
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

  .login-right {
    flex: none;
    padding: 30px 20px;
  }

  .login-card {
    padding: 24px;
  }
}
</style>
