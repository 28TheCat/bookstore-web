<template>
  <div style="width:100%;margin:0px">
    <el-row style="width:100%">
      <el-col :span="4">
        <div class="grid-content bg-purple"></div>
      </el-col>
      <el-col :span="4">
        <div class="grid-content bg-purple-light"></div>
      </el-col>
      <el-col :span="2">
        <div class="grid-content bg-purple"></div>
      </el-col>
      <el-col :span="2">
        <div class="grid-content bg-purple-light"></div>
      </el-col>
      <el-col :span="12">
        <div class="grid-content bg-purple">
          <router-link :to="{path: 'bookIndex'}" exact>
            <a title="回到首页">【回到首页�?/a>
          </router-link>欢迎来到云香书屋&nbsp;&nbsp;&nbsp;
          <a
            v-if="user == null||user == ''||user == 'undefined'"
            @click="toLogin"
            style="color:#337ab7;cursor:pointer"
          >请登�?nbsp;&nbsp;&nbsp;</a>
          <a
            @click="toUserInfo"
            v-if="user != null&&user != ''&&user != 'undefined'"
            style="color:#337ab7;cursor:pointer"
          >{{user.username}}&nbsp;&nbsp;&nbsp;</a>
          <a @click="toRegister" style="color:#337ab7;cursor:pointer">免费注册</a>&nbsp;&nbsp;&nbsp;
          <a
            v-if="user != null&&user != ''&&user != 'undefined'"
            @click="logout"
            style="color:#337ab7;cursor:pointer"
          >注销</a>&nbsp;&nbsp;&nbsp;
          <a
            v-if="user != null&&user != ''&&user != 'undefined'"
            @click="toOrderList"
            style="color:#337ab7;cursor:pointer"
          >我的订单</a>&nbsp;&nbsp;&nbsp;
          <a
            v-if="user != null&&user != ''&&user != 'undefined'"
            @click="toAdmin"
            style="color:#337ab7;cursor:pointer"
          >进入后台管理页面</a>
        </div>
      </el-col>
    </el-row>

    <el-row style="width:100%">
      <el-col :span="4">
        <div class="grid-content"></div>
      </el-col>
      <el-col :span="2">
        <div class="grid-content">
          <img style="width:160px;height:80px;" src="@/assets/img/book1.jpg" title="回到首页">
        </div>
      </el-col>
      <el-col :span="10">
        <div class="grid-content">
          <div class="grid-content">
            <form style="margin-top:4%;margin-left:50px">
              <div style="float:left" class="form-group">
                <el-input style="width:450px" v-model="keywords"></el-input>
              </div>
              <button
                style="margin-left:10px"
                type="button"
                @click="getBooksByKeyWord()"
                class="btn btn-info">
                <span class="glyphicon glyphicon-search"></span>
                搜索
              </button>
            </form>
          </div>
        </div>
      </el-col>
      <el-col :span="8">
        <div class="grid-content" style="line-height:80px">
          <button
            type="button"
            @click="toShoppingCart"
            style="background-color: #ff2832;border-color: #ff2832;margin-right:12px"
            class="btn btn-info"
          >
            <span class="glyphicon glyphicon-shopping-cart"></span>
            我的购物�?
          </button>
          <button  v-if="user != null&&user != ''&&user != 'undefined'"
            type="button"
            @click="toOrderList"
            style="background-color: #ff2832;border-color: #ff2832"
            class="btn btn-info"
          >
            <span class="glyphicon glyphicon-shopping-cart"></span>
            我的订单
          </button>
        </div>
      </el-col>
    </el-row>

    <div style="height: 3px; background-color: #ff2832;"></div>
    <el-row style="width:100%">
      <el-col :span="3">
        <div class="grid-content"></div>
      </el-col>
      <el-col :span="3">
        <div class="grid-content">
          <div class="sidenav" style="width:100%">
            <a v-for="categorie in bookCategories" :key="categorie.cateId || categorie.id" style="cursor:pointer" @click="tobookList(categorie.cateId || categorie.id)">{{categorie.name || categorie.cateName || '未分�?}}</a>
          </div>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="grid-content">
          <el-carousel style="height:336px" :interval="50000000" arrow="always">
            <el-carousel-item style="height:336px">
              <img style="width:100%" src="@/assets/lunbo1.jpg" title>
            </el-carousel-item>
            <el-carousel-item style="height:336px">
              <img style="width:100%" src="@/assets/lunbo3.jpg" title>
            </el-carousel-item>
            <el-carousel-item style="height:336px">
              <img style="width:100%" src="@/assets/lunbo5.jpg" title>
            </el-carousel-item>
          </el-carousel>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="grid-content">
          <div style="margin-left:20px">
            <div>为您推荐</div>
            <div style="height:1px;background-color:#000000;margin-top:2px"></div>
            <div v-for="book in recommenderBooks" :key="book.bookId || book.id">
              <a style="cursor:pointer" @click="toBookInfo(book.bookId || book.id)">{{book.name || book.bookName || '未知图书'}}</a>
              <br>
            </div>
            <br>
          </div>
        </div>
      </el-col>
    </el-row>

    <el-row style="width:100%">
      <el-col :span="3">
        <div class="grid-content"></div>
      </el-col>
      <el-col :span="15">
        <div class="grid-content">
          <span>新书上架</span>
          <div style="height:1px;background-color:#000000;margin-top:10px"></div>

          <ul class="product_ul">
            <li class="product_li" v-for="book in books" :key="book.bookId || book.id">
              <a
                style="cursor:pointer"
                @click="toBookInfo(book.bookId || book.id)"
                class="img"
                target="_blank"
              >
                <img :src="checkUrl(book.imageUrl || book.bookImg)">
              </a>
              <p class="name">{{book.name || book.bookName || '未知图书'}}</p>
              <p class="author">{{book.author || book.bookAuthor || '未知作�?}}</p>
              <p class="price">
                <span class="oprice">￥{{ $formatPrice(book.oldPrice || book.bookOldPrice || 0) }}</span>
                <span style="color:red">￥{{ $formatPrice(book.price || book.bookPrice || 0) }}</span>
              </p>
            </li>
          </ul>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="grid-content">
          <div style="margin-left:20px">
            <div>图书词云</div>
            <div style="height:1px;background-color:#000000;margin-top:2px"></div>
            <div>
              <img style="width:200px;height:200px" src="@/assets/word_cloud.jpg" title>
            </div>
            <div>畅销图书TOP20</div>
            <div style="height:1px;background-color:#000000;margin-top:2px"></div>
            <div>
              <ul>
                <li v-for="(hotBook, index) in hotBooks" :key="index">
                  {{index + 1}}. {{hotBook.name || hotBook.bookName || '未知图书'}}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { defineComponent, getCurrentInstance, onMounted, ref, watch } from 'vue'
import storage from '@/libs/storage'
import { delCookie } from '@/util'
import { useUserStore } from '@/stores/userStore'

export default defineComponent({
  name: 'BookIndex',
  setup () {
    const { proxy } = getCurrentInstance()

    const form = ref({
      name: '',
      password: ''
    })
    const books = ref([])
    const hotBooks = ref([])
    const recommenderBooks = ref([])
    const keywords = ref('')
    const bookCategories = ref([])
    const { state, logout: storeLogout } = useUserStore()
    
    const user = ref(state.userInfo || storage.get('user'))
    
    watch(() => state.userInfo, (newVal) => {
      user.value = newVal
    })

    const checkUrl = (url) => {
      if (!url || typeof url !== 'string') {
        return ''
      }
      if (url.indexOf('http') >= 0) {
        return url
      } else if (url.indexOf('upload') >= 0) {
        return 'http://localhost:8081/' + url
      }
      return ''
    }

    const toShoppingCart = () => {
      proxy.$router.push({ path: 'shoppingCart' })
    }

    const toAdmin = () => {
      proxy.$router.push('/admin')
    }

    const logout = () => {
      proxy.$axios.get('/api/user/auth/logout').then(res => {
        if (res.data == 'logoutnew') {
          storage.set('user', '')
          delCookie('userId')
          delCookie('uuid')
          delCookie('st')
          storeLogout()
          proxy.$router.push('/login')
        }
      })
    }

    const tobookList = (cateId) => {
      proxy.$router.push({
        path: 'bookList',
        query: { cateId: cateId }
      })
    }

    const toBookInfo = (bookId) => {
      proxy.$router.push({
        path: 'bookDetail',
        query: { bookId: bookId }
      })
    }

    const getHref = (book) => {
      return '/book/info/' + book.bookId
    }

    const toLogin = () => {
      proxy.$router.push({ path: 'login' })
    }

    const toRegister = () => {
      proxy.$router.push({ path: 'register' })
    }

    const toUserInfo = () => {
      proxy.$router.push({ path: 'userInfo' })
    }

    const getNewBooks = () => {
      proxy.$axios.get('/api/user/books/new').then(res => {
        books.value = res.data
      })
    }

    const getHotBooks = (cateId) => {
      proxy.$axios.get('/api/user/books/category/' + cateId).then(res => {
        hotBooks.value = res.data
      })
    }

    const getbookCategories = () => {
      proxy.$axios.get('/api/user/categories').then(res => {
        bookCategories.value = res.data
      })
    }

    const getBooksByKeyWord = () => {
      if (keywords.value === undefined) {
        keywords.value = ''
      }
      proxy.$router.push({
        path: 'bookList',
        query: {
          keywords: keywords.value
        }
      })
    }

    const toOrderList = () => {
      proxy.$router.push({ path: 'orderList' })
    }

    const getRecommenderBooks = () => {
      let userId = 0
      if (user.value !== undefined && user.value !== null) {
        userId = user.value.userId
      }
      proxy.$axios.get('/api/user/recommendations/' + userId).then(res => {
        recommenderBooks.value = res.data
      })
    }

    onMounted(() => {
      getHotBooks(0)
      getbookCategories()
      getNewBooks()
      getRecommenderBooks()
    })

    return {
      form,
      books,
      hotBooks,
      recommenderBooks,
      keywords,
      bookCategories,
      user,
      checkUrl,
      toShoppingCart,
      toAdmin,
      logout,
      tobookList,
      toBookInfo,
      getHref,
      toLogin,
      toRegister,
      toUserInfo,
      getNewBooks,
      getHotBooks,
      getbookCategories,
      getBooksByKeyWord,
      toOrderList,
      getRecommenderBooks
    }
  }
})
</script>
<!-- Add "scoped" attribute to limit CSS to this component only -->
<style>
.el-row {
  margin-bottom: 20px;
}
.el-row:last-child {
   margin-bottom: 0
}
.el-col {
  border-radius: 4px;
}
.bg-purple-dark {
  background: #99a9bf;
}
.bg-purple {
  background: #f2f2f2;
}
.bg-purple-light {
  background: #f2f2f2;
}
.grid-content {
  border-radius: 0px;
  min-height: 36px;
  line-height: 36px;
  font-family: "Arial";
  font-size: 14px;
}
.row-bg {
  padding: 10px 0;
  background-color: #f2f2f2;
}
.btn-info {
  color: #fff;
  background-color: #5bc0de;
  border-color: #46b8da;
}
.btn {
  display: inline-block;
  padding: 6px 12px;
  margin-bottom: 0;
  font-size: 14px;
  font-weight: 400;
  line-height: 1.42857143;
  text-align: center;
  white-space: nowrap;
  vertical-align: middle;
  -ms-touch-action: manipulation;
  touch-action: manipulation;
  cursor: pointer;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
  background-image: none;
  border: 1px solid transparent;
  border-radius: 4px;
}
.glyphicon {
  position: relative;
  top: 1px;
  display: inline-block;
  font-family: "Glyphicons Halflings";
  font-style: normal;
  font-weight: 400;
  line-height: 1;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.sidenav {
  width: 130px;
  z-index: 1;
  top: 20px;
  left: 10px;
  background: #f2f2f2;
  overflow-x: hidden;
  padding: 8px 0;
}

.sidenav a {
  padding: 6px 8px 6px 16px;
  text-decoration: none;
  font-size: 15px;
  color: #2196f3;
  display: block;
}

.sidenav a:hover {
  color: #064579;
}

ul,
ol {
  list-style: none;
}

.product_ul li {
  width: 150px;
  margin-right: 30px;
  margin-bottom: 16px;
  height: 250px;
  position: relative;
  overflow: visible;
  float: left;
}
.product_li img {
  width: 150px;
  display: block;
  height: 150px;
}
a {
  text-decoration: none;
}
.name {
  padding: 0 20px;
  height: 18px;
  line-height: 18px;
  overflow: hidden;
}
.author {
  padding: 0 20px;
  height: 24px;
  line-height: 24px;
  overflow: hidden;
  color: #aaa;
}
.price {
  padding-left: 20px;
  line-height: 22px;
  overflow: hidden;
  font-family: "Arial";
  font-size: 14px;
  position: relative;
  height: 22px;
}
.oprice {
  color: #aaa;
  text-decoration: line-through;
  overflow: hidden;
}
p {
  margin-block-start: 0em;
  margin-block-start: 0em;
  margin-block-end: 0em;
  margin-inline-start: 0px;
  margin-inline-end: 0px;
}
</style>

