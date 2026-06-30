import request from '@/utils/request'

/**
 * 角色列表查询
 * @param {Object} query - 查询参数
 * @returns {Promise} 请求响应
 */
export function getRoleList(query) {
  return request({
    url: '/admin/role/list',
    method: 'get',
    params: query
  })
}

/**
 * 根据ID获取角色信息
 * @param {number} id - 角色ID
 * @returns {Promise} 请求响应
 */
export function getRoleById(id) {
  return request({
    url: `/admin/role/${id}`,
    method: 'get'
  })
}

/**
 * 新增角色
 * @param {Object} data - 角色数据
 * @returns {Promise} 请求响应
 */
export function addRole(data) {
  return request({
    url: '/admin/role',
    method: 'post',
    data
  })
}

/**
 * 更新角色
 * @param {number} id - 角色ID
 * @param {Object} data - 角色数据
 * @returns {Promise} 请求响应
 */
export function updateRole(id, data) {
  return request({
    url: `/admin/role/${id}`,
    method: 'put',
    data
  })
}

/**
 * 删除角色
 * @param {number} id - 角色ID
 * @returns {Promise} 请求响应
 */
export function deleteRole(id) {
  return request({
    url: `/admin/role/${id}`,
    method: 'delete'
  })
}