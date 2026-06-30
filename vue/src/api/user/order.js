// 用户订单相关API
import request from '@/utils/request'

// 获取订单列表
export function getOrderList(params) {
  return request({
    url: '/user/orders',
    method: 'get',
    params
  })
}

// 获取订单详情
export function getOrderDetail(id) {
  return request({
    url: `/user/orders/${id}`,
    method: 'get'
  })
}

// 创建订单
export function createOrder(data) {
  return request({
    url: '/user/orders',
    method: 'post',
    data
  })
}