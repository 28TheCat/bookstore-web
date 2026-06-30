<!-- 用户布局组件 -->
<template>
  <div class="user-layout">
    <el-container>
      <!-- 顶部导航 -->
      <el-header class="user-header">
        <div class="header-left">
          <h2>书店管理系统</h2>
        </div>
        <div class="header-right">
          <el-button type="primary" @click="goToCart" circle>
            <el-icon><ShoppingCart /></el-icon>
          </el-button>
          <el-dropdown @command="handleDropdownCommand">
            <span class="el-dropdown-link">
              {{ userInfo?.username || '用户' }}
              <el-icon class="el-icon--right"><ArrowDown /></el-icon>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="profile">个人资料</el-dropdown-item>
                <el-dropdown-item command="orders">我的订单</el-dropdown-item>
                <el-dropdown-item command="logout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>

      <!-- 主要内容 -->
      <el-container>
        <el-main>
          <router-view />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowDown, ShoppingCart } from '@element-plus/icons-vue'
import { getUserInfo } from '@/api/user/user'

const router = useRouter()
const userInfo = ref(null)

onMounted(() => {
  loadUserInfo()
})

const loadUserInfo = async () => {
  try {
    const res = await getUserInfo()
    userInfo.value = res.data
  } catch (error) {
    console.error('获取用户信息失败:', error)
  }
}

const goToCart = () => {
  router.push('/user/cart')
}

const handleDropdownCommand = (command) => {
  switch (command) {
    case 'profile':
      router.push('/user/profile')
      break
    case 'orders':
      router.push('/user/orders')
      break
    case 'logout':
      localStorage.removeItem('token')
      localStorage.removeItem('role')
      router.push('/login')
      break
  }
}
</script>

<style scoped>
.user-layout {
  height: 100vh;
}

.user-header {
  background-color: #fff;
  color: #333;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  border-bottom: 1px solid #ebeef5;
}

.header-left h2 {
  margin: 0;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.el-dropdown-link {
  cursor: pointer;
  color: #409eff;
}
</style>