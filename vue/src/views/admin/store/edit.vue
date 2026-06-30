<template>
  <div class="page-container">
    <el-card class="page-card">
      <template #header>
        <div class="card-header">
          <span>编辑店铺</span>
        </div>
      </template>
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px" style="max-width: 500px">
        <el-form-item label="店铺名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入店铺名称" />
        </el-form-item>
        <el-form-item label="店主" prop="owner">
          <el-input v-model="form.owner" placeholder="请输入店主姓名" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="form.status" placeholder="请选择状态">
            <el-option label="正常" value="正常" />
            <el-option label="停用" value="停用" />
          </el-select>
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
  owner: '',
  status: '正常'
})

// 表单验证规则
const rules = {
  name: [{ required: true, message: '请输入店铺名称', trigger: 'blur' }],
  owner: [{ required: true, message: '请输入店主姓名', trigger: 'blur' }]
}

// 初始化数据
onMounted(() => {
  const id = route.query.id
  if (id) {
    // 模拟获取数据
    form.id = id
    form.name = '测试店铺'
    form.owner = '测试店主'
    form.status = '正常'
  }
})

const submitForm = async () => {
  if (!formRef.value) return
  await formRef.value.validate((valid) => {
    if (!valid) return
  })
  
  // 模拟提交
  ElMessage.success('更新成功')
  router.push('/admin/store/list')
}

const cancel = () => {
  router.push('/admin/store/list')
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