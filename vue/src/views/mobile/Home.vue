<template>
  <div class="mobile-container">
    <div class="mobile-header">
      <div class="header-top">
        <div class="avatar">
          <el-icon size="40">
            <User />
          </el-icon>
        </div>
        <div class="user-info">
          <h3>{{ userInfo.username }}</h3>
          <p>{{ userInfo.role === 'admin' ? '管理员' : '普通用户' }}</p>
        </div>
        <el-icon class="menu-btn">
          <MoreFilled />
        </el-icon>
      </div>
      <div class="stats-row">
        <div class="stat-item">
          <span class="stat-value">12</span>
          <span class="stat-label">文章</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">256</span>
          <span class="stat-label">收藏</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">89</span>
          <span class="stat-label">消息</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">365</span>
          <span class="stat-label">天数</span>
        </div>
      </div>
    </div>

    <div class="mobile-content">
      <div class="section">
        <div class="section-header">
          <h4>快捷功能</h4>
        </div>
        <div class="quick-actions">
          <div class="action-item" v-for="(item, index) in quickActions" :key="index">
            <div class="action-icon" :style="{ background: item.color }">
              <el-icon :size="24" color="#fff">
                <component :is="item.icon" />
              </el-icon>
            </div>
            <span>{{ item.name }}</span>
          </div>
        </div>
      </div>

      <div class="section">
        <div class="section-header">
          <h4>我的动态</h4>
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

      <div class="section">
        <div class="section-header">
          <h4>最近收藏</h4>
          <span class="more-link">更多</span>
        </div>
        <div class="favorites-list">
          <div class="favorite-item" v-for="(item, index) in favorites" :key="index">
            <div class="favorite-icon">
              <el-icon size="20" color="#e6a23c">
                <Star />
              </el-icon>
            </div>
            <div class="favorite-info">
              <p>{{ item.title }}</p>
              <span>{{ item.date }}</span>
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
          <Document />
        </el-icon>
        <span>文章</span>
      </div>
      <div class="nav-item">
        <el-icon size="24">
          <Message />
        </el-icon>
        <span>消息</span>
      </div>
      <div class="nav-item" @click="handleLogout">
        <el-icon size="24">
          <User />
        </el-icon>
        <span>我的</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { User, MoreFilled, HomeFilled, Document, Message, Star, EditPen, Bell, Setting, Help } from '@element-plus/icons-vue'

const router = useRouter()

const userInfo = reactive({
  username: localStorage.getItem('username') || '用户',
  role: localStorage.getItem('role') || 'user'
})

const quickActions = [
  { name: '写文章', icon: EditPen, color: '#409eff' },
  { name: '消息', icon: Bell, color: '#67c23a' },
  { name: '设置', icon: Settings, color: '#e6a23c' },
  { name: '帮助', icon: Help, color: '#909399' }
]

const activities = [
  { content: '发布了一篇新文章', time: '2小时前' },
  { content: '收藏了一篇文章', time: '5小时前' },
  { content: '评论了文章《前端开发指南》', time: '昨天' },
  { content: '登录了系统', time: '昨天' }
]

const favorites = [
  { title: 'Vue3 组合式API详解', date: '2026-06-28' },
  { title: 'Element Plus 组件库使用指南', date: '2026-06-25' },
  { title: '前端性能优化最佳实践', date: '2026-06-20' }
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
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  padding: 20px;
  padding-top: 40px;
}

.header-top {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 25px;
}

.avatar {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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
  color: rgba(255, 255, 255, 0.7);
}

.menu-btn {
  margin-left: auto;
  color: #fff;
}

.stats-row {
  display: flex;
  justify-content: space-around;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 15px 0;
}

.stat-item {
  text-align: center;
}

.stat-value {
  display: block;
  font-size: 20px;
  font-weight: 700;
  color: #fff;
}

.stat-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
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

.quick-actions {
  display: flex;
  justify-content: space-around;
}

.action-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.action-icon {
  width: 50px;
  height: 50px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.action-item span {
  font-size: 12px;
  color: #606266;
}

.activity-list,
.favorites-list {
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
  background: #409eff;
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

.favorite-item {
  display: flex;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid #f0f0f0;
}

.favorite-item:last-child {
  border-bottom: none;
}

.favorite-icon {
  margin-top: 2px;
}

.favorite-info p {
  margin: 0 0 3px 0;
  font-size: 14px;
  color: #303133;
}

.favorite-info span {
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
