<template>
  <div class="page-container">
    <el-card class="page-card">
      <template #header>
        <div class="card-header">
          <span>删除图书</span>
        </div>
      </template>
      <div class="delete-content">
        <el-alert
          title="警告"
          type="warning"
          description="此操作将永久删除该图书, 是否继续?"
          show-icon
          closable
        />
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

const router = useRouter()
const route = useRoute()

const confirmDelete = () => {
  ElMessageBox.confirm(
    '确定要删除该图书吗?',
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(() => {
    // 模拟删除
    ElMessage.success('删除成功')
    router.push('/admin/book/list')
  }).catch(() => {
    ElMessage.info('已取消删除')
  })
}

const cancelDelete = () => {
  router.push('/admin/book/list')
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