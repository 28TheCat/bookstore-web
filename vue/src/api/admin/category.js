// 管理员分类相关API
import request from '@/utils/request'

// 获取分类列表
export function getCategoryList(params) {
  return request({
    url: '/admin/categories',
    method: 'get',
    params
  })
}