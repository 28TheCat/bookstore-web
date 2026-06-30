<!-- 管理员通用组件 - 权限按钮 -->
<template>
  <el-button 
    v-if="hasPermission" 
    :type="type" 
    :size="size" 
    :disabled="disabled"
    @click="handleClick"
  >
    <slot></slot>
  </el-button>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'

const props = defineProps({
  permission: {
    type: String,
    required: true
  },
  type: {
    type: String,
    default: 'primary'
  },
  size: {
    type: String,
    default: 'default'
  },
  disabled: {
    type: Boolean,
    default: false
  }
})

const store = useStore()

const hasPermission = computed(() => {
  const permissions = store.state.admin.permissions || []
  return permissions.includes(props.permission)
})

const handleClick = (event) => {
  if (hasPermission.value) {
    emit('click', event)
  }
}
</script>