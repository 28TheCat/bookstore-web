// 用户中心相关API
import { request } from '@/api/request'

// 获取用户信息
export function getUserInfo() {
  return request.get('/user/profile')
}

// 更新用户信息
export function updateUserInfo(data) {
  return request.put('/user/profile', data)
}
