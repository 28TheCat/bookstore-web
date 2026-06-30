import { createRouter, createWebHistory } from 'vue-router'

const userRoutes = [
  {
    path: '/user',
    name: 'user-layout',
    redirect: '/user/home',
    component: () => import('@/views/user/Layout.vue'),
    meta: { requireAuth: true, roles: ['user'] },
    children: [
      {
        path: 'home',
        name: 'user-home',
        component: () => import('@/views/user/HomeView.vue'),
        meta: { title: '首页' }
      },
      {
        path: 'books',
        name: 'user-books',
        component: () => import('@/views/user/BookList.vue'),
        meta: { title: '图书列表' }
      },
      {
        path: 'book/detail/:id',
        name: 'user-book-detail',
        component: () => import('@/views/user/BookDetail.vue'),
        meta: { title: '图书详情' }
      },
      {
        path: 'cart',
        name: 'user-cart',
        component: () => import('@/views/user/ShoppingCart.vue'),
        meta: { title: '购物车' }
      },
      {
        path: 'orders',
        name: 'user-orders',
        component: () => import('@/views/user/OrderList.vue'),
        meta: { title: '我的订单' }
      },
      {
        path: 'order/detail/:id',
        name: 'user-order-detail',
        component: () => import('@/views/user/OrderDetail.vue'),
        meta: { title: '订单详情' }
      },
      {
        path: 'profile',
        name: 'user-profile',
        component: () => import('@/views/user/UserInfo.vue'),
        meta: { title: '个人资料' }
      }
    ]
  }
]

export default userRoutes