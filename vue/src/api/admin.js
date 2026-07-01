import request from '@/utils/request'

/**
 * 管理员登录
 * @param {string} username - 用户名
 * @param {string} password - 密码
 * @returns {Promise} 请求响应
 */
export function adminLogin(username, password) {
  return request({
    url: '/admin/auth/login',
    method: 'post',
    data: {
      username,
      password
    }
  })
}

/**
 * 管理员登出
 * @returns {Promise} 请求响应
 */
export function adminLogout() {
  return request({
    url: '/admin/auth/logout',
    method: 'post'
  })
}

/**
 * 获取管理员信息
 * @returns {Promise} 请求响应
 */
export function getAdminInfo() {
  return request({
    url: '/admin/admins/info',
    method: 'get'
  })
}

/**
 * 根据ID获取管理员用户信息
 * @param {number} id - 管理员用户ID
 * @returns {Promise} 请求响应
 */
export function getAdminUserById(id) {
  return request({
    url: `/admin/admins/${id}`,
    method: 'get'
  })
}
