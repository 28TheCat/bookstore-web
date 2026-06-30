<template>
  <div style="width:100%;margin:0px">
    <el-row style="width:100%">
      <el-col :span="4"><div class="grid-content bg-purple"></div></el-col>
      <el-col :span="4"><div class="grid-content bg-purple-light"></div></el-col>
      <el-col :span="2"><div class="grid-content bg-purple"></div></el-col>
      <el-col :span="2"><div class="grid-content bg-purple-light"></div></el-col>
      <el-col :span="12">
        <div class="grid-content bg-purple">
          <router-link :to="{path: 'bookIndex'}" exact>
            <a title="回到首页">【回到首页】</a>
          </router-link>
          欢迎来到云香书屋&nbsp;&nbsp;&nbsp;
          <a v-if="!user" @click="handleLogin" style="color:#337ab7;cursor:pointer">请登录&nbsp;&nbsp;&nbsp;</a>
          <a @click="handleUserInfo" v-if="user" style="color:#337ab7;cursor:pointer">{{user.username}}&nbsp;&nbsp;&nbsp;</a>
          <a @click="handleRegister" style="color:#337ab7;cursor:pointer">免费注册</a>&nbsp;&nbsp;&nbsp;
          <a v-if="user" @click="handleLogout" style="color:#337ab7;cursor:pointer">注销</a>&nbsp;&nbsp;&nbsp;
          <a v-if="user" @click="handleOrderList" style="color:#337ab7;cursor:pointer">我的订单</a>&nbsp;&nbsp;&nbsp;
          <a v-if="user" @click="handleAdmin" style="color:#337ab7;cursor:pointer">进入后台管理页面</a>
        </div>
      </el-col>
    </el-row>

    <el-row style="width:100%">
      <el-col :span="4"><div class="grid-content"></div></el-col>
      <el-col :span="4">
        <div class="grid-content">
          <router-link :to="{path: 'bookIndex'}" exact>
            <img style="width:160px;height:80px;" src="@/assets/book1.jpg" title="回到首页">
          </router-link>
        </div>
      </el-col>
      <el-col :span="8"><div class="grid-content"></div></el-col>
      <el-col :span="8">
        <div class="grid-content" style="line-height:80px">
          <button type="button" @click="handleShoppingCart" style="background-color: #ff2832;border-color: #ff2832;margin-right:12px" class="btn btn-info">
            <span class="glyphicon glyphicon-shopping-cart"></span>
            我的购物车
          </button>
          <button v-if="user" type="button" @click="handleOrderList" style="background-color: #ff2832;border-color: #ff2832" class="btn btn-info">
            <span class="glyphicon glyphicon-shopping-cart"></span>
            我的订单
          </button>
        </div>
      </el-col>
    </el-row>

    <div style="height: 3px; background-color: #ff2832;"></div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import axios from 'axios'
import Storage from '../libs/storage.js'
import { delCookie } from '../util/index.js'
import { useUserStore } from '../stores/userStore.js'

const props = defineProps({
  user: {
    type: Object,
    default: null
  }
})

const router = useRouter()
const { logout: storeLogout } = useUserStore()

const handleLogin = () => {
  router.push('/login')
}

const handleUserInfo = () => {
  router.push('/userInfo')
}

const handleRegister = () => {
  router.push('/register')
}

const handleLogout = () => {
  axios.get('/user/logoutnew').then(res => {
    if (res.data === 'logoutnew') {
      Storage.remove('user')
      Storage.remove('sessionId')
      delCookie('userId')
      delCookie('uuid')
      delCookie('st')
      storeLogout()
      router.push('/login')
    }
  })
}

const handleOrderList = () => {
  router.push('/orderList')
}

const handleAdmin = () => {
  router.push('/admin')
}

const handleShoppingCart = () => {
  router.push('/shoppingCart')
}
</script>

<style scoped>
@import url('../assets/styles/cart-common.css');
</style>