import axios from 'axios'
import { ElMessage } from 'element-plus'
import router from '@/router'

// 创建 axios 实例
const service = axios.create({
  baseURL: 'http://localhost:8081/api', // 根据实际后端地址调整
  timeout: 15000
})

// 请求拦截器
service.interceptors.request.use(
  config => {
    // 从 localStorage 获取 token
    const token = localStorage.getItem('token')
    if (token) {
      // 将 token 添加到请求头中，使用 Sa-Token 的 header 名称
      config.headers['satoken'] = token
    }
    return config
  },
  error => {
    // 对请求错误做些什么
    console.error('请求错误:', error)
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  response => {
    // 对响应数据做点什么
    const res = response.data
    
    // 根据后端返回的状态码进行处理
    // 这里可以根据实际后端接口约定进行调整
    if (res.code !== 200) {
      // 显示错误信息
      ElMessage({
        message: res.message || '请求失败',
        type: 'error',
        duration: 5 * 1000
      })
      return Promise.reject(new Error(res.message || '请求失败'))
    } else {
      return res
    }
  },
  error => {
    // 对响应错误做点什么
    console.error('响应错误:', error)
    
    if (error.response) {
      switch (error.response.status) {
        case 401:
          // 401: 未授权，自动退出登录
          localStorage.removeItem('token')
          localStorage.removeItem('role')
          ElMessage.error('登录已过期，请重新登录')
          router.push('/login')
          break
        case 403:
          ElMessage.error('没有权限访问')
          break
        case 500:
          ElMessage.error('服务器内部错误')
          break
        default:
          ElMessage.error(error.response.data.message || '请求失败')
      }
    } else {
      // 网络错误或其他错误
      ElMessage.error('网络连接异常')
    }
    
    return Promise.reject(error)
  }
)

// 导出封装好的请求方法
export const request = {
  // GET 请求
  get(url, params = {}, config = {}) {
    return service.get(url, { params, ...config })
  },
  
  // POST 请求
  post(url, data = {}, config = {}) {
    return service.post(url, data, config)
  },
  
  // PUT 请求
  put(url, data = {}, config = {}) {
    return service.put(url, data, config)
  },
  
  // DELETE 请求
  delete(url, config = {}) {
    return service.delete(url, config)
  }
}

// 默认导出 axios 实例（如果需要直接使用 axios）
export default service