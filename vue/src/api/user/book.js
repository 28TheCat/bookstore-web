// 用户图书相关API
import request from '@/utils/request'

// 获取图书列表
export function getBookList(params) {
  return request({
    url: '/user/books',
    method: 'get',
    params
  })
}

// 获取图书详情
export function getBookDetail(id) {
  return request({
    url: `/user/books/${id}`,
    method: 'get'
  })
}