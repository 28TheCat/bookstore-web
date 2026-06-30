<template>
  <div class="page-container">
    <el-card class="page-card">
      <template #header>
        <div class="card-header">
          <span>删除角色</span>
        </div>
      </template>
      <div class="delete-content">
        <el-alert title="警告" type="warning" description="此操作将永久删除该角色, 是否继续?" show-icon closable />
        <div class="delete-actions">
          <el-button type="primary" @click="confirmDelete">确定删除</el-button>
          <el-button @click="cancelDelete">取消</el-button>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { deleteRole } from '@/api/role'

const router = useRouter()
const route = useRoute()

const confirmDelete = () => {
  ElMessageBox.confirm(
    '确定要删除该角色吗?',
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(async () => {
    try {
      const id = route.query.id
      if (id) {
        await deleteRole(id)
        ElMessage.success('删除成功')
        router.push('/admin/role/list')
      }
    } catch (error) {
      console.error('删除角色失败:', error)
      ElMessage.error('删除角色失败')
    }
  }).catch(() => {
    ElMessage.info('已取消删除')
  })
}

const cancelDelete = () => {
  router.push('/admin/role/list')
}
</script>

<style scoped>
.page-container {
  padding: 20px;
}

.page-card {
  margin-bottom: 20px;
}

.delete-content {
  text-align: center;
}

.delete-actions {
  margin-top: 20px;
}

.delete-actions .el-button {
  margin: 0 10px;
}
</style>