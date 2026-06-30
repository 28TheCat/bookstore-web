<template>
  <div class="page-container">
    <el-card class="page-card">
      <template #header>
        <div class="card-header">
          <span>个人中心 - 店铺信息</span>
        </div>
      </template>
      <el-descriptions :column="2" border>
        <el-descriptions-item label="店铺名称">旗舰店</el-descriptions-item>
        <el-descriptions-item label="店主">张三</el-descriptions-item>
        <el-descriptions-item label="联系电话">13800138000</el-descriptions-item>
        <el-descriptions-item label="店铺地址">北京市朝阳区xxx街道</el-descriptions-item>
        <el-descriptions-item label="营业状态">正常营业</el-descriptions-item>
        <el-descriptions-item label="创建时间">2026-01-01</el-descriptions-item>
      </el-descriptions>
      
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px" style="margin-top: 20px;">
        <el-form-item label="店铺名称" prop="shopName">
          <el-input v-model="form.shopName" placeholder="请输入店铺名称" />
        </el-form-item>
        <el-form-item label="店主姓名" prop="owner">
          <el-input v-model="form.owner" placeholder="请输入店主姓名" />
        </el-form-item>
        <el-form-item label="联系电话" prop="phone">
          <el-input v-model="form.phone" placeholder="请输入联系电话" />
        </el-form-item>
        <el-form-item label="店铺地址" prop="address">
          <el-input v-model="form.address" placeholder="请输入店铺地址" />
        </el-form-item>
        <el-form-item label="营业状态" prop="status">
          <el-select v-model="form.status" placeholder="请选择营业状态">
            <el-option label="正常营业" value="正常营业" />
            <el-option label="暂停营业" value="暂停营业" />
          </el-select>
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
  shopName: '旗舰店',
  owner: '张三',
  phone: '13800138000',
  address: '北京市朝阳区xxx街道',
  status: '正常营业'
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
  form.shopName = '旗舰店'
  form.owner = '张三'
  form.phone = '13800138000'
  form.address = '北京市朝阳区xxx街道'
  form.status = '正常营业'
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