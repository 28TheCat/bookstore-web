// 管理员角色相关API
import { request } from '@/api/request'

// 获取角色列表
export function getRoleList(params) {
  return request.get('/admin/roles', params)
}

// 添加角色
export function addRole(data) {
  return request.post('/admin/roles', data)
}

// 更新角色
export function updateRole(id, data) {
  return request.put(`/admin/roles/${id}`, data)
}

// 删除角色
export function deleteRole(id) {
  return request.delete(`/admin/roles/${id}`)
}