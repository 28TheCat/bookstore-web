// 管理员角色相关API
import request from '@/utils/request'

// 获取角色列表
export function getRoleList(params) {
  return request({
    url: '/admin/roles',
    method: 'get',
    params
  })
}

// 添加角色
export function addRole(data) {
  return request({
    url: '/admin/roles',
    method: 'post',
    data
  })
}

// 更新角色
export function updateRole(id, data) {
  return request({
    url: `/admin/roles/${id}`,
    method: 'put',
    data
  })
}

// 删除角色
export function deleteRole(id) {
  return request({
    url: `/admin/roles/${id}`,
    method: 'delete'
  })
}