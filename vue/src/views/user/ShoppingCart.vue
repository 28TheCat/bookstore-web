/* eslint-disable indent, no-tabs, arrow-spacing, comma-spacing, key-spacing, semi-spacing, no-multiple-empty-lines, no-trailing-spaces */
<template>
<div>
<AppHeader :user="user" />

<el-row style="width:100%">
  <el-col :span="24">
    <div class="grid-content">
        <div style="height:1px;background-color:#ffffff;margin-top:10px"></div>

        <!-- 收货人信息 -->
        <div class="receiver-info" style="width: 1050px; margin: 20px auto; padding: 15px 20px; border: 1px solid #ccc; border-radius: 8px; background-color: #fff;">
            <div style="display: flex; align-items: center;">
                <span style="font-size: 16px; font-weight: bold; color: #333; margin-right: 20px;">
                    <i class="el-icon-user"></i> 收货人信息
                </span>
                <span v-if="receiverInfo" style="display: flex; gap: 30px; flex-wrap: wrap;">
                    <span><span style="color: #666;">姓名：</span><span style="font-weight: 500;">{{ receiverInfo.nickname || receiverInfo.username }}</span></span>
                    <span><span style="color: #666;">电话：</span>{{ receiverInfo.phone || '未填写' }}</span>
                    <span><span style="color: #666;">地址：</span>{{ receiverInfo.location || '' }} {{ receiverInfo.detailAddress || '未填写' }}</span>
                    <span v-if="receiverInfo.zipCode"><span style="color: #666;">邮编：</span>{{ receiverInfo.zipCode }}</span>
                </span>
                <span v-else style="color: #999;">请登录后查看收货人信息</span>
            </div>
        </div>

        <CartItemsTable
          :cart-items="cartBooks.cartItems"
          :total="cartBooks.total"
          :selected-ids="checkData"
          :show-checkbox="true"
          :editable-quantity="true"
          :show-actions="true"
          :image-resolver="checkUrl"
          @toggle-all="handleToggleAll"
          @toggle-item="handleToggleItem"
          @click-book="toBookInfo"
          @update-buy-num="updateBuyNum"
          @delete-item="deleteCartItem"
        />
        <div class="account_div" style="text-align:center;">
            <div id="batch">
                <a @click="clearCartBooks(cartBooks)">清空购物车</a>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                <router-link :to="{path: 'bookIndex'}" exact>
                    继续购物
                </router-link>
            </div>
            <div id="shopping_total">
                <a @click="toCartOrder()" class="total_btn" style="color:#fff">下订单</a>
            </div>
        </div>
    </div>
  </el-col>
</el-row>
</div>
</template>

<script>
import storage from '@/libs/storage';
import {delCookie} from '@/util';
import AppHeader from './AppHeader.vue';
import CartItemsTable from './CartItemsTable.vue';

