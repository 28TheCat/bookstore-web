import { reactive } from 'vue'

const state = reactive({
  user: null
})

export function useUserStore() {
  return {
    state,
    setUser(user) {
      state.user = user
    },
    logout() {
      state.user = null
      localStorage.removeItem('token')
      localStorage.removeItem('role')
      localStorage.removeItem('username')
      localStorage.removeItem('user')
    }
  }
}
