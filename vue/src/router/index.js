import { createRouter, createWebHistory } from 'vue-router'
import adminRoutes from './modules/admin'
import userRoutes from './modules/user'

// 基础路由
const baseRoutes = [
  {
    path: '/',
    name: 'home',
    redirect: (to) => {
      const role = localStorage.getItem('role')
      if (role === 'admin') {
        return '/admin/dashboard'
      } else if (role === 'user') {
        return '/user/home'
      }
      return '/login'
    },
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/Login.vue'),
  },
  {
    path: '/admin-login',
    name: 'admin-login',
    component: () => import('../views/admin/Login.vue'),
  },
  {
    path: '/m/login',
    name: 'mobile-login',
    component: () => import('../views/mobile/Login.vue'),
  },
  {
    path: '/m/admin-login',
    name: 'mobile-admin-login',
    component: () => import('../views/mobile/AdminLogin.vue'),
  },
]

// 合并所有路由
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [...baseRoutes, ...adminRoutes, ...userRoutes],
})

router.beforeEach((to, from) => {
  const token = localStorage.getItem('token')
  const role = localStorage.getItem('role')
  
  if (to.meta.requireAuth && !token) {
    if (to.path.startsWith('/m/')) {
      if (to.meta.roles?.includes('admin')) {
        return '/m/admin-login'
      }
      return '/m/login'
    }
    if (to.meta.roles?.includes('admin')) {
      return '/admin-login'
    }
    return '/login'
  }
  
  if (to.meta.roles && to.meta.roles.length > 0) {
    if (!role || !to.meta.roles.includes(role)) {
      if (to.path.startsWith('/m/')) {
        if (role === 'admin') {
          return '/m/admin'
        }
        return '/m/login'
      }
      if (role === 'admin') {
        return '/admin/dashboard'
      }
      return '/login'
    }
  }
})

export default router