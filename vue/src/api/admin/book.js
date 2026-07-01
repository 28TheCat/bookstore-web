// 管理员图书相关API
import { request } from '@/api/request'

// 获取图书列表
export function getBookList(params) {
  return request.get('/admin/books', params)
}

// 添加图书
export function addBook(data) {
  return request.post('/admin/books', data)
}

// 更新图书
export function updateBook(id, data) {
  return request.put(`/admin/books/${id}`, data)
}

// 删除图书
export function deleteBook(id) {
  return request.delete(`/admin/books/${id}`)
}

// 获取图书详情
export function getBookDetail(id) {
  return request.get(`/admin/books/${id}`)
}