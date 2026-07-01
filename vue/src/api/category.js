import request from '@/utils/request'

/**
 * 分类列表查询
 * @param {Object} query - 查询参数
 * @returns {Promise} 请求响应
 */
export function getCategoryList(query) {
  return request({
    url: '/admin/categories',
    method: 'get',
    params: query
  })
}

/**
 * 根据ID获取分类信息
 * @param {number} id - 分类ID
 * @returns {Promise} 请求响应
 */
export function getCategoryById(id) {
  return request({
    url: `/admin/categories/${id}`,
    method: 'get'
  })
}

/**
 * 新增分类
 * @param {Object} data - 分类数据
 * @returns {Promise} 请求响应
 */
export function addCategory(data) {
  return request({
    url: '/admin/categories',
    method: 'post',
    data
  })
}

/**
 * 更新分类
 * @param {number} id - 分类ID
 * @param {Object} data - 分类数据
 * @returns {Promise} 请求响应
 */
export function updateCategory(id, data) {
  return request({
    url: `/admin/categories/${id}`,
    method: 'put',
    data
  })
}

/**
 * 删除分类
 * @param {number} id - 分类ID
 * @returns {Promise} 请求响应
 */
export function deleteCategory(id) {
  return request({
    url: `/admin/categories/${id}`,
    method: 'delete'
  })
}
