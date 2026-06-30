<template>
  <div class="book-edit-container">
    <el-card class="book-edit-card">
      <template #header>
        <div class="card-header">
          <span>编辑图书</span>
        </div>
      </template>

      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px" style="max-width: 600px">
        <el-form-item label="书名" prop="title">
          <el-input v-model="form.title" placeholder="请输入书名" />
        </el-form-item>
        <el-form-item label="作者" prop="author">
          <el-input v-model="form.author" placeholder="请输入作者" />
        </el-form-item>
        <el-form-item label="ISBN" prop="isbn">
          <el-input v-model="form.isbn" placeholder="请输入ISBN" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="form.status" placeholder="请选择状态">
            <el-option label="在馆" value="在馆" />
            <el-option label="借出" value="借出" />
          </el-select>
        </el-form-item>
        <el-form-item label="简介" prop="description">
          <el-input v-model="form.description" type="textarea" :rows="4" placeholder="请输入图书简介" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="submitForm">更新</el-button>
          <el-button @click="cancel">取消</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getBookById, updateBook } from '@/api/book'

const router = useRouter()
const route = useRoute()
const formRef = ref(null)

// 表单数据
const form = reactive({
  id: null,
  title: '',
  author: '',
  isbn: '',
  status: '在馆',
  description: ''
})

// 表单验证规则
const rules = {
  title: [{ required: true, message: '请输入书名', trigger: 'blur' }],
  author: [{ required: true, message: '请输入作者', trigger: 'blur' }],
  isbn: [{ required: true, message: '请输入ISBN', trigger: 'blur' }]
}

// 获取图书详情
const fetchBookDetail = async () => {
  const id = route.query.id
  if (!id) {
    ElMessage.error('图书ID无效')
    return
  }

  try {
    const res = await getBookById(id)
    if (res.code === 200) {
      const book = res.data || {}
      form.id = book.id
      form.title = book.title
      form.author = book.author
      form.isbn = book.isbn
      form.status = book.status || '在馆'
      form.description = book.description || ''
    } else {
      ElMessage.error(res.message || '获取图书详情失败')
    }
  } catch (error) {
    ElMessage.error('获取图书详情失败：' + (error.message || '网络错误'))
  }
}

const submitForm = async () => {
  if (!formRef.value) return
  await formRef.value.validate((valid) => {
    if (!valid) return
  })

  try {
    await updateBook(form.id, form)
    ElMessage.success('更新成功')
    router.push('/admin/book/list')
  } catch (error) {
    ElMessage.error('更新失败：' + (error.message || '网络错误'))
  }
}

const cancel = () => {
  router.push('/admin/book/list')
}

onMounted(() => {
  fetchBookDetail()
})
</script>

<style scoped>
.book-edit-container {
  padding: 20px;
}

.book-edit-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>