<template>
  <div class="book-list-page">
    <section class="book-list-hero">
      <div>
        <p class="book-list-eyebrow">图书列表</p>
        <h1>{{ pageTitle }}</h1>
        <p class="book-list-subtitle">{{ pageSubtitle }}</p>
      </div>

      <div class="book-list-actions">
        <el-button type="primary" @click="backToHome">返回首页</el-button>
      </div>
    </section>

    <el-skeleton v-if="loading" :rows="4" animated class="book-list-skeleton" />

    <template v-else>
      <el-row v-if="filteredBooks.length" :gutter="20" class="book-list-grid">
        <el-col
          v-for="book in filteredBooks"
          :key="book.bookId"
          :xs="12"
          :sm="8"
          :md="6"
          :lg="4"
        >
          <el-card class="book-card" shadow="hover" @click="toBookInfo(book.bookId)">
            <img class="book-card__image" :src="checkUrl(book.imageUrl)" :alt="book.name">
            <div class="book-card__body">
              <h3 class="book-card__title">{{ book.name }}</h3>
              <p class="book-card__author">{{ book.author }}</p>
              <div class="book-card__price">
                <span class="book-card__current">￥{{ formatPrice(book.price) }}</span>
                <span v-if="book.oldPrice" class="book-card__old">￥{{ formatPrice(book.oldPrice) }}</span>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <el-empty
        v-else
        description="当前条件下没有找到图书"
        class="book-list-empty"
      >
        <el-button type="primary" @click="backToHome">返回首页</el-button>
      </el-empty>
    </template>
  </div>
</template>

<script>
import { computed, defineComponent, getCurrentInstance, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

export default defineComponent({
  name: 'BookList',
  setup () {
    const { proxy } = getCurrentInstance()
    const route = useRoute()
    const books = ref([])
    const loading = ref(false)

    const normalizedKeywords = computed(() => {
      const value = route.query.keywords
      return value === undefined || value === null ? '' : String(value).trim()
    })

    const normalizedCateId = computed(() => {
      const value = route.query.cateId
      return value === undefined || value === null ? '' : String(value).trim()
    })

    const pageTitle = computed(() => {
      if (normalizedKeywords.value) {
        return `搜索结果：${normalizedKeywords.value}`
      }
      if (normalizedCateId.value) {
        return `分类结果：${normalizedCateId.value}`
      }
      return '最新图书'
    })

    const pageSubtitle = computed(() => {
      if (normalizedKeywords.value) {
        return '点击任意图书进入 BookDetail 页面查看详情。'
      }
      if (normalizedCateId.value) {
        return '当前列表会保留图书卡片入口，统一跳转到 BookDetail。'
      }
      return '这里展示独立的图书列表页，和首页分开。'
    })

    const filteredBooks = computed(() => {
      const keyword = normalizedKeywords.value.toLowerCase()
      const cateId = normalizedCateId.value

      return books.value.filter((book) => {
        const searchableText = [book.name, book.author, book.outline, book.detail]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()

        const bookCateId = book.bookCategoryId ?? book.categoryId ?? book.cateId
        const matchesKeyword = !keyword || searchableText.includes(keyword)
        const matchesCategory = !cateId || bookCateId === undefined || bookCateId === null || String(bookCateId) === cateId

        return matchesKeyword && matchesCategory
      })
    })

    const formatPrice = (value) => {
      if (proxy && typeof proxy.$formatPrice === 'function') {
        return proxy.$formatPrice(value)
      }
      if (value === null || value === undefined || value === '') {
        return '0.00'
      }
      const num = Number(value)
      return Number.isNaN(num) ? value : num.toFixed(2)
    }

    const checkUrl = (url) => {
      if (!url) {
        return ''
      }
      if (url.indexOf('http') >= 0) {
        return url
      }
      if (url.indexOf('upload') >= 0) {
        return 'http://localhost:8081/' + url
      }
      return ''
    }

    const backToHome = () => {
      proxy.$router.push({ name: 'BookIndex' })
    }

    const toBookInfo = (bookId) => {
      proxy.$router.push({
        name: 'BookDetail',
        query: {
          bookId
        }
      })
    }

    const getBooks = () => {
      loading.value = true
      proxy.$axios.get('/api/user/books/new').then((res) => {
        books.value = Array.isArray(res.data) ? res.data : []
      }).finally(() => {
        loading.value = false
      })
    }

    onMounted(() => {
      getBooks()
    })

    return {
      loading,
      filteredBooks,
      pageTitle,
      pageSubtitle,
      formatPrice,
      checkUrl,
      backToHome,
      toBookInfo
    }
  }
})
</script>

<style scoped>
.book-list-page {
  min-height: 100vh;
  padding: 32px 48px 48px;
  background:
    radial-gradient(circle at top left, rgba(255, 136, 0, 0.12), transparent 28%),
    linear-gradient(180deg, #ffffff 0%, #f7f8fc 100%);
}

.book-list-hero {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  align-items: flex-end;
  margin-bottom: 24px;
  padding: 24px 28px;
  border: 1px solid #eceff5;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.85);
  box-shadow: 0 18px 40px rgba(25, 35, 52, 0.06);
}

.book-list-eyebrow {
  margin: 0 0 8px;
  color: #ff5a1f;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.book-list-hero h1 {
  margin: 0;
  color: #1f2a37;
  font-size: 28px;
  line-height: 1.2;
}

.book-list-subtitle {
  max-width: 720px;
  margin: 10px 0 0;
  color: #6b7280;
  font-size: 14px;
  line-height: 1.8;
}

.book-list-grid {
  margin-top: 8px;
}

.book-card {
  margin-bottom: 20px;
  cursor: pointer;
  border: 1px solid #eef1f6;
  border-radius: 16px;
  overflow: hidden;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.book-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 36px rgba(25, 35, 52, 0.12);
}

.book-card__image {
  display: block;
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  background: #f3f4f6;
}

.book-card__body {
  padding: 14px 14px 16px;
  text-align: left;
}

.book-card__title {
  margin: 0;
  color: #111827;
  font-size: 15px;
  line-height: 1.5;
}

.book-card__author {
  min-height: 20px;
  margin: 8px 0 0;
  color: #6b7280;
  font-size: 13px;
}

.book-card__price {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-top: 10px;
}

.book-card__current {
  color: #e11d48;
  font-size: 16px;
  font-weight: 700;
}

.book-card__old {
  color: #9ca3af;
  font-size: 12px;
  text-decoration: line-through;
}

.book-list-empty {
  margin-top: 40px;
}

.book-list-skeleton {
  padding: 24px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.85);
}

@media (max-width: 768px) {
  .book-list-page {
    padding: 20px 16px 32px;
  }

  .book-list-hero {
    flex-direction: column;
    align-items: flex-start;
  }

  .book-list-hero h1 {
    font-size: 22px;
  }
}
</style>
