<template>
  <div class="admin-dashboard">
    <el-card class="welcome-card">
      <div class="welcome-content">
        <h2>欢迎回来，{{ username }}！</h2>
        <p>您当前的身份是：{{ role }}</p>
        <div class="actions">
          <el-button type="primary" @click="goToInfo">查看管理员信息</el-button>
          <el-button @click="goToProfile">个人资料</el-button>
        </div>
      </div>
    </el-card>

    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="8">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon">
              <el-icon size="48" color="#409eff">
                <User />
              </el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">128</div>
              <div class="stat-label">总用户数</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon">
              <el-icon size="48" color="#67c23a">
                <Document />
              </el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">512</div>
              <div class="stat-label">图书总数</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon">
              <el-icon size="48" color="#e6a23c">
                <Message />
              </el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">2,345</div>
              <div class="stat-label">订单总数</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-card class="recent-activity-card" style="margin-top: 20px;">
      <template #header>
        <div class="card-header">
          <span>最近活动</span>
        </div>
      </template>
      <div class="activity-list">
        <div class="activity-item" v-for="(item, index) in activities" :key="index">
          <div class="activity-dot"></div>
          <div class="activity-content">
            <p>{{ item.content }}</p>
            <span class="activity-time">{{ item.time }}</span>
          </div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { User, Document, Message } from '@element-plus/icons-vue'

const router = useRouter()
const username = ref('')
const role = ref('管理员')

const activities = [
  { content: '添加了新用户 testuser', time: '1小时前' },
  { content: '发布了系统公告', time: '3小时前' },
  { content: '审核通过了5篇文章', time: '昨天' },
  { content: '更新了系统设置', time: '昨天' }
]

onMounted(() => {
  // 从localStorage获取用户信息
  username.value = localStorage.getItem('username') || '管理员'
  role.value = '管理员'
})

const goToInfo = () => {
  router.push('/admin/info')
}

const goToProfile = () => {
  router.push('/admin/personal/user-edit')
}
</script>

<style scoped>
.admin-dashboard {
  padding: 20px;
}

.welcome-card {
  text-align: center;
  padding: 40px 20px;
}

.welcome-content h2 {
  margin: 0 0 10px 0;
  font-size: 24px;
  color: #303133;
}

.welcome-content p {
  margin: 0 0 20px 0;
  color: #909399;
  font-size: 16px;
}

.actions {
  margin-top: 20px;
}

.actions .el-button {
  margin: 0 10px;
}

.stat-card {
  text-align: center;
}

.stat-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
}

.stat-icon {
  flex-shrink: 0;
}

.stat-info {
  text-align: left;
}

.stat-value {
  font-size: 28px;
  font-weight: 700;
  color: #303133;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 14px;
  color: #909399;
}

.recent-activity-card {
  margin-top: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.activity-list {
  padding: 10px 0;
}

.activity-item {
  display: flex;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #f5f7fa;
}

.activity-item:last-child {
  border-bottom: none;
}

.activity-dot {
  width: 8px;
  height: 8px;
  background: #409eff;
  border-radius: 50%;
  margin-top: 8px;
}

.activity-content p {
  margin: 0 0 4px 0;
  font-size: 14px;
  color: #303133;
}

.activity-time {
  font-size: 12px;
  color: #c0c4cc;
}
</style>