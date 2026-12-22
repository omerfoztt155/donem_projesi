<template>
  <div class="flex min-h-dvh flex-col bg-surface">
    <!-- Ödeme düzeni: dikkat dağıtan menü ve arama yok; yalnızca logo ve sepete dönüş. -->
    <header class="border-b-2 border-ink">
      <div class="page-container flex items-center justify-between gap-4 py-3">
        <NuxtLink to="/" class="text-primary" aria-label="Koyverse ana sayfa">
          <BaseLogo />
        </NuxtLink>
        <p class="flex items-center gap-2 text-sm font-bold">
          <BaseIcon name="lock" class="size-5" />
          <span>Güvenli ödeme</span>
        </p>
      </div>
    </header>
    <main class="grow">
      <slot />
    </main>
    <footer class="border-t-2 border-mist py-5">
      <p class="page-container text-sm text-muted">
        Koyverse bir ders projesidir; ödeme canlandırılır, ücret alınmaz.
        <NuxtLink to="/sepet" class="ml-1 font-bold text-ink underline">Sepete dön</NuxtLink>
      </p>
    </footer>
    <ToastHost />
  </div>
</template>
