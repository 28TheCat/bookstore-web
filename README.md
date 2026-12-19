# Bookstore Web

图书浏览与订单 Web 项目。仓库中的 `vue/` 提供用户端、管理端和移动端页面。

## 页面与功能

包含图书列表与详情、购物车、订单列表与详情、注册登录和个人信息等用户端页面，以及管理端和移动端视图。

## 技术栈

Vue 3、Vite、Vue Router、Element Plus 和 Axios。

## 本地运行前端

安装 Node.js 和 npm 后，在仓库根目录依次执行 `cd vue`、`npm install` 和 `npm run dev`，按终端提示访问开发服务器。

在 `vue/` 目录运行 `npm run build` 构建，运行 `npm run preview` 预览构建结果。

## 接口与后端

前端在 `vue/src/api/request.js` 中默认请求 `http://localhost:8081/api`，可按实际服务地址调整。数据和登录等功能需要可用的后端接口。

仓库根目录有 `spring` 入口，但目前在 GitHub 上无法打开；后端源码、配置和启动步骤尚待补充。

## 目录

`vue/` 为前端工程；`vue/src/views/` 存放页面，`vue/src/api/` 存放接口请求代码。
