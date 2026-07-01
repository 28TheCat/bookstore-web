import request from '@/utils/request'

/**
 * 图书列表查询
 * @param {Object} query - 查询参数
 * @returns {Promise} 请求响应
 */
export function getBookList(query) {
  return request({
    url: '/admin/books',
    method: 'get',
    params: query
  })
}

/**
 * 根据ID获取图书信息
 * @param {number} id - 图书ID
 * @returns {Promise} 请求响应
 */
export function getBookById(id) {
  return request({
    url: `/admin/books/${id}`,
    method: 'get'
  })
}

/**
 * 新增图书
 * @param {Object} data - 图书数据
 * @returns {Promise} 请求响应
 */
export function addBook(data) {
  return request({
    url: '/admin/books',
    method: 'post',
    data
  })
}

/**
 * 更新图书
 * @param {number} id - 图书ID
 * @param {Object} data - 图书数据
 * @returns {Promise} 请求响应
 */
export function updateBook(id, data) {
  return request({
    url: `/admin/books/${id}`,
    method: 'put',
    data
  })
}

/**
 * 删除图书
 * @param {number} id - 图书ID
 * @returns {Promise} 请求响应
 */
export function deleteBook(id) {
  return request({
    url: `/admin/books/${id}`,
    method: 'delete'
  })
}
