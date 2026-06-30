// 用户评论相关API
import request from '@/utils/request'

// 添加评论
export function addComment(data) {
  return request({
    url: '/user/comments',
    method: 'post',
    data
  })
}