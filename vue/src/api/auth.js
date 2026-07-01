import { request } from '@/api/request'

export function login(username, password) {
  return request.post('/user/auth/login', {
    username,
    password
  })
}

export function logout() {
  return request.post('/user/auth/logout')
}

export function getMe() {
  return request.get('/user/auth/me')
}
