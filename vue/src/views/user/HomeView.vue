<template>
  <div class="user-container">
    <el-card class="profile-card">
      <div class="profile-header">
        <div class="avatar-section">
          <div class="avatar">
            <el-icon size="64">
              <User />
            </el-icon>
          </div>
          <div class="user-info">
            <h2>{{ userInfo.username }}</h2>
            <p>{{ userInfo.role === 'admin' ? '管理员' : '普通用户' }}</p>
          </div>
        </div>
        <el-button type="primary" @click="showEditDialog = true">编辑资料</el-button>
      </div>
    </el-card>

    <div class="stats-row">
      <el-card class="stat-card">
        <div class="stat-icon">
          <el-icon size="32" color="#409eff">
            <Document />
          </el-icon>
        </div>
        <div class="stat-info">
          <span class="stat-value">12</span>
          <span class="stat-label">我的文章</span>
        </div>
      </el-card>
      <el-card class="stat-card">
        <div class="stat-icon">
          <el-icon size="32" color="#67c23a">
            <Star />
          </el-icon>
        </div>
        <div class="stat-info">
          <span class="stat-value">256</span>
          <span class="stat-label">收藏数</span>
        </div>
      </el-card>
      <el-card class="stat-card">
        <div class="stat-icon">
          <el-icon size="32" color="#e6a23c">
            <Message />
          </el-icon>
        </div>
        <div class="stat-info">
          <span class="stat-value">89</span>
          <span class="stat-label">消息数</span>
        </div>
      </el-card>
      <el-card class="stat-card">
        <div class="stat-icon">
          <el-icon size="32" color="#f56c6c">
            <Clock />
          </el-icon>
        </div>
        <div class="stat-info">
          <span class="stat-value">365</span>
          <span class="stat-label">在线天数</span>
        </div>
      </el-card>
    </div>

    <div class="content-row">
      <el-card class="left-card">
        <template #header>
          <span>我的动态</span>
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

      <el-card class="right-card">
        <template #header>
          <span>最近收藏</span>
        </template>
        <div class="favorites-list">
          <div class="favorite-item" v-for="(item, index) in favorites" :key="index">
            <div class="favorite-icon">
              <el-icon size="24" color="#e6a23c">
                <Star />
              </el-icon>
            </div>
            <div class="favorite-info">
              <p>{{ item.title }}</p>
              <span class="favorite-date">{{ item.date }}</span>
            </div>
          </div>
        </div>
      </el-card>
    </div>

    <el-dialog title="编辑资料" v-model="showEditDialog" width="500px">
      <el-form :model="editForm" :rules="rules" ref="editFormRef" label-width="80px">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="editForm.username" disabled />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="editForm.email" placeholder="请输入邮箱" />
        </el-form-item>
        <el-form-item label="手机号" prop="phone">
          <el-input v-model="editForm.phone" placeholder="请输入手机号" />
        </el-form-item>
        <el-form-item label="性别" prop="gender">
          <el-radio-group v-model="editForm.gender">
            <el-radio label="男">男</el-radio>
            <el-radio label="女">女</el-radio>
            <el-radio label="未知">未知</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="简介" prop="bio">
          <el-input v-model="editForm.bio" type="textarea" :rows="3" placeholder="请输入个人简介" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showEditDialog = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { User, Document, Star, Message, Clock } from '@element-plus/icons-vue'

const showEditDialog = ref(false)
const editFormRef = ref(null)

const userInfo = reactive({
  username: localStorage.getItem('username') || '用户',
  role: localStorage.getItem('role') || 'user'
})

const editForm = reactive({
  username: userInfo.username,
  email: '',
  phone: '',
  gender: '未知',
  bio: ''
})

const rules = {
  email: [
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ],
  phone: [
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ]
}

const activities = [
  { content: '发布了一篇新文章', time: '2小时前' },
  { content: '收藏了一篇文章', time: '5小时前' },
  { content: '评论了文章《前端开发指南》', time: '昨天' },
  { content: '登录了系统', time: '昨天' }
]

const favorites = [
  { title: 'Vue3 组合式API详解', date: '2026-06-28' },
  { title: 'Element Plus 组件库使用指南', date: '2026-06-25' },
  { title: '前端性能优化最佳实践', date: '2026-06-20' },
  { title: 'JavaScript 高级编程技巧', date: '2026-06-18' }
]

const handleSave = async () => {
  if (!editFormRef.value) return
  await editFormRef.value.validate((valid) => {
    if (!valid) return
  })
  ElMessage.success('资料更新成功')
  showEditDialog.value = false
}
</script>

<style scoped>
.user-container {
  padding: 20px;
}

.profile-card {
  margin-bottom: 20px;
}

.profile-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.avatar-section {
  display: flex;
  align-items: center;
  gap: 20px;
}

.avatar {
  width: 100px;
  height: 100px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}

.user-info h2 {
  margin: 0 0 8px 0;
  font-size: 24px;
  font-weight: 600;
}

.user-info p {
  margin: 0;
  color: #909399;
}

.stats-row {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
}

.stat-card {
  flex: 1;
  text-align: center;
}

.stat-icon {
  margin-bottom: 12px;
}

.stat-info {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-size: 28px;
  font-weight: 700;
  color: #303133;
}

.stat-label {
  font-size: 14px;
  color: #909399;
  margin-top: 4px;
}

.content-row {
  display: flex;
  gap: 20px;
}

.left-card,
.right-card {
  flex: 1;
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

.favorites-list {
  padding: 10px 0;
}

.favorite-item {
  display: flex;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #f5f7fa;
}

.favorite-item:last-child {
  border-bottom: none;
}

.favorite-icon {
  margin-top: 2px;
}

.favorite-info p {
  margin: 0 0 4px 0;
  font-size: 14px;
  color: #303133;
}

.favorite-date {
  font-size: 12px;
  color: #c0c4cc;
}
</style>
