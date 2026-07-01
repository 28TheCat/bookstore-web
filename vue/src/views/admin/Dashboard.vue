<template>
  <div class="dashboard">
    <!-- 顶部欢迎文字 -->
    <div class="welcome-section">
      <h2>欢迎回来，{{ adminName }}！</h2>
      <p>这是您的后台管理看板</p>
    </div>

    <!-- 数据统计卡片区域 -->
    <div class="stats-section">
      <el-row :gutter="20">
        <!-- 用户总数卡片 -->
        <el-col :span="6">
          <el-card class="stat-card">
            <div class="card-content">
              <el-icon class="card-icon user-icon"><User /></el-icon>
              <div class="card-info">
                <div class="card-number" :data-value="userCount">{{ userCount }}</div>
                <div class="card-title">用户总数</div>
              </div>
            </div>
          </el-card>
        </el-col>

        <!-- 部门总数卡片 -->
        <el-col :span="6">
          <el-card class="stat-card department-card">
            <div class="card-content">
              <el-icon class="card-icon department-icon"><OfficeBuilding /></el-icon>
              <div class="card-info">
                <div class="card-number" :data-value="departmentCount">{{ departmentCount }}</div>
                <div class="card-title">部门总数</div>
              </div>
            </div>
          </el-card>
        </el-col>

        <!-- 角色总数卡片 -->
        <el-col :span="6">
          <el-card class="stat-card role-card">
            <div class="card-content">
              <el-icon class="card-icon role-icon"><Key /></el-icon>
              <div class="card-info">
                <div class="card-number" :data-value="roleCount">{{ roleCount }}</div>
                <div class="card-title">角色总数</div>
              </div>
            </div>
          </el-card>
        </el-col>

        <!-- 今日登录人数卡片 -->
        <el-col :span="6">
          <el-card class="stat-card login-card">
            <div class="card-content">
              <el-icon class="card-icon login-icon"><UserFilled /></el-icon>
              <div class="card-info">
                <div class="card-number" :data-value="todayLoginCount">{{ todayLoginCount }}</div>
                <div class="card-title">今日登录人数</div>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>

    <!-- 最近操作记录区域 -->
    <div class="logs-section">
      <el-card class="logs-card">
        <template #header>
          <div class="card-header">
            <span>最近操作记录</span>
          </div>
        </template>
        <el-table :data="operateLogs" stripe style="width: 100%" border>
          <el-table-column prop="operator" label="操作人" width="120" />
          <el-table-column prop="operationTime" label="操作时间" width="180">
            <template #default="scope">
              {{ formatDate(scope.row.operationTime) }}
            </template>
          </el-table-column>
          <el-table-column prop="operationContent" label="操作内容" />
          <el-table-column prop="ipAddress" label="IP地址" width="150" />
        </el-table>
        
        <!-- 分页 -->
        <div class="pagination-wrapper">
          <el-pagination
            v-model:current-page="currentPage"
            v-model:page-size="pageSize"
            :total="total"
            :page-sizes="[10, 20, 50]"
            layout="total, sizes, prev, pager, next, jumper"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
          />
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { User, OfficeBuilding, Key, UserFilled } from '@element-plus/icons-vue'
import { getDashboardCount, getOperateLog } from '@/api/admin/dashboard'

// 页面数据
const adminName = ref('')
const userCount = ref(0)
const departmentCount = ref(0)
const roleCount = ref(0)
const todayLoginCount = ref(0)
const operateLogs = ref([])
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)

// 格式化日期
const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
}

// 获取统计数据
const fetchDashboardCount = async () => {
  try {
    const response = await getDashboardCount()
    if (response.code === 200) {
      const data = response.data
      userCount.value = data.userCount || 0
      departmentCount.value = data.departmentCount || 0
      roleCount.value = data.roleCount || 0
      todayLoginCount.value = data.todayLoginCount || 0
      
      // 模拟数字动画效果
      animateNumbers()
    }
  } catch (error) {
    console.error('获取统计信息失败:', error)
  }
}

// 获取操作日志
const fetchOperateLog = async () => {
  try {
    const response = await getOperateLog({
      page: currentPage.value,
      size: pageSize.value
    })
    if (response.code === 200) {
      operateLogs.value = response.data.list || []
      total.value = response.data.total || 0
    }
  } catch (error) {
    console.error('获取操作日志失败:', error)
  }
}

// 数字动画效果
const animateNumbers = () => {
  const elements = document.querySelectorAll('.card-number')
  elements.forEach(element => {
    const targetValue = parseInt(element.getAttribute('data-value'))
    let currentValue = 0
    const increment = targetValue / 20
    const timer = setInterval(() => {
      currentValue += increment
      if (currentValue >= targetValue) {
        currentValue = targetValue
        clearInterval(timer)
      }
      element.textContent = Math.floor(currentValue)
    }, 30)
  })
}

// 分页处理
const handleSizeChange = (val) => {
  pageSize.value = val
  currentPage.value = 1
  fetchOperateLog()
}

const handleCurrentChange = (val) => {
  currentPage.value = val
  fetchOperateLog()
}

// 页面加载时获取数据
onMounted(() => {
  // 获取当前管理员名称
  adminName.value = localStorage.getItem('username') || 'Admin'
  
  // 获取统计数据
  fetchDashboardCount()
  
  // 获取操作日志
  fetchOperateLog()
})
</script>

<style scoped>
.dashboard {
  padding: 20px;
  min-height: calc(100vh - 60px);
}

.welcome-section {
  margin-bottom: 30px;
  text-align: left;
}

.welcome-section h2 {
  color: #333;
  margin-bottom: 10px;
}

.welcome-section p {
  color: #666;
  font-size: 14px;
}

.stats-section {
  margin-bottom: 30px;
}

.stat-card {
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  transition: transform 0.3s;
  height: 120px;
}

.stat-card:hover {
  transform: translateY(-5px);
}

.card-content {
  display: flex;
  align-items: center;
  height: 100%;
}

.card-icon {
  font-size: 40px;
  margin-right: 20px;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.user-icon {
  color: #409EFF;
  background-color: rgba(64, 158, 255, 0.1);
}

.department-icon {
  color: #67C23A;
  background-color: rgba(103, 194, 58, 0.1);
}

.role-icon {
  color: #E6A23C;
  background-color: rgba(230, 162, 60, 0.1);
}

.login-icon {
  color: #F56C6C;
  background-color: rgba(245, 108, 108, 0.1);
}

.card-info {
  flex: 1;
}

.card-number {
  font-size: 28px;
  font-weight: bold;
  color: #333;
  margin-bottom: 5px;
}

.card-title {
  font-size: 14px;
  color: #999;
}

.logs-section {
  margin-bottom: 30px;
}

.logs-card {
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.card-header {
  font-weight: bold;
  font-size: 16px;
}

.pagination-wrapper {
  margin-top: 20px;
  display: flex;
  justify-content: center;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .dashboard {
    padding: 10px;
  }
  
  .el-col {
    margin-bottom: 15px;
  }
  
  .stat-card {
    height: auto;
    padding: 20px 0;
  }
  
  .card-content {
    flex-direction: column;
    text-align: center;
  }
  
  .card-icon {
    margin-right: 0;
    margin-bottom: 10px;
  }
}
</style>