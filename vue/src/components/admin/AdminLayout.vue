<template>
  <!-- 后台管理全局布局组件 -->
  <el-container class="admin-layout">
    <!-- 左侧侧边栏 -->
    <el-aside width="200px">
      <!-- Logo区域 -->
      <div class="logo">
        <h3>管理系统</h3>
      </div>
      
      <!-- 侧边导航菜单 -->
      <el-menu
        :default-active="$route.path"
        class="el-menu-vertical-demo"
        @select="handleSelect"
        unique-opened
      >
        <!-- 动态渲染菜单项，根据权限显示 -->
        <template v-for="item in menuList" :key="item.path">
          <!-- 如果是子菜单 -->
          <el-sub-menu v-if="item.children && item.children.length > 0" :index="item.path">
            <template #title>
              <el-icon v-if="item.icon">
                <component :is="item.icon" />
              </el-icon>
              <span>{{ item.title }}</span>
            </template>
            <!-- 子菜单项 -->
            <template v-for="child in item.children" :key="child.path">
              <el-menu-item :index="child.path">{{ child.title }}</el-menu-item>
            </template>
          </el-sub-menu>
          <!-- 如果是普通菜单项 -->
          <el-menu-item v-else :index="item.path">
            <el-icon v-if="item.icon">
              <component :is="item.icon" />
            </el-icon>
            <span>{{ item.title }}</span>
          </el-menu-item>
        </template>
      </el-menu>
    </el-aside>

    <!-- 右侧内容区域 -->
    <el-container>
      <!-- 顶部导航栏 -->
      <el-header>
        <div class="header-content">
          <!-- 页面标题 -->
          <div class="page-title">
            <h3>{{ currentPageTitle }}</h3>
          </div>
          
          <!-- 用户操作区域 -->
          <div class="user-actions">
            <!-- 刷新按钮 -->
            <el-button 
              circle 
              icon="Refresh" 
              @click="refreshPage"
              class="action-btn"
            />
            
            <!-- 用户头像下拉菜单 -->
            <el-dropdown @command="handleDropdownCommand">
              <span class="el-dropdown-link">
                <el-avatar :size="30" :src="userAvatar" />
                <span class="username">{{ userName }}</span>
                <el-icon class="el-icon--right"><ArrowDown /></el-icon>
              </span>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="profile">个人资料</el-dropdown-item>
                  <el-dropdown-item command="logout">退出登录</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
        </div>
      </el-header>

      <!-- 主体内容区域 -->
      <el-main>
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ArrowDown, House, User, Key, Shop, Reading, Menu, Tickets, UserFilled, Refresh } from '@element-plus/icons-vue'

// 路由相关
const router = useRouter()
const route = useRoute()

// 用户信息
const userName = ref('管理员')
const userAvatar = ref('')

// 当前页面标题
const currentPageTitle = computed(() => {
  const matched = route.matched.find(item => item.meta && item.meta.title)
  return matched ? matched.meta.title : '首页'
})

// 菜单列表 - 这里应该从后端获取权限菜单，目前是模拟数据
const menuList = ref([
  {
    path: '/admin/dashboard',
    title: '仪表盘',
    icon: 'House'
  },
  {
    path: '/admin/users',
    title: '用户管理',
    icon: 'User'
  },
  {
    path: '/admin/roles',
    title: '角色管理',
    icon: 'Key'
  },
  {
    path: '/admin/stores',
    title: '店铺管理',
    icon: 'Shop'
  },
  {
    path: '/admin/books',
    title: '图书管理',
    icon: 'Reading'
  },
  {
    path: '/admin/categories',
    title: '分类管理',
    icon: 'Menu'
  },
  {
    path: '/admin/orders',
    title: '订单管理',
    icon: 'Tickets'
  },
  {
    path: '/admin/personal',
    title: '个人中心',
    icon: 'UserFilled',
    children: [
      {
        path: '/admin/personal/user-edit',
        title: '个人信息'
      },
      {
        path: '/admin/personal/store-edit',
        title: '店铺信息'
      },
      {
        path: '/admin/personal/book-list',
        title: '我的图书'
      }
    ]
  }
])

// 处理菜单选择
const handleSelect = (index) => {
  router.push(index)
}

// 刷新页面
const refreshPage = () => {
  router.go(0)
}

// 处理下拉菜单命令
const handleDropdownCommand = (command) => {
  if (command === 'logout') {
    // 清除本地存储的认证信息
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    // 跳转到登录页
    router.push('/admin-login')
  } else if (command === 'profile') {
    // 跳转到个人资料页
    router.push('/admin/personal/user-edit')
  }
}

// 初始化
onMounted(() => {
  // 可以在这里获取用户信息
  // 模拟获取用户头像
  userAvatar.value = 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a75f75f658jpeg.jpeg'
})
</script>

<style scoped>
.admin-layout {
  height: 100vh;
}

/* 侧边栏样式 */
.el-aside {
  background-color: #304156;
  color: #fff;
  overflow-x: hidden;
}

/* Logo区域样式 */
.logo {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid #4a5568;
}

.logo h3 {
  margin: 0;
  color: #fff;
}

/* 顶部导航栏样式 */
.el-header {
  background-color: #fff;
  color: #333;
  line-height: 60px;
  border-bottom: 1px solid #ebeef5;
  padding: 0 20px;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.page-title h3 {
  margin: 0;
  font-size: 18px;
  color: #333;
}

.user-actions {
  display: flex;
  align-items: center;
  gap: 15px;
}

.action-btn {
  background-color: #f0f2f5;
  border: none;
}

.username {
  margin-left: 8px;
  font-weight: 500;
}

/* 主体内容区域样式 */
.el-main {
  background-color: #f5f7fa;
  padding: 20px;
}

/* 菜单样式优化 */
.el-menu {
  border-right: none;
  background-color: #304156;
  color: #fff;
}

.el-menu-item {
  color: #bfcbd9;
}

.el-menu-item:hover {
  background-color: #263445;
}

.el-menu-item.is-active {
  background-color: #409EFF;
}

.el-sub-menu .el-menu-item {
  background-color: #263445;
}

.el-sub-menu .el-menu-item:hover {
  background-color: #1f2d3d;
}

.el-sub-menu .el-menu-item.is-active {
  background-color: #409EFF;
}
</style>
