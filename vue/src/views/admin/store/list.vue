<template>
  <div class="page-container">
    <el-card class="page-card">
      <template #header>
        <div class="card-header">
          <span>店铺列表</span>
          <el-button type="primary" size="small" @click="handleAdd">新增店铺</el-button>
        </div>
      </template>
      <el-table :data="tableData" style="width: 100%" border>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="店铺名称" />
        <el-table-column prop="owner" label="店主" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="scope">
            <el-tag :type="scope.row.status === '正常' ? 'success' : 'danger'">
              {{ scope.row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column label="操作" width="200">
          <template #default="scope">
            <el-button size="small" @click="handleEdit(scope.row)">编辑</el-button>
            <el-button size="small" type="danger" @click="handleDelete(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <div class="pagination-container">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :total="total"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          layout="total, sizes, prev, pager, next, jumper"
        />
      </div>
    </el-card>
    
    <!-- 新增/编辑弹窗 -->
    <el-dialog :title="dialogTitle" v-model="dialogVisible" width="500px">
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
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
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const tableData = ref([])
const dialogVisible = ref(false)
const dialogTitle = ref('')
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

// 分页数据
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)

// 模拟数据
const mockData = [
  { id: 1, name: '旗舰店', owner: '张三', status: '正常', createTime: '2026-01-01' },
  { id: 2, name: '专卖店', owner: '李四', status: '正常', createTime: '2026-01-02' },
  { id: 3, name: '专营店', owner: '王五', status: '停用', createTime: '2026-01-03' }
]

// 初始化数据
onMounted(() => {
  loadData()
})

const loadData = () => {
  // 模拟加载数据
  tableData.value = mockData
  total.value = mockData.length
}

const handleAdd = () => {
  dialogTitle.value = '新增店铺'
  form.id = null
  form.name = ''
  form.owner = ''
  form.status = '正常'
  dialogVisible.value = true
}

const handleEdit = (row) => {
  dialogTitle.value = '编辑店铺'
  form.id = row.id
  form.name = row.name
  form.owner = row.owner
  form.status = row.status
  dialogVisible.value = true
}

const handleDelete = (row) => {
  ElMessageBox.confirm(
    '确定要删除该店铺吗?',
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(() => {
    // 模拟删除
    ElMessage.success('删除成功')
    loadData()
  }).catch(() => {
    ElMessage.info('已取消删除')
  })
}

const submitForm = async () => {
  if (!formRef.value) return
  await formRef.value.validate((valid) => {
    if (!valid) return
  })
  
  // 模拟提交
  if (form.id) {
    ElMessage.success('编辑成功')
  } else {
    ElMessage.success('新增成功')
  }
  dialogVisible.value = false
  loadData()
}

const handleSizeChange = (val) => {
  pageSize.value = val
  loadData()
}

const handleCurrentChange = (val) => {
  currentPage.value = val
  loadData()
}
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

.pagination-container {
  margin-top: 20px;
  display: flex;
  justify-content: center;
}
</style>