<template>
  <div class="page-container">
    <el-card class="page-card">
      <template #header>
        <div class="card-header">
          <span>编辑权限</span>
        </div>
      </template>
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px" style="max-width: 500px">
        <el-form-item label="权限名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入权限名称" />
        </el-form-item>
        <el-form-item label="权限标识" prop="code">
          <el-input v-model="form.code" placeholder="请输入权限标识" />
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input v-model="form.description" type="textarea" :rows="3" placeholder="请输入描述" />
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

const router = useRouter()
const route = useRoute()
const formRef = ref(null)

// 表单数据
const form = reactive({
  id: null,
  name: '',
  code: '',
  description: ''
})

// 表单验证规则
const rules = {
  name: [{ required: true, message: '请输入权限名称', trigger: 'blur' }],
  code: [{ required: true, message: '请输入权限标识', trigger: 'blur' }]
}

// 初始化数据
onMounted(() => {
  const id = route.query.id
  if (id) {
    // 模拟获取数据
    form.id = id
    form.name = '测试权限'
    form.code = 'test:permission'
    form.description = '这是测试权限描述'
  }
})

const submitForm = async () => {
  if (!formRef.value) return
  await formRef.value.validate((valid) => {
    if (!valid) return
  })
  
  // 模拟提交
  ElMessage.success('更新成功')
  router.push('/admin/privilege/list')
}

const cancel = () => {
  router.push('/admin/privilege/list')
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