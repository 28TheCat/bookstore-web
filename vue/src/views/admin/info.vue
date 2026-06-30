<template>
  <div class="admin-info-container">
    <el-card class="admin-info-card">
      <template #header>
        <div class="card-header">
          <span>管理员信息</span>
        </div>
      </template>
      <el-descriptions :column="2" border>
        <el-descriptions-item label="用户名">{{ adminInfo.username }}</el-descriptions-item>
        <el-descriptions-item label="角色">{{ adminInfo.role }}</el-descriptions-item>
        <el-descriptions-item label="ID">{{ adminInfo.id }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ adminInfo.createTime }}</el-descriptions-item>
        <el-descriptions-item label="最后登录时间">{{ adminInfo.lastLoginTime }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="adminInfo.status === '正常' ? 'success' : 'danger'">
            {{ adminInfo.status }}
          </el-tag>
        </el-descriptions-item>
      </el-descriptions>
      
      <div class="action-buttons">
        <el-button type="primary" @click="handleLogout">退出登录</el-button>
        <el-button @click="goToProfile">个人资料</el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getAdminInfo, adminLogout } from '@/api/admin'

const router = useRouter()
const adminInfo = ref({
  id: '',
  username: '',
  role: '管理员',
  createTime: '',
  lastLoginTime: '',
  status: '正常'
})

const fetchAdminInfo = async () => {
  try {
    const res = await getAdminInfo()
    if (res.code === 200) {
      adminInfo.value = {
        id: res.data?.id || '',
        username: res.data?.username || localStorage.getItem('username') || '',
        role: res.data?.role || '管理员',
        createTime: res.data?.createTime || '',
        lastLoginTime: res.data?.lastLoginTime || '',
        status: res.data?.status || '正常'
      }
    } else {
      ElMessage.error(res.message || '获取管理员信息失败')
    }
  } catch (error) {
    ElMessage.error('获取管理员信息失败：' + (error.message || '网络错误'))
  }
}

const handleLogout = async () => {
  ElMessageBox.confirm(
    '确定要退出登录吗?',
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(async () => {
    try {
      await adminLogout()
      localStorage.removeItem('token')
      localStorage.removeItem('role')
      localStorage.removeItem('username')
      ElMessage.success('退出登录成功')
      router.push('/admin-login')
    } catch (error) {
      ElMessage.error('退出登录失败：' + (error.message || '网络错误'))
    }
  }).catch(() => {
    ElMessage.info('已取消退出登录')
  })
}

const goToProfile = () => {
  router.push('/admin/personal/user-edit')
}

onMounted(() => {
  fetchAdminInfo()
})
</script>

<style scoped>
.admin-info-container {
  padding: 20px;
}

.admin-info-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.action-buttons {
  margin-top: 30px;
  text-align: center;
}

.action-buttons .el-button {
  margin: 0 10px;
}
</style>