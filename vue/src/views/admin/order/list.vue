<template>
  <div class="order-list-container">
    <el-card class="order-list-card">
      <template #header>
        <div class="card-header">
          <span>订单列表</span>
        </div>
      </template>

      <el-form :model="queryParams" ref="queryFormRef" label-width="80px" style="margin-bottom: 20px;">
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="订单号" prop="orderNo">
              <el-input v-model="queryParams.orderNo" placeholder="请输入订单号" clearable @keyup.enter="handleQuery" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="用户" prop="userName">
              <el-input v-model="queryParams.userName" placeholder="请输入用户姓名" clearable @keyup.enter="handleQuery" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <div class="form-buttons">
              <el-button type="primary" @click="handleQuery">搜索</el-button>
              <el-button @click="resetQuery">重置</el-button>
            </div>
          </el-col>
        </el-row>
      </el-form>

      <el-table :data="tableData" style="width: 100%" border>
        <el-table-column prop="orderNo" label="订单号" width="200" />
        <el-table-column prop="userName" label="用户" width="120" />
        <el-table-column prop="bookName" label="图书" />
        <el-table-column prop="quantity" label="数量" width="80" />
        <el-table-column prop="amount" label="金额" width="120">
          <template #default="scope">
            ¥{{ scope.row.amount }}
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="120">
          <template #default="scope">
            <el-tag :type="getStatusType(scope.row.status)">
              {{ getStatusText(scope.row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column label="操作" width="150">
          <template #default="scope">
            <el-button size="small" @click="viewDetail(scope.row)">查看详情</el-button>
            <el-button size="small" type="primary" @click="updateStatus(scope.row)">修改状态</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-container">
        <el-pagination v-model:current-page="queryParams.pageNum" v-model:page-size="queryParams.pageSize"
          :total="total" @size-change="handleSizeChange" @current-change="handleCurrentChange"
          layout="total, sizes, prev, pager, next, jumper" />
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
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getOrderList, updateOrderStatus } from '@/api/order'

const tableData = ref([])
const statusDialogVisible = ref(false)
const queryFormRef = ref(null)
const statusFormRef = ref(null)

// 查询参数
const queryParams = reactive({
  pageNum: 1,
  pageSize: 10,
  orderNo: '',
  userName: ''
})

// 分页数据
const total = ref(0)

// 状态表单数据
const statusForm = reactive({
  id: null,
  orderNo: '',
  status: 0,
  newStatus: 1
})

// 加载数据
const loadData = async () => {
  try {
    const res = await getOrderList(queryParams)
    if (res.code === 200) {
      tableData.value = res.data?.records || []
      total.value = res.data?.total || 0
    } else {
      ElMessage.error(res.message || '获取订单列表失败')
    }
  } catch (error) {
    ElMessage.error('获取订单列表失败：' + (error.message || '网络错误'))
  }
}

// 初始化数据
onMounted(() => {
  loadData()
})

const handleQuery = () => {
  queryParams.pageNum = 1
  loadData()
}

const resetQuery = () => {
  queryFormRef.value.resetFields()
  queryParams.pageNum = 1
  loadData()
}

const viewDetail = (row) => {
  // 跳转到订单详情页
  console.log('查看订单详情:', row.orderNo)
}

const updateStatus = (row) => {
  statusForm.id = row.id
  statusForm.orderNo = row.orderNo
  statusForm.status = row.status
  statusForm.newStatus = row.status
  statusDialogVisible.value = true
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

const confirmUpdateStatus = async () => {
  if (!statusFormRef.value) return
  try {
    await updateOrderStatus(statusForm.id, parseInt(statusForm.newStatus))
    ElMessage.success('状态更新成功')
    statusDialogVisible.value = false
    loadData()
  } catch (error) {
    ElMessage.error('状态更新失败：' + (error.message || '网络错误'))
  }
}

const handleSizeChange = (val) => {
  queryParams.pageSize = val
  loadData()
}

const handleCurrentChange = (val) => {
  queryParams.pageNum = val
  loadData()
}
</script>

<style scoped>
.order-list-container {
  padding: 20px;
}

.order-list-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.pagination-container {
  margin-top: 20px;
  display: flex;
  justify-content: center;
}

.form-buttons {
  display: flex;
  gap: 10px;
}
</style>