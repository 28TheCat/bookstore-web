/* eslint-disable indent, no-tabs, arrow-spacing, comma-spacing, key-spacing, semi-spacing, no-multiple-empty-lines, no-trailing-spaces */
<template>
  <div>
    <AppHeader :user="user" />

    <el-row style="width:100%">
      <el-col :span="24">
        <div class="grid-content">
          <div style="height:1px;background-color:#ffffff;margin-top:10px"></div>
          <CartItemsTable
            :cart-items="cartBooks.cartItems"
            :total="cartBooks.total"
            :editable-quantity="false"
            :show-checkbox="false"
            :show-actions="false"
            :image-resolver="checkUrl"
            @click-book="toBookInfo"
          />
          <!-- 支付方式选择 -->
          <div class="pay-method-div">
            <span class="pay-label">支付方式�?/span>
            <div class="pay-methods">
              <label 
                v-for="method in payMethods" 
                :key="method.value"
                :class="['pay-radio', { active: selectedPayMethod === method.value }]"
              >
                <input type="radio" :value="method.value" v-model="selectedPayMethod">
                <img :src="method.icon" :alt="method.label" class="pay-icon">
              </label>
            </div>
          </div>

          <div class="account_div" style="text-align:center;">
            <div id="batch">
              <router-link :to="{ path: 'bookIndex' }" exact>
                继续购物
              </router-link>
            </div>
            <div id="shopping_total">
              <span class="total-price-text">应付金额�?span class="red">￥{{ $formatPrice(cartBooks.total) }}</span></span>
              <a @click="toPay()" class="total_btn" style="color:#fff">去支�?/a>
            </div>
          </div>
        </div>
        </el-col>
    </el-row>
      </div>
</template>

<script>
import storage from "@/libs/storage";
import { delCookie } from '@/util';
import WechatPayIcon from '@/assets/wechat_pay-logo_brandlogos.net_3mmfw.png';
import AlipayIcon from '@/assets/alipay_chinese-logo_brandlogos.net_2gxl6.png';
import UnionpayIcon from '@/assets/unionpay-logo.png';
import AppHeader from './AppHeader.vue';
import CartItemsTable from './CartItemsTable.vue';

export default {
  components: {
    AppHeader,
    CartItemsTable
  },
  name: "CartOrder",
  data() {
    return {
      bookIds: this.$route.query.bookIds,
      orderId: this.$route.query.orderId,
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
      payMethods: [
        { value: 1, label: '微信支付', icon: WechatPayIcon },
        { value: 2, label: '支付�?, icon: AlipayIcon },
        { value: 3, label: '银联支付', icon: UnionpayIcon }
      ],
      selectedPayMethod: 1
    };
  },
  created() {
    this.getOrderCart();
  },
  methods: {
    // �?ShoppingCart：检测后端返回是否为登录页面或未授权响应（会话失效）
    isSessionExpiredResponse(resp) {
      try {
        if (!resp) return false;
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
      } catch (e) {}
      return false;
    },

    handleSessionExpired(msg) {
      if (window.__relocatingToLogin) return;
      window.__relocatingToLogin = true;
      alert(msg || '登录状态已失效，请重新登录');
      setTimeout(() => {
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
    toBookInfo(bookId) {
      this.$router.push({
        path: "bookDetail",
        query: {
          bookId
        }
      });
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
      this.$axios.get("/api/user/auth/logout").then(res => {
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
    getOrderCart() {
      const data = {
        bookIds: this.bookIds.split(",")
      };
      this.$axios
        .get("/api/user/cart", { params: data, withCredentials: true })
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

      // 如果已有orderId，说明是从订单列表来的，直接支付
      if (this.orderId) {
        this.doPay(this.orderId);
        return;
      }

      // 从购物车下单：先创建订单再支�?
      const createOrderData = {
        express: "标准快�?,
        payMethod: this.selectedPayMethod,
        status: 0
      };

      this.$confirm("确认下单", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          this.$axios
            .post("/api/user/orders", createOrderData, { withCredentials: true })
            .then(res => {
              if (this.isSessionExpiredResponse(res)) {
                this.handleSessionExpired('登录状态已失效，无法创建订�?);
                return;
              }
              
              if (res.data && res.data.code === 200 && res.data.data) {
                this.$message.success('订单创建成功');
                
                const orderId = res.data.data.orderId || res.data.data;
                this.doPay(orderId);
              } else {
                console.warn('createOrder unexpected response:', res);
                const errMsg = res.data && res.data.msg ? res.data.msg : '创建订单失败，请稍后重试';
                this.$message.error(errMsg);
              }
            })
            .catch(err => {
              if (err && err.response && err.response.status === 401) {
                this.handleSessionExpired('登录状态已失效，无法创建订�?);
                return;
              }
              console.error('创建订单错误:', err);
              this.$message.error('创建订单时发生错误，请稍后重�?);
            });
        })
        .catch(() => {
          this.$message.info('已取消下�?);
        });
    },
    doPay(orderId) {
      const payOrderData = {
        orderId,
        paymentType: this.selectedPayMethod
      };

      this.$confirm("确认支付", "提示", {
        confirmButtonText: "立即支付",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          this.$axios
            .put(`/api/user/orders/${orderId}/pay`, payOrderData, { withCredentials: true })
            .then(payRes => {
              if (this.isSessionExpiredResponse(payRes)) {
                this.handleSessionExpired('登录状态已失效，无法支�?);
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
                const errMsg = payRes.data && payRes.data.msg ? payRes.data.msg : '支付失败，请稍后重试';
                this.$message.error(errMsg);
              }
            })
            .catch(err => {
              if (err && err.response && err.response.status === 401) {
                this.handleSessionExpired('登录状态已失效，无法支�?);
                return;
              }
              console.error('支付错误:', err);
              this.$message.error('支付时发生错误，请稍后重�?);
            });
        })
        .catch(() => {
          this.$message.info('已取消支�?);
        });
    },
    checkUrl(url) {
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
    }
  }
};
</script>

<style scoped>
@import url('@/assets/css/cart-common.css');

/* CartOrder specific styles - payment methods */
.pay-method-div {
  width: 1050px;
  margin: 20px auto;
  padding: 15px 20px;
  background-color: #fff;
  border: 1px solid #ccc;
}

.pay-label {
  font-size: 14px;
  color: #333;
  margin-right: 15px;
}

.pay-methods {
  display: inline-block;
}

.pay-radio {
  display: inline-block;
  margin-right: 25px;
  cursor: pointer;
  padding: 8px 16px;
  border: 1px solid #ddd;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.pay-radio:hover {
  border-color: #FF2832;
}

.pay-radio.active {
  background-color: #fff0f0;
  border-color: #FF2832;
  color: #FF2832;
}

.pay-radio input[type="radio"] {
  margin-right: 8px;
  vertical-align: middle;
}

.pay-radio span {
  font-size: 14px;
  vertical-align: middle;
}

.pay-icon {
  width: 80px;
  height: 30px;
  vertical-align: middle;
  object-fit: contain;
  transition: all 0.2s ease;
}

.pay-radio:hover .pay-icon {
  opacity: 0.8;
}

.total-price-text {
  font-size: 16px;
  color: #333;
  margin-right: 20px;
  vertical-align: middle;
}
</style>


