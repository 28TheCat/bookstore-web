<template>
  <div class="page-container">
    <el-card class="page-card">
      <template #header>
        <div class="card-header">
          <span>个人中心 - 用户信息</span>
        </div>
      </template>
      <el-descriptions :column="2" border>
        <el-descriptions-item label="用户名">admin</el-descriptions-item>
        <el-descriptions-item label="邮箱">admin@example.com</el-descriptions-item>
        <el-descriptions-item label="角色">管理员</el-descriptions-item>
        <el-descriptions-item label="注册时间">2026-01-01</el-descriptions-item>
      </el-descriptions>
      
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px" style="margin-top: 20px;">
        <el-form-item label="昵称" prop="nickname">
          <el-input v-model="form.nickname" placeholder="请输入昵称" />
        </el-form-item>
        <el-form-item label="手机号" prop="phone">
          <el-input v-model="form.phone" placeholder="请输入手机号" />
        </el-form-item>
        <el-form-item label="性别" prop="gender">
          <el-radio-group v-model="form.gender">
            <el-radio label="男">男</el-radio>
            <el-radio label="女">女</el-radio>
            <el-radio label="未知">未知</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="个人简介" prop="bio">
          <el-input v-model="form.bio" type="textarea" :rows="3" placeholder="请输入个人简介" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="submitForm">更新信息</el-button>
          <el-button @click="cancel">取消</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

const formRef = ref(null)

// 表单数据
const form = reactive({
  nickname: '管理员',
  phone: '13800138000',
  gender: '男',
  bio: '系统管理员'
})

// 表单验证规则
const rules = {
  phone: [{ pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }]
}

const submitForm = async () => {
  if (!formRef.value) return
  await formRef.value.validate((valid) => {
    if (!valid) return
  })
  
  // 模拟提交
  ElMessage.success('信息更新成功')
}

const cancel = () => {
  // 重置表单
  form.nickname = '管理员'
  form.phone = '13800138000'
  form.gender = '男'
  form.bio = '系统管理员'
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