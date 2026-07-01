// 管理员用户相关API
import { request } from '@/api/request'

// 获取用户列表
export function getUserList(params) {
  return request.get('/admin/users', params)
}

// 添加用户
export function addUser(data) {
  return request.post('/admin/users', data)
}

// 更新用户
export function updateUser(id, data) {
  return request.put(`/admin/users/${id}`, data)
}

// 删除用户
export function deleteUser(id) {
  return request.delete(`/admin/users/${id}`)
}