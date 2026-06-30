import request from '@/utils/request'

/**
 * 用户列表查询
 * @param {Object} query - 查询参数
 * @returns {Promise} 请求响应
 */
export function getUserList(query) {
  return request({
    url: '/admin/user/list',
    method: 'get',
    params: query
  })
}

/**
 * 根据ID获取用户信息
 * @param {number} id - 用户ID
 * @returns {Promise} 请求响应
 */
export function getUserById(id) {
  return request({
    url: `/admin/user/${id}`,
    method: 'get'
  })
}

/**
 * 更新用户信息
 * @param {number} id - 用户ID
 * @param {Object} data - 用户数据
 * @returns {Promise} 请求响应
 */
export function updateUser(id, data) {
  return request({
    url: `/admin/user/${id}`,
    method: 'put',
    data
  })
}

/**
 * 用户注册
 * @param {Object} data - 用户注册数据
 * @returns {Promise} 请求响应
 */
export function register(data) {
  return request({
    url: '/user/register',
    method: 'post',
    data
  })
}

/**
 * 检查用户名是否存在
 * @param {string} username - 用户名
 * @returns {Promise} 请求响应
 */
export function checkUserExist(username) {
  return request({
    url: '/user/checkUserExist',
    method: 'get',
    params: { username }
  })
}