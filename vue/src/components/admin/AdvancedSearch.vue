<!-- 管理员通用组件 - 表格高级筛选 -->
<template>
  <div class="advanced-search">
    <el-form :model="form" label-width="100px" @submit.prevent="handleSearch">
      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="关键字">
            <el-input v-model="form.keyword" placeholder="请输入关键字" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="状态">
            <el-select v-model="form.status" placeholder="请选择状态" style="width: 100%">
              <el-option label="全部" value="" />
              <el-option label="启用" value="1" />
              <el-option label="禁用" value="0" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item>
            <el-button type="primary" @click="handleSearch">搜索</el-button>
            <el-button @click="resetForm">重置</el-button>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script setup>
defineProps({
  form: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['search'])

const handleSearch = () => {
  emit('search', form)
}

const resetForm = () => {
  emit('reset')
}
</script>

<style scoped>
.advanced-search {
  background: #f5f7fa;
  padding: 20px;
  border-radius: 4px;
  margin-bottom: 20px;
}
</style>