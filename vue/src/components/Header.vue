<template>
  <el-header class="header">
    <div class="header-left">
      <el-icon class="logo-icon" size="32">
        <svg viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M652.8 117.333333a245.333333 245.333333 0 0 0 211.2 211.2v64.426667a307.626667 307.626667 0 0 1-161.322667-66.133333l-52.010666-41.685334V661.333333a245.333333 245.333333 0 1 1-213.333334-243.2v64.682667a181.333333 181.333333 0 1 0 149.333334 178.517333V117.333333h66.133333z"
            fill="currentColor"></path>
        </svg>
      </el-icon>
      <span>后台管理系统</span>
    </div>
    <div class="header-right">
      <el-dropdown @command="handleCommand">
        <div class="user-info">
          <el-icon>
            <User />
          </el-icon>
          <span>{{ user.username }}</span>
          <span class="role-tag">{{ user.role }}</span>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="profile">
              <el-icon>
                <User />
              </el-icon> 个人中心
            </el-dropdown-item>
            <el-dropdown-item command="settings">
              <el-icon>
                <Setting />
              </el-icon> 系统设置
            </el-dropdown-item>
            <el-dropdown-item command="logout" divided>
              <el-icon>
                <SwitchButton />
              </el-icon> 退出登录
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </el-header>
</template>
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { User, Setting, SwitchButton } from '@element-plus/icons-vue'

const router = useRouter()

const user = ref({
  username: localStorage.getItem('username') || 'admin',
  role: localStorage.getItem('role') === 'admin' ? '管理员' : '普通用户'
})

const handleCommand = (command) => {
  switch (command) {
    case 'profile':
      console.log('个人中心')
      break
    case 'settings':
      console.log('系统设置')
      break
    case 'logout':
      localStorage.removeItem('token')
      localStorage.removeItem('role')
      localStorage.removeItem('username')
      router.push('/login')
      break
  }
}
</script>
<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #409eff;
  color: #fff;
  border-bottom: 1px solid #6ba3d6;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: bold;
}

.logo-icon {
  width: 36px;
  height: 36px;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 15px;
  outline: none;
  caret-color: transparent;
  box-shadow: none;
}

.header-right:focus {
  outline: none;
  box-shadow: none;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  background: transparent !important;
  outline: none !important;
  border: none !important;
  box-shadow: none !important;
  color: #fff;
}

.user-info:hover {
  background: transparent !important;
}

.role-tag {
  font-size: 12px;
  background: transparent;
  border: none;
  text-shadow: none;
  outline: none;
  box-shadow: none;
  color: #fff;
}

:deep(.el-dropdown-menu__item:hover) {
  background: transparent !important;
  color: inherit;
}
</style>
