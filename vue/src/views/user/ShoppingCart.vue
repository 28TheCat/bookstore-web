/* eslint-disable indent, no-tabs, arrow-spacing, comma-spacing, key-spacing, semi-spacing, no-multiple-empty-lines, no-trailing-spaces */
<template>
<div>
<AppHeader :user="user" />

<el-row style="width:100%">
  <el-col :span="24">
    <div class="grid-content">
        <div style="height:1px;background-color:#ffffff;margin-top:10px"></div>

        <!-- 鏀惰揣浜轰俊鎭?-->
        <div class="receiver-info" style="width: 1050px; margin: 20px auto; padding: 15px 20px; border: 1px solid #ccc; border-radius: 8px; background-color: #fff;">
            <div style="display: flex; align-items: center;">
                <span style="font-size: 16px; font-weight: bold; color: #333; margin-right: 20px;">
                    <i class="el-icon-user"></i> 鏀惰揣浜轰俊鎭?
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
                    缁х画璐墿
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
    // 鑾峰彇鏀惰揣浜轰俊鎭?
    this.getReceiverInfo();
  },
  methods: {
    // 妫€娴嬪悗绔繑鍥炴槸鍚︿负鐧诲綍椤甸潰鎴栨湭鎺堟潈鍝嶅簲锛堜細璇濆け鏁堬級
    isSessionExpiredResponse(resp) {
      try {
        if (!resp) return false;
        // axios 鎴愬姛杩斿洖鐨?resp.data 鍙兘鏄瓧绗︿覆锛堢櫥褰曢〉 HTML锛夋垨瀵硅薄 {code:401}
        const d = resp.data;
        if (!d) return false;
        if (typeof d === 'string') {
          const s = d.toLowerCase();
          if (s.indexOf('<html') >= 0 || s.indexOf('login') >= 0) return true;
        }
        if (typeof d === 'object') {
          if (d.code === 401) return true;
          if (d.message && d.message.indexOf('鐧诲綍') >= 0) return true;
        }
      } catch (e) {
        // ignore
      }
      return false;
    },

    handleSessionExpired(msg) {
      // 闃叉閲嶅璺宠浆
      if (window.__relocatingToLogin) return;
      window.__relocatingToLogin = true;
      alert(msg || '鐧诲綍鐘舵€佸凡澶辨晥锛岃閲嶆柊鐧诲綍');
      setTimeout(() => {
        // 浣跨敤 replace 閬垮厤鍘嗗彶鍫嗘爤瀵艰嚧寰幆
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
        this.$axios.get("/api/user/cart",{params: data, withCredentials : true}).then(res=>{
            if (this.isSessionExpiredResponse(res)) {
              this.handleSessionExpired('鐧诲綍鐘舵€佸凡澶辨晥锛屾棤娉曚慨鏀硅喘鐗╄溅');
              return;
            }
            this.cartBooks.total = res.data.data.total;
        }).catch(err => {
            if (err && err.response && err.response.status === 401) {
              this.handleSessionExpired('鐧诲綍鐘舵€佸凡澶辨晥锛屾棤娉曚慨鏀硅喘鐗╄溅');
            } else {
              console.error('鏇存柊璐墿杞﹂€変腑鐘舵€佸け璐?', err);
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
        this.$axios.delete("/api/user/cart/batch",{data: this.checkData, withCredentials : true}).then(res=>{
            if (this.isSessionExpiredResponse(res)) {
              this.handleSessionExpired('鐧诲綍鐘舵€佸凡澶辨晥锛屾棤娉曟竻绌鸿喘鐗╄溅');
              return;
            }
            this.cartBooks = res.data;
            this.$message.success('璐墿杞﹀凡娓呯┖');
        }).catch(err => {
            if (err && err.response && err.response.status === 401) {
              this.handleSessionExpired('鐧诲綍鐘舵€佸凡澶辨晥锛屾棤娉曟竻绌鸿喘鐗╄溅');
            } else {
              this.$message.error('清空购物车失败，请重试');
            }
        });
    },
    deleteCartItem(ob){
        this.$axios.delete("/api/user/cart/"+(ob.id || ob.bookInfo.bookId),{withCredentials : true}).then(res=>{
            if (this.isSessionExpiredResponse(res)) {
              this.handleSessionExpired('鐧诲綍鐘舵€佸凡澶辨晥锛屾棤娉曞垹闄よ喘鐗╄溅鍟嗗搧');
              return;
            }
            this.cartBooks = res.data;
            this.$message.success('商品已删除');
        }).catch(err => {
            if (err && err.response && err.response.status === 401) {
              this.handleSessionExpired('鐧诲綍鐘舵€佸凡澶辨晥锛屾棤娉曞垹闄よ喘鐗╄溅鍟嗗搧');
            } else {
              this.$message.error('鍒犻櫎鍟嗗搧澶辫触锛岃閲嶈瘯');
            }
        });
    },
    add(ob){
        const data = {
            bookId: ob.bookInfo.bookId,
            newNum: ob.buyNum + 1
        };
        this.$axios.put("/api/user/cart/"+data.bookId,null,{params: { num: data.newNum }, withCredentials : true}).then(res=>{
            if (this.isSessionExpiredResponse(res)) {
              this.handleSessionExpired('鐧诲綍鐘舵€佸凡澶辨晥锛屾棤娉曚慨鏀硅喘鐗╄溅');
              return;
            }
            this.cartBooks = res.data;
        }).catch(err => {
            // 濡傛灉鍚庣杩斿洖401浼氳蛋杩欓噷锛岀粺涓€澶勭悊
            if (err && err.response && err.response.status === 401) {
              this.handleSessionExpired('鐧诲綍鐘舵€佸凡澶辨晥锛屾棤娉曚慨鏀硅喘鐗╄溅');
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
      this.$axios.put("/api/user/cart/"+data.bookId, null, { params: { num: data.newNum }, withCredentials: true }).then(res => {
        if (this.isSessionExpiredResponse(res)) {
          this.handleSessionExpired('鐧诲綍鐘舵€佸凡澶辨晥锛屾棤娉曚慨鏀硅喘鐗╄溅');
          return;
        }
        this.cartBooks = res.data;
      }).catch(err => {
        if (err && err.response && err.response.status === 401) {
          this.handleSessionExpired('鐧诲綍鐘舵€佸凡澶辨晥锛屾棤娉曚慨鏀硅喘鐗╄溅');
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
      this.$axios.put("/api/user/cart/"+data.bookId, null, { params: { num: data.newNum }, withCredentials: true }).then(res => {
        if (this.isSessionExpiredResponse(res)) {
          this.handleSessionExpired('鐧诲綍鐘舵€佸凡澶辨晥锛屾棤娉曚慨鏀硅喘鐗╄溅');
          return;
        }
        this.cartBooks = res.data;
      }).catch(err => {
        if (err && err.response && err.response.status === 401) {
          this.handleSessionExpired('鐧诲綍鐘舵€佸凡澶辨晥锛屾棤娉曚慨鏀硅喘鐗╄溅');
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
      console.log("寮€濮嬭幏鍙栬喘鐗╄溅鏁版嵁...");
      this.$axios.get("/api/user/cart", { withCredentials: true }).then(res => {
        console.log("璐墿杞︽暟鎹?", res.data);
        if (this.isSessionExpiredResponse(res)) {
          this.handleSessionExpired('鐧诲綍鐘舵€佸凡澶辨晥锛岃閲嶆柊鐧诲綍');
          return;
        }
        this.cartBooks = res.data || { cartItems: {}, total: 0 };
        this.checkData = [];
        for (let bookId in this.cartBooks.cartItems) {
          this.checkData.push(bookId);
        }
        console.log("璐墿杞﹀晢鍝?", this.cartBooks);
      }).catch(e => {
        console.error("鑾峰彇璐墿杞﹀け璐?", e);
      });
    },
    getReceiverInfo() {
      console.log("寮€濮嬭幏鍙栨敹璐т汉淇℃伅...");
      this.$axios.get("/api/user/profile", { withCredentials: true }).then(res => {
        console.log("鏀惰揣浜轰俊鎭?", res.data);
        if (res.data && res.data.code === 200) {
          this.receiverInfo = res.data.data;
        } else {
          console.log("获取收货人信息失败或用户未登录");
        }
      }).catch(e => {
        console.error("鑾峰彇鏀惰揣浜轰俊鎭け璐?", e);
        if (e && e.response && e.response.status === 401) {
          this.handleSessionExpired('鐧诲綍鐘舵€佸凡澶辨晥锛岃閲嶆柊鐧诲綍');
        }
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
            this.handleSessionExpired('鐧诲綍鐘舵€佸凡澶辨晥锛岃閲嶆柊鐧诲綍');
            return;
          }
          this.cartBooks = res.data.data;
        }).catch(err => {
          if (err && err.response && err.response.status === 401) {
            this.handleSessionExpired('鐧诲綍鐘舵€佸凡澶辨晥锛岃閲嶆柊鐧诲綍');
          }
        });
    },
    toPay() {
      if (this.user == null) {
        this.toLogin();
        return;
      }

      // 鍏堝垱寤鸿鍗?
      const createOrderData = {
        express: "标准快递",
        payMethod: 1,
        status: 0
      };

      this.$confirm("纭涓嬪崟", "鎻愮ず", {
        confirmButtonText: "纭畾",
        cancelButtonText: "鍙栨秷",
        type: "warning"
      }).then(() => {
        // 鐢ㄦ埛纭 鈫?鍒涘缓璁㈠崟
        this.$axios.post("/api/user/orders", createOrderData, { withCredentials: true }).then(res => {
          if (this.isSessionExpiredResponse(res)) {
              this.handleSessionExpired('登录状态已失效，无法创建订单');
            return;
          }

          // 妫€鏌?BSResult 鍝嶅簲
          if (res.data && res.data.code === 200 && res.data.data) {
            this.$message.success('璁㈠崟鍒涘缓鎴愬姛');

            // 璁㈠崟鍒涘缓鎴愬姛鍚庯紝杩涜鏀粯
            // 娉ㄦ剰锛歳es.data.data 鏄竴涓?order 瀵硅薄锛岄渶瑕佽幏鍙?orderId
            const orderId = res.data.data.orderId || res.data.data;
            const payOrderData = {
              orderId: orderId,
              paymentType: 1
            };

            this.$confirm("订单已创建，现在进行支付？", "提示", {
              confirmButtonText: "绔嬪嵆鏀粯",
              cancelButtonText: "绋嶅悗鏀粯",
              type: "warning"
            }).then(() => {
              // 鐢ㄦ埛纭鏀粯
              this.$axios.put(`/api/user/orders/${orderId}/pay`, payOrderData, { withCredentials: true }).then(payRes => {
                if (this.isSessionExpiredResponse(payRes)) {
                  this.handleSessionExpired('登录状态已失效，无法支付');
                  return;
                }

                if (payRes.data && payRes.data.code === 200) {
                  this.$message.success('鏀粯鎴愬姛');
                  setTimeout(() => {
                    this.$router.push({
                      path: "orderList"
                    });
                  }, 1500);
                } else {
                  console.warn('payOrder unexpected response:', payRes);
                  this.$message.error('鏀粯澶辫触锛岃绋嶅悗閲嶈瘯');
                }
              }).catch(err => {
                if (err && err.response && err.response.status === 401) {
                  this.handleSessionExpired('登录状态已失效，无法支付');
                  return;
                }
                console.error('鏀粯閿欒:', err);
                this.$message.error('支付时发生错误，请稍后重试');
              });
            }).catch(() => {
              // 鐢ㄦ埛閫夋嫨绋嶅悗鏀粯
              this.$message.info('订单已保存，您可以稍后在订单列表中进行支付');
              setTimeout(() => {
                this.$router.push({
                  path: "orderList"
                });
              }, 1500);
            });
          } else {
            console.warn('createOrder unexpected response:', res);
            const errMsg = res.data && res.data.msg ? res.data.msg : '鍒涘缓璁㈠崟澶辫触锛岃绋嶅悗閲嶈瘯';
            this.$message.error(errMsg);
          }
        }).catch(err => {
          if (err && err.response && err.response.status === 401) {
            this.handleSessionExpired('登录状态已失效，无法创建订单');
            return;
          }
          console.error('鍒涘缓璁㈠崟閿欒:', err);
          this.$message.error('创建订单时发生错误，请稍后重试');
        });
      }).catch(() => {
        // 鐢ㄦ埛鍙栨秷
        this.$message.info('已取消下单');
      });
    }
  }
}
</script>

<style scoped>
@import url('@/assets/css/cart-common.css');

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


