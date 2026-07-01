<template>
  <div class="order-list-container">
    <AppHeader :user="user" />

    <!-- 订单状态筛选标签 -->
    <div class="tabs-container">
      <div class="tabs-wrapper">
        <div 
          v-for="tab in tabs" 
          :key="tab.value"
          :class="['tab-item', { active: activeStatus === tab.value }]"
          @click="activeStatus = tab.value; getOrderList()"
        >
          {{ tab.label }}
        </div>
      </div>
    </div>

    <!-- 订单列表 -->
    <div class="orders-container">
      <div v-if="orderList && orderList.length > 0" class="orders-list">
        <div v-for="order in orderList" :key="order.orderId" class="order-card">
          <!-- 订单头部 -->
          <div class="order-header">
            <div class="order-id">
              <span class="label">订单编号：</span>
              <span class="value">{{order.orderId}}</span>
            </div>
            <div class="order-status" :class="getStatusClass(order.order.statusString)">
              {{order.order.statusString}}
            </div>
          </div>

          <!-- 订单商品列表 -->
          <div class="order-items">
            <div 
              v-for="(item, index) in order.orderDetails" 
              :key="index" 
              class="order-item"
            >
              <img :src="item.imageUrl" class="item-image" @click="toBookInfo(item.bookId)">
              <div class="item-info">
                <div class="item-name" @click="toBookInfo(item.bookId)">{{item.bookName}}</div>
                <div class="item-price">￥{{ $formatPrice(item.unitPrice) }}</div>
                <div class="item-quantity">数量：{{item.mount}}</div>
              </div>
              <div class="item-total">￥{{ $formatPrice(item.totalPrice) }}</div>
            </div>
          </div>

          <!-- 收货信息 -->
          <div class="shipping-info">
            <el-icon><Location /></el-icon>
            <span>{{order.orderShipping.receiverName}} {{order.orderShipping.receiverMobile}} {{order.orderShipping.receiverAddress}}</span>
          </div>

          <!-- 订单底部 -->
          <div class="order-footer">
            <div class="order-total">
              <span class="label">实付款：</span>
              <span class="total-price">￥{{ $formatPrice(order.order.payment) }}</span>
            </div>
            <div class="order-actions">
              <button 
                v-if="order.order.statusString=='待支付' || order.order.statusString=='待发货'"
                class="action-btn cancel-btn"
                @click="deleteOrder(order.orderId)"
              >
                取消订单
              </button>
              <button 
                v-if="order.order.statusString=='待支付'"
                class="action-btn pay-btn"
                @click="toPay(order.orderId)"
              >
                立即支付
              </button>
              <button 
                v-if="order.order.statusString=='待收货'"
                class="action-btn confirm-btn"
                @click="confirmReceipt(order.orderId)"
              >
                确认收货
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 空状态 -->
      <div v-else class="empty-state">
        <el-icon :size="64"><ShoppingBag /></el-icon>
        <p>暂无订单</p>
        <router-link :to="{path: 'bookIndex'}" class="go-shopping">去购物</router-link>
      </div>
    </div>
  </div>
</template>

<script>
import { ElMessage, ElMessageBox } from 'element-plus'
import { Location, ShoppingBag } from '@element-plus/icons-vue'
import storage from "@/libs/storage";
import AppHeader from './AppHeader.vue';

export default {
  name: "orderList",
  components: {
    AppHeader,
    Location,
    ShoppingBag
  },
  data() {
    return {
      bookIds: this.$route.query.bookIds,
      orderList: [],
      user: storage.get("user"),
      activeStatus: -1,
      tabs: [
        { label: '全部订单', value: -1 },
        { label: '待支付', value: 0 },
        { label: '待发货', value: 1 },
        { label: '待收货', value: 2 },
        { label: '已完成', value: 3 }
      ]
    };
  },
  created() {
    this.getOrderList();
  },
  methods: {
    formatPrice(value) {
      if (value === null || value === undefined) return '0.00';
      return Number(value).toFixed(2);
    },
    toBookInfo(bookId) {
      this.$router.push({
        path: "bookDetail",
        query: { bookId }
      });
    },
    toShoppingCart() {
      this.$router.push({ path: "shoppingCart" });
    },
    getOrderList() {
      const data = {
        userId: this.user ? this.user.userId : null,
        status: this.activeStatus
      };
      this.$axios
        .get("/api/user/orders", { params: data, withCredentials: true })
        .then(res => {
          const listData = res.data;
          if (Array.isArray(listData)) {
            this.orderList = listData.sort((a, b) => {
              const timeA = new Date(a.order.createTime).getTime();
              const timeB = new Date(b.order.createTime).getTime();
              return timeB - timeA;
            });
          } else if (listData && listData.data && Array.isArray(listData.data)) {
            this.orderList = listData.data.sort((a, b) => {
              const timeA = new Date(a.order.createTime).getTime();
              const timeB = new Date(b.order.createTime).getTime();
              return timeB - timeA;
            });
          } else {
            this.orderList = [];
          }
        }).catch(err => {
          console.error('获取订单列表失败:', err);
          this.orderList = [];
        });
    },
    toPay(orderId) {
      this.$router.push({
        path: "cartOrder",
        query: { orderId }
      });
    },
    deleteOrder(orderId) {
      ElMessageBox.confirm('确定要取消该订单吗？', '提示', {
        confirmButtonText: '确定取消',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        const data = { orderId };
        this.$axios
          .put(`/api/user/orders/${orderId}/cancel`, null, { withCredentials: true })
          .then(res => {
            if (res.data && res.data.code === 200) {
              ElMessage.success('订单取消成功');
              this.getOrderList();
            } else {
              ElMessage.error(res.data && res.data.message ? res.data.message : '取消订单失败');
            }
          }).catch(err => {
            console.error('取消订单失败:', err);
            ElMessage.error('取消订单失败，请稍后重试');
          });
      }).catch(() => {
        ElMessage.info('已取消操作');
      });
    },
    confirmReceipt(orderId) {
      ElMessageBox.confirm('确定已收到商品吗？', '提示', {
        confirmButtonText: '确认收货',
        cancelButtonText: '取消',
        type: 'success'
      }).then(() => {
        const data = { orderId };
        this.$axios
          .put(`/api/user/orders/${orderId}/confirm`, null, { withCredentials: true })
          .then(res => {
            if (res.data && res.data.code === 200) {
              ElMessage.success('确认收货成功');
              this.getOrderList();
            } else {
              ElMessage.error(res.data && res.data.message ? res.data.message : '确认收货失败');
            }
          }).catch(err => {
            console.error('确认收货失败:', err);
            ElMessage.error('确认收货失败，请稍后重试');
          });
      }).catch(() => {
        ElMessage.info('已取消操作');
      });
    },
    getStatusClass(status) {
      switch(status) {
        case '待支付': return 'status-pending';
        case '待发货': return 'status-processing';
        case '待收货': return 'status-shipping';
        case '已完成': return 'status-completed';
        default: return 'status-default';
      }
    }
  }
};
</script>

