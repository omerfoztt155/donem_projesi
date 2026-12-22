<script setup lang="ts">
const ui = useUiStore()
const registerLink = computed(() => ({ path: '/kayit', query: { redirect: ui.loginRedirect } }))

function done() {
  const target = ui.loginRedirect
  ui.close()
  return navigateTo(target)
}
</script>

<template>
  <ModalDialog :open="ui.loginOpen" title="Giriş yap" @close="ui.close()">
    <p class="mb-4 text-muted">Devam etmek için hesabına giriş yap.</p>
    <!-- v-if: her açılışta form temiz başlar -->
    <LoginForm v-if="ui.loginOpen" @success="done" />
    <p class="mt-5 text-center text-sm">
      Hesabın yok mu?
      <NuxtLink :to="registerLink" class="font-bold underline" @click="ui.close()">
        Kayıt ol
      </NuxtLink>
    </p>
  </ModalDialog>
</template>
