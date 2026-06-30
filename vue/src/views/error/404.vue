<template>
  <div class="error-page-404">
    <div class="error-content">
      <div class="error-icon">
        <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M60 0C26.86 0 0 26.86 0 60s26.86 60 60 60 60-26.86 60-60S93.14 0 60 0zm0 108c-26.47 0-48-21.53-48-48s21.53-48 48-48 48 21.53 48 48-21.53 48-48 48z"
            fill="#f5f7fa"
          />
          <path
            d="M45 40h30v20H45z"
            fill="#667eea"
          />
          <path
            d="M52 75c0-4.42 3.58-8 8-8s8 3.58 8 8-3.58 8-8 8-8-3.58-8-8z"
            fill="#667eea"
          />
        </svg>
      </div>
      <h1 class="error-title">404</h1>
      <p class="error-message">页面不存在</p>
      <p class="error-hint">您访问的页面可能已被移动或删除</p>
      <el-button type="primary" @click="goHome">返回首页</el-button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Page404',
  methods: {
    goHome() {
      this.$router.push('/')
    }
  }
}
</script>

<style scoped>
.error-page-404 {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.error-content {
  text-align: center;
  background: #fff;
  padding: 60px 80px;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
}

.error-icon {
  width: 100px;
  height: 100px;
  margin: 0 auto 20px;
}

.error-title {
  font-size: 64px;
  font-weight: bold;
  color: #667eea;
  margin: 0 0 16px;
}

.error-message {
  font-size: 24px;
  color: #303133;
  margin: 0 0 8px;
}

.error-hint {
  font-size: 14px;
  color: #909399;
  margin: 0 0 30px;
}
</style>
