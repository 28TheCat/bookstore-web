// 管理员权限相关API
import request from '@/utils/request'

// 获取权限列表
export function getPrivilegeList(params) {
  return request({
    url: '/admin/privileges',
    method: 'get',
    params
  })
}