export default {
  components: {
    AppHeader,
    CartItemsTable
  },
  name: 'ShoppingCart',
  data () {
    return {
      bookIds: this.$route.query.bookIds,
      form: {
        name: "",
        password: ""
      },
      checkData: [],
      cartBooks: {
        cartItems: {},
        total: 0
      },
      user: storage.get("user"),
      receiverInfo: null
    }
  },
  created() {
    if (this.bookIds) {
      this.getOrderCart();
    } else {
      this.getCart();
    }
    // 获取收货人信息
    this.getReceiverInfo();
  },
  methods: {
    // 检测后端返回是否为登录页面或未授权响应（会话失效）
    isSessionExpiredResponse(resp) {
      try {
        if (!resp) return false;
        // axios 成功返回的 resp.data 可能是字符串（登录页 HTML）或对象 {code:401}
        const d = resp.data;
        if (!d) return false;
        if (typeof d === 'string') {
          const s = d.toLowerCase();
          if (s.indexOf('<html') >= 0 || s.indexOf('login') >= 0) return true;
        }
        if (typeof d === 'object') {
          if (d.code === 401) return true;
          if (d.message && d.message.indexOf('登录') >= 0) return true;
        }
      } catch (e) {
        // ignore
      }
      return false;
    },

    handleSessionExpired(msg) {
      // 防止重复跳转
      if (window.__relocatingToLogin) return;
      window.__relocatingToLogin = true;
      alert(msg || '登录状态已失效，请重新登录');
      setTimeout(() => {
        // 使用 replace 避免历史堆栈导致循环
        window.location.replace('/bookmall/page/login');
      }, 1500);
    },
    toUserInfo() {
      this.$router.push({
        path: "userInfo"
      });
    },
    toOrderList() {
      this.$router.push({
        path: "orderList"
      });
    },
    handleToggleAll(checked) {
      if (checked) {
        const selectedIds = [];
        for (let key in this.cartBooks.cartItems) {
          selectedIds.push(String(this.cartBooks.cartItems[key].bookInfo.bookId));
        }
        this.checkData = selectedIds;
      } else {
        this.checkData = [];
      }
    },
    handleToggleItem({ bookId, checked }) {
      const normalizedId = String(bookId);
      const index = this.checkData.findIndex(id => String(id) === normalizedId);
      if (checked && index === -1) {
        this.checkData.push(normalizedId);
      }
      if (!checked && index !== -1) {
        this.checkData.splice(index, 1);
      }
      this.checkOrNot(bookId);
    },
    checkOrNot(bookId){
        const data = {
            bookId: bookId
        };
        this.$axios.post("/cart/checkBook",data,{withCredentials : true}).then(res=>{
            if (this.isSessionExpiredResponse(res)) {
              this.handleSessionExpired('登录状态已失效，无法修改购物车');
              return;
            }
            this.cartBooks.total = res.data.data.total;
        }).catch(err => {
            if (err && err.response && err.response.status === 401) {
              this.handleSessionExpired('登录状态已失效，无法修改购物车');
            } else {
              console.error('更新购物车选中状态失败:', err);
            }
        });
    },
    toBookInfo(bookId) {
      this.$router.push({
        path: "bookDetail",
        query: {
          bookId: bookId
        }
      });
    },
    clearCartBooks(cart){
        this.$axios.get("/cart/clear",{withCredentials : true}).then(res=>{
            if (this.isSessionExpiredResponse(res)) {
              this.handleSessionExpired('登录状态已失效，无法清空购物车');
              return;
            }
            this.cartBooks = res.data;
            this.$message.success('购物车已清空');
        }).catch(err => {
            if (err && err.response && err.response.status === 401) {
              this.handleSessionExpired('登录状态已失效，无法清空购物车');
            } else {
              this.$message.error('清空购物车失败，请重试');
            }
        });
    },
    deleteCartItem(ob){
        this.$axios.get("/cart/deletion/"+ob.bookInfo.bookId,{withCredentials : true}).then(res=>{
            if (this.isSessionExpiredResponse(res)) {
              this.handleSessionExpired('登录状态已失效，无法删除购物车商品');
              return;
            }
            this.cartBooks = res.data;
            this.$message.success('商品已删除');
        }).catch(err => {
            if (err && err.response && err.response.status === 401) {
              this.handleSessionExpired('登录状态已失效，无法删除购物车商品');
            } else {
              this.$message.error('删除商品失败，请重试');
            }
        });
    },
    add(ob){
        const data = {
            bookId: ob.bookInfo.bookId,
            newNum: ob.buyNum + 1
        };
        this.$axios.post("/cart/buy/num/update",data,{withCredentials : true}).then(res=>{
            if (this.isSessionExpiredResponse(res)) {
              this.handleSessionExpired('登录状态已失效，无法修改购物车');
              return;
            }
            this.cartBooks = res.data;
        }).catch(err => {
            // 如果后端返回401会走这里，统一处理
            if (err && err.response && err.response.status === 401) {
              this.handleSessionExpired('登录状态已失效，无法修改购物车');
            }
        });
    },
    sub(ob) {
      if (ob.buyNum === 1) {
        return false;
      }
      const data = {
        bookId: ob.bookInfo.bookId,
        newNum: ob.buyNum - 1
      };
      this.$axios.post("/cart/buy/num/update", data, { withCredentials: true }).then(res => {
        if (this.isSessionExpiredResponse(res)) {
          this.handleSessionExpired('登录状态已失效，无法修改购物车');
          return;
        }
        this.cartBooks = res.data;
      }).catch(err => {
        if (err && err.response && err.response.status === 401) {
          this.handleSessionExpired('登录状态已失效，无法修改购物车');
        }
      });
    },
    updateBuyNum(key, newNum) {
      const ob = this.cartBooks.cartItems[key];
      if (!ob) return;
      if (newNum === ob.buyNum) {
        return;
      }
      if (newNum < 1) {
        return;
      }
      ob.buyNum = newNum;
      ob.subTotal = ob.bookInfo.price * newNum;
      this.cartBooks.total = this.calcTotal();
      const data = {
        bookId: ob.bookInfo.bookId,
        newNum: newNum
      };
      this.$axios.post("/cart/buy/num/update", data, { withCredentials: true }).then(res => {
        if (this.isSessionExpiredResponse(res)) {
          this.handleSessionExpired('登录状态已失效，无法修改购物车');
          return;
        }
        this.cartBooks = res.data;
      }).catch(err => {
        if (err && err.response && err.response.status === 401) {
          this.handleSessionExpired('登录状态已失效，无法修改购物车');
        }
      });
    },
    calcTotal() {
      let total = 0;
      for (let key in this.cartBooks.cartItems) {
        const item = this.cartBooks.cartItems[key];
        total += item.subTotal;
      }
      return total;
    },
    toShoppingCart() {
      this.$router.push({
        path: "shoppingCart"
      });
    },
    toAdmin() {
      this.$router.push('/admin');
    },
    logout() {
      this.$axios.get("/user/logoutnew").then(res => {
        if (res.data == "logoutnew") {
          storage.set("user", "");
          delCookie('userId');
          delCookie('uuid');
          delCookie('st');
          this.$router.push({
            path: "/"
          });
        }
      });
    },
    getHref(book) {
      return "/book/info/" + book.bookId;
    },
    toLogin() {
      this.$router.push({
        path: "login"
      });
    },
    toRegister() {
      this.$router.push({
        path: "register"
      });
    },
    toCartOrder() {
      this.$router.push({
        path: 'cartOrder',
        query: {
          bookIds: this.checkData.join(",")
        }
      });
    },
    checkUrl (url) {
      if (url === undefined || url === null) {
        return ''
      }
      if (url.indexOf('http') >= 0) {
        return url
      } else if (url.indexOf('upload') >= 0) {
        return 'http://localhost:8081/' + url
      } else {
        return url
      }
    },
    getCart() {
      console.log("开始获取购物车数据...");
      this.$axios.get("/cart/getCart", { withCredentials: true }).then(res => {
        console.log("购物车数据:", res.data);
        if (this.isSessionExpiredResponse(res)) {
          this.handleSessionExpired('登录状态已失效，请重新登录');
          return;
        }
        this.cartBooks = res.data || { cartItems: {}, total: 0 };
        this.checkData = [];
        for (let bookId in this.cartBooks.cartItems) {
          this.checkData.push(bookId);
        }
        console.log("购物车商品:", this.cartBooks);
      }).catch(e => {
        console.error("获取购物车失败:", e);
      });
    },
    getReceiverInfo() {
      console.log("开始获取收货人信息...");
      this.$axios.get("/user/getCurrentUser", { withCredentials: true }).then(res => {
        console.log("收货人信息:", res.data);
        if (res.data && res.data.code === 200) {
          this.receiverInfo = res.data.data;
        } else {
          console.log("获取收货人信息失败或用户未登录");
        }
      }).catch(e => {
        console.error("获取收货人信息失败:", e);
        if (e && e.response && e.response.status === 401) {
          this.handleSessionExpired('登录状态已失效，请重新登录');
        }
      });
    },
    getOrderCart() {
      const data = {
        bookIds: this.bookIds.split(",")
      };
      this.$axios
        .post("/cart/orderCart", data, { withCredentials: true })
        .then(res => {
          if (this.isSessionExpiredResponse(res)) {
            this.handleSessionExpired('登录状态已失效，请重新登录');
            return;
          }
          this.cartBooks = res.data.data;
        }).catch(err => {
          if (err && err.response && err.response.status === 401) {
            this.handleSessionExpired('登录状态已失效，请重新登录');
          }
        });
    },
    toPay() {
      if (this.user == null) {
        this.toLogin();
        return;
      }

      // 先创建订单
      const createOrderData = {
        express: "标准快递",
        payMethod: 1,
        status: 0
      };

      this.$confirm("确认下单", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        // 用户确认 → 创建订单
        this.$axios.post("/order/createOrder", createOrderData, { withCredentials: true }).then(res => {
          if (this.isSessionExpiredResponse(res)) {
            this.handleSessionExpired('登录状态已失效，无法创建订单');
            return;
          }

          // 检查 BSResult 响应
          if (res.data && res.data.code === 200 && res.data.data) {
            this.$message.success('订单创建成功');

            // 订单创建成功后，进行支付
            // 注意：res.data.data 是一个 order 对象，需要获取 orderId
            const orderId = res.data.data.orderId || res.data.data;
            const payOrderData = {
              orderId: orderId,
              paymentType: 1
            };

            this.$confirm("订单已创建，现在进行支付？", "提示", {
              confirmButtonText: "立即支付",
              cancelButtonText: "稍后支付",
              type: "warning"
            }).then(() => {
              // 用户确认支付
              this.$axios.post("/order/payOrder", payOrderData, { withCredentials: true }).then(payRes => {
                if (this.isSessionExpiredResponse(payRes)) {
                  this.handleSessionExpired('登录状态已失效，无法支付');
                  return;
                }

                if (payRes.data && payRes.data.code === 200) {
                  this.$message.success('支付成功');
                  setTimeout(() => {
                    this.$router.push({
                      path: "orderList"
                    });
                  }, 1500);
                } else {
                  console.warn('payOrder unexpected response:', payRes);
                  this.$message.error('支付失败，请稍后重试');
                }
              }).catch(err => {
                if (err && err.response && err.response.status === 401) {
                  this.handleSessionExpired('登录状态已失效，无法支付');
                  return;
                }
                console.error('支付错误:', err);
                this.$message.error('支付时发生错误，请稍后重试');
              });
            }).catch(() => {
              // 用户选择稍后支付
              this.$message.info('订单已保存，您可以稍后在订单列表中进行支付');
              setTimeout(() => {
                this.$router.push({
                  path: "orderList"
                });
              }, 1500);
            });
          } else {
            console.warn('createOrder unexpected response:', res);
            const errMsg = res.data && res.data.msg ? res.data.msg : '创建订单失败，请稍后重试';
            this.$message.error(errMsg);
          }
        }).catch(err => {
          if (err && err.response && err.response.status === 401) {
            this.handleSessionExpired('登录状态已失效，无法创建订单');
            return;
          }
          console.error('创建订单错误:', err);
          this.$message.error('创建订单时发生错误，请稍后重试');
        });
      }).catch(() => {
        // 用户取消
        this.$message.info('已取消下单');
      });
    }
  }
}
</script>

<style scoped>
@import url('../assets/styles/cart-common.css');

/* ShoppingCart specific styles */
.el-input-number {
  vertical-align: middle;
}
.el-input-number .el-input__wrapper {
  padding: 0 5px;
}
.el-input-number--small .el-input__wrapper {
  box-sizing: border-box;
}
.el-input-number .el-input {
  display: inline-flex;
  align-items: center;
}
.el-input-number .el-input__inner {
  text-align: center;
  vertical-align: middle;
}
</style>


