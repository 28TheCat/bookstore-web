import { createRouter, createWebHistory } from 'vue-router'

const adminRoutes = [
  {
    path: '/admin',
    name: 'admin-layout',
    redirect: '/admin/dashboard',
    component: () => import('@/components/admin/AdminLayout.vue'),
    meta: { requireAuth: true, roles: ['admin'] },
    children: [
      {
        path: 'dashboard',
        name: 'admin-dashboard',
        component: () => import('@/views/admin/Dashboard.vue'),
        meta: { title: '仪表盘' }
      },
      {
        path: 'users',
        name: 'admin-users',
        component: () => import('@/views/admin/UserManagement.vue'),
        meta: { title: '用户管理' }
      },
      {
        path: 'users/addition',
        name: 'admin-user-addition',
        component: () => import('@/views/admin/user/addition.vue'),
        meta: { title: '添加用户' }
      },
      {
        path: 'users/edit/:id',
        name: 'admin-user-edit',
        component: () => import('@/views/admin/user/edit.vue'),
        meta: { title: '编辑用户' }
      },
      {
        path: 'users/delete/:id',
        name: 'admin-user-delete',
        component: () => import('@/views/admin/user/deletion.vue'),
        meta: { title: '删除用户' }
      },
      {
        path: 'roles',
        name: 'admin-roles',
        component: () => import('@/views/admin/role/list.vue'),
        meta: { title: '角色管理' }
      },
      {
        path: 'roles/addition',
        name: 'admin-role-addition',
        component: () => import('@/views/admin/role/addition.vue'),
        meta: { title: '添加角色' }
      },
      {
        path: 'roles/edit/:id',
        name: 'admin-role-edit',
        component: () => import('@/views/admin/role/edit.vue'),
        meta: { title: '编辑角色' }
      },
      {
        path: 'roles/delete/:id',
        name: 'admin-role-delete',
        component: () => import('@/views/admin/role/deletion.vue'),
        meta: { title: '删除角色' }
      },
      {
        path: 'stores',
        name: 'admin-stores',
        component: () => import('@/views/admin/store/list.vue'),
        meta: { title: '店铺管理' }
      },
      {
        path: 'stores/addition',
        name: 'admin-store-addition',
        component: () => import('@/views/admin/store/addition.vue'),
        meta: { title: '添加店铺' }
      },
      {
        path: 'stores/edit/:id',
        name: 'admin-store-edit',
        component: () => import('@/views/admin/store/edit.vue'),
        meta: { title: '编辑店铺' }
      },
      {
        path: 'stores/delete/:id',
        name: 'admin-store-delete',
        component: () => import('@/views/admin/store/deletion.vue'),
        meta: { title: '删除店铺' }
      },
      {
        path: 'books',
        name: 'admin-books',
        component: () => import('@/views/admin/book/list.vue'),
        meta: { title: '图书管理' }
      },
      {
        path: 'books/addition',
        name: 'admin-book-addition',
        component: () => import('@/views/admin/book/addition.vue'),
        meta: { title: '添加图书' }
      },
      {
        path: 'books/edit/:id',
        name: 'admin-book-edit',
        component: () => import('@/views/admin/book/edit.vue'),
        meta: { title: '编辑图书' }
      },
      {
        path: 'books/detail/:id',
        name: 'admin-book-detail',
        component: () => import('@/views/admin/book/detail.vue'),
        meta: { title: '图书详情' }
      },
      {
        path: 'categories',
        name: 'admin-categories',
        component: () => import('@/views/admin/category/list.vue'),
        meta: { title: '分类管理' }
      },
      {
        path: 'orders',
        name: 'admin-orders',
        component: () => import('@/views/admin/order/list.vue'),
        meta: { title: '订单管理' }
      },
      {
        path: 'orders/detail/:id',
        name: 'admin-order-detail',
        component: () => import('@/views/admin/order/detail.vue'),
        meta: { title: '订单详情' }
      },
      {
        path: 'personal/user-edit',
        name: 'admin-personal-user-edit',
        component: () => import('@/views/admin/personal/user-edit.vue'),
        meta: { title: '个人信息' }
      },
      {
        path: 'personal/store-edit',
        name: 'admin-personal-store-edit',
        component: () => import('@/views/admin/personal/store-edit.vue'),
        meta: { title: '店铺信息' }
      },
      {
        path: 'personal/book-list',
        name: 'admin-personal-book-list',
        component: () => import('@/views/admin/personal/book-list.vue'),
        meta: { title: '我的图书' }
      }
    ]
  }
]

export default adminRoutes