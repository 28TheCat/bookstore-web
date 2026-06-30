<template>
  <div class="mobile-container">
    <div class="mobile-header">
      <div class="header-top">
        <div class="avatar admin-avatar">
          <el-icon size="40">
            <User />
          </el-icon>
        </div>
        <div class="user-info">
          <h3>{{ userInfo.username }}</h3>
          <p>管理员</p>
        </div>
        <el-icon class="menu-btn" @click="handleLogout">
          <SwitchButton />
        </el-icon>
      </div>
    </div>

    <div class="mobile-content">
      <div class="section">
        <div class="section-header">
          <h4>系统概览</h4>
        </div>
        <div class="overview-cards">
          <div class="overview-card">
            <div class="card-icon" style="background: #409eff">
              <el-icon size="24" color="#fff">
                <User />
              </el-icon>
            </div>
            <div class="card-info">
              <span class="card-value">128</span>
              <span class="card-label">用户总数</span>
            </div>
          </div>
          <div class="overview-card">
            <div class="card-icon" style="background: #67c23a">
              <el-icon size="24" color="#fff">
                <Document />
              </el-icon>
            </div>
            <div class="card-info">
              <span class="card-value">512</span>
              <span class="card-label">文章总数</span>
            </div>
          </div>
          <div class="overview-card">
            <div class="card-icon" style="background: #e6a23c">
              <el-icon size="24" color="#fff">
                <Message />
              </el-icon>
            </div>
            <div class="card-info">
              <span class="card-value">2,345</span>
              <span class="card-label">评论总数</span>
            </div>
          </div>
        </div>
      </div>

      <div class="section">
        <div class="section-header">
          <h4>管理菜单</h4>
        </div>
        <div class="menu-list">
          <div class="menu-item" v-for="(item, index) in menuItems" :key="index">
            <div class="menu-icon" :style="{ background: item.color }">
              <el-icon :size="20" color="#fff">
                <component :is="item.icon" />
              </el-icon>
            </div>
            <span>{{ item.name }}</span>
            <el-icon class="arrow-icon">
              <ArrowRight />
            </el-icon>
          </div>
        </div>
      </div>

      <div class="section">
        <div class="section-header">
          <h4>最近操作</h4>
          <span class="more-link">更多</span>
        </div>
        <div class="activity-list">
          <div class="activity-item" v-for="(item, index) in activities" :key="index">
            <div class="activity-dot"></div>
            <div class="activity-content">
              <p>{{ item.content }}</p>
              <span>{{ item.time }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="mobile-bottom-nav">
      <div class="nav-item active">
        <el-icon size="24">
          <HomeFilled />
        </el-icon>
        <span>首页</span>
      </div>
      <div class="nav-item">
        <el-icon size="24">
          <User />
        </el-icon>
        <span>用户</span>
      </div>
      <div class="nav-item">
        <el-icon size="24">
          <Document />
        </el-icon>
        <span>内容</span>
      </div>
      <div class="nav-item">
        <el-icon size="24">
          <Setting />
        </el-icon>
        <span>设置</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { User, SwitchButton, HomeFilled, Document, Message, Setting, ArrowRight, Menu, Key, Folder, Bell } from '@element-plus/icons-vue'

const router = useRouter()

const userInfo = reactive({
  username: localStorage.getItem('username') || 'admin',
  role: 'admin'
})

const menuItems = [
  { name: '用户管理', icon: User, color: '#409eff' },
  { name: '角色管理', icon: Key, color: '#67c23a' },
  { name: '权限管理', icon: Menu, color: '#e6a23c' },
  { name: '文章管理', icon: Document, color: '#f56c6c' },
  { name: '分类管理', icon: Folder, color: '#909399' },
  { name: '系统设置', icon: Setting, color: '#409eff' },
  { name: '消息通知', icon: Bell, color: '#67c23a' }
]

const activities = [
  { content: '添加了新用户 testuser', time: '1小时前' },
  { content: '发布了系统公告', time: '3小时前' },
  { content: '审核通过了5篇文章', time: '昨天' },
  { content: '更新了系统设置', time: '昨天' }
]

const handleLogout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('role')
  localStorage.removeItem('username')
  ElMessage.success('已退出登录')
  router.push('/m/login')
}
</script>

<style scoped>
.mobile-container {
  min-height: 100vh;
  background: #f5f7fa;
  padding-bottom: 60px;
}

.mobile-header {
  background: linear-gradient(135deg, #409eff 0%, #667eea 100%);
  padding: 20px;
  padding-top: 40px;
}

.header-top {
  display: flex;
  align-items: center;
  gap: 15px;
}

.admin-avatar {
  width: 60px;
  height: 60px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}

.user-info h3 {
  margin: 0 0 4px 0;
  font-size: 18px;
  font-weight: 600;
  color: #fff;
}

.user-info p {
  margin: 0;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
}

.menu-btn {
  margin-left: auto;
  color: #fff;
}

.mobile-content {
  padding: 15px;
}

.section {
  background: #fff;
  border-radius: 12px;
  padding: 15px;
  margin-bottom: 15px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.section-header h4 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #303133;
}

.more-link {
  font-size: 12px;
  color: #409eff;
}

.overview-cards {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.overview-card {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 12px;
  background: #f8f9fa;
  border-radius: 8px;
}

.card-icon {
  width: 45px;
  height: 45px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.card-info {
  flex: 1;
}

.card-value {
  display: block;
  font-size: 20px;
  font-weight: 700;
  color: #303133;
}

.card-label {
  font-size: 12px;
  color: #909399;
}

.menu-list {
  padding: 5px 0;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 0;
  border-bottom: 1px solid #f0f0f0;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.menu-item span {
  flex: 1;
  font-size: 15px;
  color: #303133;
}

.arrow-icon {
  color: #c0c4cc;
}

.activity-list {
  padding: 5px 0;
}

.activity-item {
  display: flex;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid #f0f0f0;
}

.activity-item:last-child {
  border-bottom: none;
}

.activity-dot {
  width: 6px;
  height: 6px;
  background: #f56c6c;
  border-radius: 50%;
  margin-top: 7px;
}

.activity-content p {
  margin: 0 0 3px 0;
  font-size: 14px;
  color: #303133;
}

.activity-content span {
  font-size: 11px;
  color: #c0c4cc;
}

.mobile-bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-around;
  background: #fff;
  padding: 10px 0;
  border-top: 1px solid #f0f0f0;
  z-index: 100;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  color: #909399;
  cursor: pointer;
}

.nav-item.active {
  color: #409eff;
}

.nav-item span {
  font-size: 11px;
}
</style>
