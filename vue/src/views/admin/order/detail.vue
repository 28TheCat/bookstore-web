<template>
  <div class="order-detail-container">
    <el-card class="order-detail-card">
      <template #header>
        <div class="card-header">
          <span>订单详情</span>
          <el-button type="primary" @click="goBack">返回列表</el-button>
        </div>
      </template>
      
      <el-descriptions :column="2" border>
        <el-descriptions-item label="订单号">{{ orderInfo.orderNo }}</el-descriptions-item>
        <el-descriptions-item label="用户">{{ orderInfo.userName }}</el-descriptions-item>
        <el-descriptions-item label="图书">{{ orderInfo.bookName }}</el-descriptions-item>
        <el-descriptions-item label="数量">{{ orderInfo.quantity }}</el-descriptions-item>
        <el-descriptions-item label="金额">¥{{ orderInfo.amount }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="getStatusType(orderInfo.status)">
            {{ getStatusText(orderInfo.status) }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="下单时间">{{ orderInfo.createTime }}</el-descriptions-item>
        <el-descriptions-item label="收货信息">{{ orderInfo.shippingInfo || '暂无收货信息' }}</el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">{{ orderInfo.remark || '暂无备注' }}</el-descriptions-item>
      </el-descriptions>
      
      <div class="action-buttons" style="margin-top: 20px; text-align: center;">
        <el-button type="primary" @click="updateStatus">修改状态</el-button>
      </div>
    </el-card>
    
    <!-- 修改状态弹窗 -->
    <el-dialog title="修改订单状态" v-model="statusDialogVisible" width="400px">
      <el-form :model="statusForm" ref="statusFormRef" label-width="100px">
        <el-form-item label="订单号">
          {{ statusForm.orderNo }}
        </el-form-item>
        <el-form-item label="当前状态">
          <el-tag :type="getStatusType(statusForm.status)">
            {{ getStatusText(statusForm.status) }}
          </el-tag>
        </el-form-item>
        <el-form-item label="新状态" prop="newStatus">
          <el-select v-model="statusForm.newStatus" placeholder="请选择新状态">
            <el-option label="待发货" value="1" />
            <el-option label="已发货" value="2" />
            <el-option label="已完成" value="3" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="statusDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmUpdateStatus">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getOrderById, updateOrderStatus } from '@/api/order'

const router = useRouter()
const route = useRoute()
const orderInfo = ref({
  orderNo: '',
  userName: '',
  bookName: '',
  quantity: 0,
  amount: 0,
  status: 0,
  createTime: '',
  shippingInfo: '',
  remark: ''
})

const statusDialogVisible = ref(false)
const statusFormRef = ref(null)

// 状态表单数据
const statusForm = reactive({
  id: null,
  orderNo: '',
  status: 0,
  newStatus: 1
})

const fetchOrderDetail = async () => {
  const id = route.params.id
  if (!id) {
    ElMessage.error('订单ID无效')
    return
  }
  
  try {
    const res = await getOrderById(id)
    if (res.code === 200) {
      orderInfo.value = res.data || {}
    } else {
      ElMessage.error(res.message || '获取订单详情失败')
    }
  } catch (error) {
    ElMessage.error('获取订单详情失败：' + (error.message || '网络错误'))
  }
}

const goBack = () => {
  router.go(-1)
}

const getStatusText = (status) => {
  switch (status) {
    case 1: return '待发货'
    case 2: return '已发货'
    case 3: return '已完成'
    default: return '未知'
  }
}

const getStatusType = (status) => {
  switch (status) {
    case 1: return 'warning'
    case 2: return 'primary'
    case 3: return 'success'
    default: return 'info'
  }
}

const updateStatus = () => {
  statusForm.id = orderInfo.value.id
  statusForm.orderNo = orderInfo.value.orderNo
  statusForm.status = orderInfo.value.status
  statusForm.newStatus = orderInfo.value.status
  statusDialogVisible.value = true
}

const confirmUpdateStatus = async () => {
  if (!statusFormRef.value) return
  try {
    await updateOrderStatus(statusForm.id, parseInt(statusForm.newStatus))
    ElMessage.success('状态更新成功')
    statusDialogVisible.value = false
    fetchOrderDetail() // 刷新数据
  } catch (error) {
    ElMessage.error('状态更新失败：' + (error.message || '网络错误'))
  }
}

onMounted(() => {
  fetchOrderDetail()
})
</script>

<style scoped>
.order-detail-container {
  padding: 20px;
}

.order-detail-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.action-buttons .el-button {
  margin: 0 10px;
}
</style>