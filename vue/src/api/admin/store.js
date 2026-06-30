// 管理员店铺相关API
import request from '@/utils/request'

// 获取店铺列表
export function getStoreList(params) {
  return request({
    url: '/admin/stores',
    method: 'get',
    params
  })
}

// 添加店铺
export function addStore(data) {
  return request({
    url: '/admin/stores',
    method: 'post',
    data
  })
}

// 更新店铺
export function updateStore(id, data) {
  return request({
    url: `/admin/stores/${id}`,
    method: 'put',
    data
  })
}

// 删除店铺
export function deleteStore(id) {
  return request({
    url: `/admin/stores/${id}`,
    method: 'delete'
  })
}