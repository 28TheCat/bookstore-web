<template>
  <div v-if="isLoginPage">
    <RouterView />
  </div>
  <el-container v-else class="common-layout" direction="vertical">
    <Header />
    <el-container>
      <Aside />
      <el-main>
        <RouterView />
      </el-main>
    </el-container>
  </el-container>
</template>
<script setup>
import { computed } from 'vue'
import { useRoute, RouterView } from 'vue-router'
import Header from '@/components/Header.vue'
import Aside from '@/components/Aside.vue'

const route = useRoute()
const isLoginPage = computed(() => {
  const loginPaths = ['/login', '/admin-login', '/m/login', '/m/admin-login']
  return loginPaths.includes(route.path)
})
</script>
<style scoped>
.common-layout {
  height: 100vh;
}
</style>