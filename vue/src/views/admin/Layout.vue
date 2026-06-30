<!-- 管理员布局组件 -->
<template>
  <div class="admin-layout">
    <el-container>
      <!-- 侧边栏 -->
      <el-aside width="200px">
        <el-menu
          :default-active="$route.path"
          class="el-menu-vertical-demo"
          @select="handleSelect"
        >
          <el-menu-item index="/admin/dashboard">
            <el-icon><House /></el-icon>
            <span>仪表盘</span>
          </el-menu-item>
          <el-sub-menu index="users">
            <template #title>
              <el-icon><User /></el-icon>
              <span>用户管理</span>
            </template>
            <el-menu-item index="/admin/users">用户列表</el-menu-item>
          </el-sub-menu>
          <el-sub-menu index="roles">
            <template #title>
              <el-icon><Key /></el-icon>
              <span>角色管理</span>
            </template>
            <el-menu-item index="/admin/roles">角色列表</el-menu-item>
          </el-sub-menu>
          <el-sub-menu index="stores">
            <template #title>
              <el-icon><Shop /></el-icon>
              <span>店铺管理</span>
            </template>
            <el-menu-item index="/admin/stores">店铺列表</el-menu-item>
          </el-sub-menu>
          <el-sub-menu index="books">
            <template #title>
              <el-icon><Reading /></el-icon>
              <span>图书管理</span>
            </template>
            <el-menu-item index="/admin/books">图书列表</el-menu-item>
          </el-sub-menu>
          <el-sub-menu index="categories">
            <template #title>
              <el-icon><Menu /></el-icon>
              <span>分类管理</span>
            </template>
            <el-menu-item index="/admin/categories">分类列表</el-menu-item>
          </el-sub-menu>
          <el-sub-menu index="orders">
            <template #title>
              <el-icon><Order /></el-icon>
              <span>订单管理</span>
            </template>
            <el-menu-item index="/admin/orders">订单列表</el-menu-item>
          </el-sub-menu>
          <el-sub-menu index="personal">
            <template #title>
              <el-icon><UserFilled /></el-icon>
              <span>个人中心</span>
            </template>
            <el-menu-item index="/admin/personal/user-edit">个人信息</el-menu-item>
            <el-menu-item index="/admin/personal/store-edit">店铺信息</el-menu-item>
            <el-menu-item index="/admin/personal/book-list">我的图书</el-menu-item>
          </el-sub-menu>
        </el-menu>
      </el-aside>

      <!-- 主内容区 -->
      <el-container>
        <!-- 头部 -->
        <el-header>
          <div class="header-content">
            <h3>{{ $route.meta.title }}</h3>
            <div class="user-info">
              <el-dropdown @command="handleDropdownCommand">
                <span class="el-dropdown-link">
                  管理员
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

        <!-- 内容区域 -->
        <el-main>
          <router-view />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { ArrowDown, House, User, Key, Shop, Reading, Menu, Order, UserFilled } from '@element-plus/icons-vue'

const router = useRouter()

const handleSelect = (index) => {
  router.push(index)
}

const handleDropdownCommand = (command) => {
  if (command === 'logout') {
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    router.push('/admin-login')
  }
}
</script>

<style scoped>
.admin-layout {
  height: 100vh;
}

.el-header {
  background-color: #fff;
  color: #333;
  line-height: 60px;
  border-bottom: 1px solid #ebeef5;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.user-info {
  display: flex;
  align-items: center;
}

.el-dropdown-link {
  cursor: pointer;
  color: #409eff;
}
</style>