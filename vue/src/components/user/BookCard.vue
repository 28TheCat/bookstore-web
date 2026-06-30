<!-- 用户通用组件 - 商品卡片 -->
<template>
  <div class="book-card">
    <el-card shadow="hover">
      <template #header>
        <div class="card-header">
          <span>{{ book.name }}</span>
        </div>
      </template>
      <div class="card-content">
        <el-image 
          :src="book.cover" 
          :preview-src-list="[book.cover]"
          class="book-cover"
        />
        <div class="book-info">
          <p class="price">¥{{ book.price }}</p>
          <p class="author">作者：{{ book.author }}</p>
          <p class="category">分类：{{ book.category }}</p>
        </div>
      </div>
      <div class="card-footer">
        <el-button type="primary" @click="goToDetail">查看详情</el-button>
        <el-button @click="addToCart">加入购物车</el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  book: {
    type: Object,
    required: true
  }
})

const router = useRouter()

const goToDetail = () => {
  router.push(`/user/book/detail/${props.book.id}`)
}

const addToCart = () => {
  // 添加到购物车逻辑
  console.log('添加到购物车:', props.book.id)
}
</script>

<style scoped>
.book-card {
  margin-bottom: 20px;
}

.card-content {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
}

.book-cover {
  width: 100px;
  height: 140px;
}

.book-info {
  flex: 1;
}

.price {
  color: #f56c6c;
  font-size: 18px;
  font-weight: bold;
  margin: 10px 0;
}

.author, .category {
  color: #909399;
  margin: 5px 0;
}

.card-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>