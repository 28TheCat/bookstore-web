// 登录相关API
import request from '@/utils/request'

// 用户登录
export function userLogin(data) {
  return request({
    url: '/user/auth/login',
    method: 'post',
    data
  })
}

// 管理员登录
export function adminLogin(data) {
  return request({
    url: '/admin/auth/login',
    method: 'post',
    data
  })
}

// 退出登录
export function logout() {
  return request({
    url: '/user/auth/logout',
    method: 'post'
  })
}
