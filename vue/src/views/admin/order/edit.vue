<template>
  <div class="page-container">
    <el-card class="page-card">
      <template #header>
        <div class="card-header">
          <span>订单编辑</span>
        </div>
      </template>
      <el-descriptions :column="2" border>
        <el-descriptions-item label="订单号">20260101001</el-descriptions-item>
        <el-descriptions-item label="用户">张三</el-descriptions-item>
        <el-descriptions-item label="图书">Vue.js实战</el-descriptions-item>
        <el-descriptions-item label="数量">1</el-descriptions-item>
        <el-descriptions-item label="金额">89.00</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="status === '已完成' ? 'success' : 'warning'">
            {{ status }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="创建时间">2026-01-01 10:30:00</el-descriptions-item>
        <el-descriptions-item label="备注">无</el-descriptions-item>
      </el-descriptions>
      
      <el-form :model="form" ref="formRef" label-width="100px" style="margin-top: 20px;">
        <el-form-item label="订单状态">
          <el-select v-model="form.status" placeholder="请选择订单状态">
            <el-option label="待发货" value="待发货" />
            <el-option label="已发货" value="已发货" />
            <el-option label="已完成" value="已完成" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="submitForm">更新状态</el-button>
          <el-button @click="cancel">取消</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'

const router = useRouter()
const route = useRoute()
const formRef = ref(null)

// 表单数据
const form = reactive({
  status: '待发货'
})

// 订单状态
const status = ref('已完成')

const submitForm = async () => {
  if (!formRef.value) return
  // 模拟提交
  ElMessage.success('状态更新成功')
  router.push('/admin/order/list')
}

const cancel = () => {
  router.push('/admin/order/list')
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