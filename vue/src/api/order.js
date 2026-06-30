import request from '@/utils/request'

/**
 * 订单列表查询
 * @param {Object} query - 查询参数
 * @returns {Promise} 请求响应
 */
export function getOrderList(query) {
  return request({
    url: '/admin/order/list',
    method: 'get',
    params: query
  })
}

/**
 * 根据ID获取订单详情
 * @param {number} id - 订单ID
 * @returns {Promise} 请求响应
 */
export function getOrderById(id) {
  return request({
    url: `/admin/order/${id}`,
    method: 'get'
  })
}

/**
 * 更新订单状态
 * @param {number} id - 订单ID
 * @param {number} status - 订单状态
 * @returns {Promise} 请求响应
 */
export function updateOrderStatus(id, status) {
  return request({
    url: `/admin/order/status`,
    method: 'put',
    data: {
      id,
      status
    }
  })
}