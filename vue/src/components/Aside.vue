<template>
    <el-aside width="200px" class="aside">
        <el-menu :default-active="activeMenu" class="menu" router>
            <el-menu-item index="/admin/users">
                <el-icon>
                    <HomeFilled />
                </el-icon>
                <span>首页</span>
            </el-menu-item>
            <template v-if="currentRole === 'admin'">
                <el-sub-menu index="2">
                    <template #title>
                        <el-icon>
                            <Menu />
                        </el-icon>
                        <span>系统管理</span>
                    </template>
                    <el-menu-item index="/admin/user/list">用户管理</el-menu-item>
                    <el-menu-item index="/admin/role/list">角色管理</el-menu-item>
                    <el-menu-item index="/admin/privilege/list">权限管理</el-menu-item>
                </el-sub-menu>
                <el-sub-menu index="3">
                    <template #title>
                        <el-icon>
                            <Document />
                        </el-icon>
                        <span>内容管理</span>
                    </template>
                    <el-menu-item index="/admin/book/list">图书管理</el-menu-item>
                    <el-menu-item index="/admin/store/list">店铺管理</el-menu-item>
                </el-sub-menu>
                <el-menu-item index="/admin/info">
                    <el-icon>
                        <Setting />
                    </el-icon>
                    <span>系统设置</span>
                </el-menu-item>
            </template>
            <template v-else>
                <el-menu-item index="/user/home">
                    <el-icon>
                        <User />
                    </el-icon>
                    <span>个人中心</span>
                </el-menu-item>
            </template>
        </el-menu>
    </el-aside>
</template>
<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { HomeFilled, Menu, Document, Setting, User } from '@element-plus/icons-vue'

const route = useRoute()

const currentRole = ref(localStorage.getItem('role') || 'user')

const activeMenu = computed(() => {
    return route.path
})
</script>
<style scoped>
.aside {
    background: #304156;
    color: #fff;
    box-shadow: 2px 0 8px rgba(0, 0, 0, 0.15);
}

.menu {
    height: 100%;
    border-right: none;
}
</style>
