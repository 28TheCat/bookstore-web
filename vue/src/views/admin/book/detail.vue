<template>
  <div class="page-container">
    <el-card class="page-card">
      <template #header>
        <div class="card-header">
          <span>图书详情</span>
          <el-button type="primary" size="small" @click="goBack">返回</el-button>
        </div>
      </template>
      
      <el-descriptions :column="1" border>
        <el-descriptions-item label="ID">{{ bookInfo.id }}</el-descriptions-item>
        <el-descriptions-item label="书名">{{ bookInfo.title }}</el-descriptions-item>
        <el-descriptions-item label="作者">{{ bookInfo.author }}</el-descriptions-item>
        <el-descriptions-item label="ISBN">{{ bookInfo.isbn }}</el-descriptions-item>
        <el-descriptions-item label="分类">{{ bookInfo.categoryName }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="bookInfo.status === '在馆' ? 'success' : 'warning'">
            {{ bookInfo.status }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="简介">{{ bookInfo.description }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ bookInfo.createTime }}</el-descriptions-item>
      </el-descriptions>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { getBookById } from '@/api/book'
import { useRouter } from 'vue-router'

const bookInfo = ref({})
const router = useRouter()

const goBack = () => {
  router.go(-1)
}

const loadBookDetail = async (id) => {
  try {
    const res = await getBookById(id)
    if (res.code === 200) {
      bookInfo.value = res.data
    } else {
      ElMessage.error(res.message || '获取图书详情失败')
    }
  } catch (error) {
    ElMessage.error('获取图书详情失败：' + (error.message || '网络错误'))
  }
}

onMounted(() => {
  const id = router.currentRoute.value.params.id
  if (id) {
    loadBookDetail(id)
  }
})
</script>

<style scoped>
.page-container {
  padding: 20px;
}

.page-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.el-descriptions {
  margin-top: 20px;
}
</style>