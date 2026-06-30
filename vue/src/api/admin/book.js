// 管理员图书相关API
import request from '@/utils/request'

// 获取图书列表
export function getBookList(params) {
  return request({
    url: '/admin/books',
    method: 'get',
    params
  })
}

// 添加图书
export function addBook(data) {
  return request({
    url: '/admin/books',
    method: 'post',
    data
  })
}

// 更新图书
export function updateBook(id, data) {
  return request({
    url: `/admin/books/${id}`,
    method: 'put',
    data
  })
}

// 删除图书
export function deleteBook(id) {
  return request({
    url: `/admin/books/${id}`,
    method: 'delete'
  })
}

// 获取图书详情
export function getBookDetail(id) {
  return request({
    url: `/admin/books/${id}`,
    method: 'get'
  })
}