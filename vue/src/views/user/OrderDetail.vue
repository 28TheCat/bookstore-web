<template>
  <div style="padding: 20px;">
    <el-card>
      <template #header>
      <div class="clearfix">
        <span>订单详情</span>
        <el-button style="float: right;" size="small" @click="toOrderList">返回订单列表</el-button>
      </div>
      </template>

      <div v-if="loading">加载中...</div>
      <div v-else-if="!orderDetail || !orderDetail.order">未找到订单信息</div>
      <div v-else>
        <p><b>订单号：</b>{{ orderDetail.order.orderId }}</p>
        <p><b>状态：</b>{{ orderDetail.order.statusString }}</p>
        <p><b>金额：</b>￥{{ $formatPrice(orderDetail.order.payment) }}</p>
        <p><b>收货地址：</b>{{ orderDetail.orderShipping && orderDetail.orderShipping.receiverAddress }}</p>

        <el-divider></el-divider>
        <h4>商品清单</h4>
        <el-table :data="orderDetail.orderDetails || []" border>
          <el-table-column prop="bookName" label="商品" />
          <el-table-column prop="mount" label="数量" width="100" />
          <el-table-column prop="unitPrice" label="单价" width="120" />
          <el-table-column prop="totalPrice" label="小计" width="140" />
        </el-table>

        <div style="margin-top: 16px;">
          <el-button v-if="orderDetail.order.statusString === '待支付'" type="primary" @click="payOrder">立即支付</el-button>
          <el-button v-if="orderDetail.order.statusString === '待支付' || orderDetail.order.statusString === '待发货'" type="danger" @click="cancelOrder">取消订单</el-button>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script>
import { ElMessage } from 'element-plus'

export default {
  name: 'OrderDetail',
  data() {
    return {
      orderId: this.$route.query.orderId,
      orderDetail: null,
      loading: false
    }
  },
  created() {
    this.loadOrderDetail()
  },
  methods: {
    loadOrderDetail() {
      if (!this.orderId) {
        ElMessage.error('缺少订单号')
        return
      }
      this.loading = true
      this.$axios
        .get(`/order/detail/${this.orderId}`, { withCredentials: true })
        .then(res => {
          this.orderDetail = res.data
        })
        .catch(() => {
          ElMessage.error('加载订单详情失败')
        })
        .finally(() => {
          this.loading = false
        })
    },
    payOrder() {
      this.$axios
        .post('/order/payOrder', {
          orderId: this.orderId,
          paymentType: 1
        }, { withCredentials: true })
        .then(res => {
          const result = res.data
          if (!result || result.code !== 200) {
            ElMessage.error((result && result.message) || '支付失败')
            return
          }
          ElMessage.success('支付成功')
          this.loadOrderDetail()
        })
        .catch(() => {
          ElMessage.error('支付失败')
        })
    },
    cancelOrder() {
      this.$axios
        .post('/order/cancel', {
          orderId: this.orderId
        }, { withCredentials: true })
        .then(res => {
          const result = res.data
          if (!result || result.code !== 200) {
            ElMessage.error((result && result.message) || '取消失败')
            return
          }
          ElMessage.success('订单已取消')
          this.loadOrderDetail()
        })
        .catch(() => {
          ElMessage.error('取消失败')
        })
    },
    toOrderList() {
      this.$router.push({ path: 'orderList' })
    }
  }
}
</script>

