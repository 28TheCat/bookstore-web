<template>
  <div>
    <div style="display: flex; justify-content: space-between; align-items: center;">
      <div>
        <el-input v-model="input" style="width: 240px;" placeholder="查询用户名">
          <template #prefix>
            <el-icon>
              <Search />
            </el-icon>
          </template>
        </el-input>
        <el-button style="margin-left: 10px" type="primary" @click="handleSearch">查询</el-button>
      </div>
      <div>
        <el-button type="primary" @click="handleAdd">添加用户</el-button>
      </div>
    </div>
    <div style="margin-top: 20px;">
      <el-table :data="tableData" stripe border style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" sortable />
        <el-table-column prop="username" label="用户名" />
        <el-table-column prop="nick_name" label="昵称" />
        <el-table-column prop="age" label="年龄" width="80" />
        <el-table-column prop="sex" label="性别" width="80">
          <template #default="scope">
            <span>{{ sexFormat(scope.row.sex) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="address" label="地址" />
        <el-table-column width="180" label="操作">
          <template #default="scope">
            <el-button type="primary" size="small" style="margin-right: 10px"
              @click="handleEdit(scope.row)">修改</el-button>
            <el-popconfirm title="确定要删除该用户吗？" @confirm="handleDelete(scope.row.id)">
              <template #reference>
                <el-button type="danger" size="small">删除</el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
      <div style="margin-top: 20px; display: flex; justify-content: flex-start;">
        <el-pagination background layout="prev, pager, next, jumper, ->, total, sizes" :total="total"
          :page-size="pageSize" :current-page="pageNum" @current-change="handlePageChange"
          @size-change="handleSizeChange" />
      </div>
    </div>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="500px">
      <el-form :model="form" label-width="80px">
        <el-form-item label="用户名">
          <el-input v-model="form.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="昵称">
          <el-input v-model="form.nick_name" placeholder="请输入昵称" />
        </el-form-item>
        <el-form-item label="年龄">
          <el-input v-model.number="form.age" placeholder="请输入年龄" />
        </el-form-item>
        <el-form-item label="性别">
          <el-select v-model="form.sex" placeholder="请选择性别">
            <el-option label="男" value="男" />
            <el-option label="女" value="女" />
            <el-option label="未知" value="未知" />
          </el-select>
        </el-form-item>
        <el-form-item label="地址">
          <el-input v-model="form.address" placeholder="请输入地址" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>
<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { getUserPage, createUser, updateUser, deleteUser } from '@/api/user'

const input = ref('')
const tableData = ref([])
const dialogVisible = ref(false)
const dialogTitle = ref('添加用户')
const form = ref({
  id: null,
  username: '',
  nick_name: '',
  age: null,
  sex: '',
  address: ''
})

const pageNum = ref(1)
const pageSize = ref(10)
const total = ref(0)

const sexFormat = (sex) => {
  if (sex === 'm' || sex === 'M' || sex === '男' || sex === 'male') return '男'
  if (sex === 'f' || sex === 'F' || sex === '女' || sex === 'female') return '女'
  if (sex === 'u' || sex === 'U' || sex === '未知' || sex === 'unknown' || sex === '') return '未知'
  return '未知'
}

onMounted(() => {
  loadUserList()
})

const loadUserList = async () => {
  try {
    const res = await getUserPage(pageNum.value, pageSize.value)
    tableData.value = res.data || res.list || []
    total.value = res.total || 0
  } catch (error) {
    ElMessage.error('获取用户列表失败：' + (error.message || '请稍后重试'))
    console.error('获取用户列表失败:', error)
  }
}

const handleSearch = async () => {
  pageNum.value = 1
  await loadUserList()
}

const handlePageChange = (val) => {
  pageNum.value = val
  loadUserList()
}

const handleSizeChange = (val) => {
  pageSize.value = val
  pageNum.value = 1
  loadUserList()
}

const handleAdd = () => {
  dialogTitle.value = '添加用户'
  form.value = {
    id: null,
    username: '',
    nick_name: '',
    age: null,
    sex: '',
    address: ''
  }
  dialogVisible.value = true
}

const handleEdit = (row) => {
  dialogTitle.value = '修改用户'
  form.value = {
    id: row.id,
    username: row.username,
    nick_name: row.nick_name,
    age: row.age,
    sex: row.sex,
    address: row.address
  }
  dialogVisible.value = true
}

const handleSubmit = async () => {
  try {
    if (form.value.id) {
      await updateUser(form.value.id, form.value)
      ElMessage.success('修改成功')
    } else {
      await createUser(form.value)
      ElMessage.success('添加成功')
    }
    dialogVisible.value = false
    await loadUserList()
  } catch (error) {
    ElMessage.error('操作失败：' + (error.message || '请稍后重试'))
    console.error('操作失败:', error)
  }
}

const handleDelete = async (id) => {
  try {
    await deleteUser(id)
    ElMessage.success('删除成功')
    await loadUserList()
  } catch (error) {
    ElMessage.error('删除失败：' + (error.message || '请稍后重试'))
    console.error('删除失败:', error)
  }
}
</script>
<style scoped>
/* 保留原有的样式 */
</style>