<style scoped>
.order-list-container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

/* 购物车按钮栏 */
.cart-bar {
  display: flex;
  justify-content: flex-end;
  padding: 15px 40px;
  background-color: #fff;
}

.cart-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background-color: #ff4d4f;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
}

.cart-btn:hover {
  background-color: #ff7875;
}

/* 分割线 */
.divider {
  height: 3px;
  background: linear-gradient(90deg, #ff2832, #ff4d4f);
}

/* 标签页容器 */
.tabs-container {
  background-color: #fff;
  padding: 15px 40px;
  border-bottom: 1px solid #eee;
}

.tabs-wrapper {
  display: flex;
  gap: 5px;
}

.tab-item {
  padding: 10px 25px;
  border-radius: 6px 6px 0 0;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s ease;
}

.tab-item:hover {
  background-color: #f5f5f5;
  color: #ff2832;
}

.tab-item.active {
  background-color: #ff2832;
  color: #fff;
}

/* 订单列表容器 */
.orders-container {
  padding: 20px 40px;
}

.orders-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* 订单卡片 */
.order-card {
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  overflow: hidden;
}

/* 订单头部 */
.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  border-bottom: 1px solid #f0f0f0;
}

.order-id .label {
  color: #999;
  font-size: 14px;
}

.order-id .value {
  color: #333;
  font-size: 14px;
  font-weight: 500;
}

.order-status {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
}

.status-pending {
  background-color: #fff7e6;
  color: #fa8c16;
}

.status-processing {
  background-color: #e6f7ff;
  color: #1890ff;
}

.status-shipping {
  background-color: #f6ffed;
  color: #52c41a;
}

.status-completed {
  background-color: #f5f5f5;
  color: #999;
}

/* 订单商品列表 */
.order-items {
  padding: 15px 20px;
}

.order-item {
  display: flex;
  align-items: center;
  padding: 15px 0;
  border-bottom: 1px dashed #f0f0f0;
}

.order-item:last-child {
  border-bottom: none;
}

.item-image {
  width: 80px;
  height: 100px;
  object-fit: cover;
  border-radius: 6px;
  cursor: pointer;
}

.item-info {
  flex: 1;
  margin-left: 15px;
}

.item-name {
  font-size: 14px;
  color: #333;
  cursor: pointer;
  margin-bottom: 8px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.item-name:hover {
  color: #ff2832;
}

.item-price {
  font-size: 13px;
  color: #ff4d4f;
  margin-bottom: 4px;
}

.item-quantity {
  font-size: 12px;
  color: #999;
}

.item-total {
  font-size: 14px;
  font-weight: bold;
  color: #ff4d4f;
}

/* 收货信息 */
.shipping-info {
  display: flex;
  align-items: center;
  padding: 12px 20px;
  background-color: #fafafa;
  font-size: 13px;
  color: #666;
}

.shipping-info i {
  margin-right: 8px;
  color: #ff2832;
}

/* 订单底部 */
.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  border-top: 1px solid #f0f0f0;
}

.order-total .label {
  font-size: 14px;
  color: #666;
}

.order-total .total-price {
  font-size: 18px;
  font-weight: bold;
  color: #ff4d4f;
}

.order-actions {
  display: flex;
  gap: 10px;
}

.action-btn {
  padding: 8px 20px;
  border-radius: 6px;
  font-size: 13px;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
}

.cancel-btn {
  background-color: #f5f5f5;
  color: #666;
}

.cancel-btn:hover {
  background-color: #e8e8e8;
}

.pay-btn {
  background-color: #ff4d4f;
  color: #fff;
}

.pay-btn:hover {
  background-color: #ff7875;
}

.confirm-btn {
  background-color: #52c41a;
  color: #fff;
}

.confirm-btn:hover {
  background-color: #73d13d;
}

/* 空状态 */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 0;
}

.empty-state i {
  font-size: 64px;
  color: #d9d9d9;
  margin-bottom: 20px;
}

.empty-state p {
  font-size: 16px;
  color: #999;
  margin-bottom: 20px;
}

.go-shopping {
  padding: 10px 30px;
  background-color: #ff2832;
  color: #fff;
  border-radius: 6px;
  font-size: 14px;
}

.go-shopping:hover {
  background-color: #ff4d4f;
}
</style>


