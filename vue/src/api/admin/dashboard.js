// 管理员仪表盘相关API
import { request } from '@/api/request'

// 获取统计数字
export function getDashboardCount() {
  return request.get('/admin/dashboard/count')
}

// 获取操作日志
export function getOperateLog(params) {
  return request.get('/admin/dashboard/operate-log', params)
}