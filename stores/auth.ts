import type { User } from '~/types/user'

// İskelet: giriş, kayıt ve çıkış işlemleri Faz 5'te Firebase ile eklenecek.
export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)

  const isLoggedIn = computed(() => user.value !== null)

  return { user, isLoggedIn }
})
