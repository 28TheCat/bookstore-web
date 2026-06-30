<template>
  <div class="page-container">
    <el-card class="page-card">
      <template #header>
        <div class="card-header">
          <span>图书上架</span>
        </div>
      </template>
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px" style="max-width: 500px">
        <el-form-item label="图书ID" prop="bookId">
          <el-input v-model="form.bookId" placeholder="请输入图书ID" />
        </el-form-item>
        <el-form-item label="上架数量" prop="quantity">
          <el-input-number v-model="form.quantity" :min="1" placeholder="请输入上架数量" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="submitForm">上架</el-button>
          <el-button @click="cancel">取消</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const router = useRouter()
const formRef = ref(null)

// 表单数据
const form = reactive({
  bookId: '',
  quantity: 1
})

// 表单验证规则
const rules = {
  bookId: [{ required: true, message: '请输入图书ID', trigger: 'blur' }],
  quantity: [{ required: true, message: '请输入上架数量', trigger: 'blur' }]
}

const submitForm = async () => {
  if (!formRef.value) return
  await formRef.value.validate((valid) => {
    if (!valid) return
  })
  
  // 模拟提交
  ElMessage.success('上架成功')
  router.push('/admin/book/list')
}

const cancel = () => {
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
</style>