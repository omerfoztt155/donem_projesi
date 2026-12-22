<script setup lang="ts">
const route = useRoute()

/** Profil yalnızca kendi adresinde, diğerleri alt sayfalarında da (sipariş detayı) seçili görünür. */
function isActive(to: string) {
  return to === '/hesap' ? route.path === to : route.path.startsWith(to)
}
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <AppHeader :navigation="mainNavigation" />
    <main class="page-container grow py-6">
      <div class="grid items-start gap-6 lg:grid-cols-[14rem_1fr] lg:gap-10">
        <!-- Hesap menüsü: mobilde yatay kaydırılan sekmeler, masaüstünde yan menü -->
        <nav aria-label="Hesap menüsü" class="-mx-4 overflow-x-auto px-4 lg:mx-0 lg:px-0">
          <ul class="flex gap-2 lg:flex-col lg:gap-0 lg:border-2 lg:border-mist">
            <li
              v-for="link in accountNavigation"
              :key="link.to"
              class="shrink-0 lg:border-b-2 lg:border-mist lg:last:border-b-0"
            >
              <NuxtLink
                :to="link.to"
                :aria-current="isActive(link.to) ? 'page' : undefined"
                class="block border-2 border-mist px-4 py-2 whitespace-nowrap hover:bg-panel lg:border-0 lg:py-3"
                :class="{ 'border-ink bg-mist font-bold text-ink': isActive(link.to) }"
              >
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>
        <div class="min-w-0">
          <slot />
        </div>
      </div>
    </main>
    <AppFooter :groups="footerNavigation" />
    <CartDrawer />
    <QuickAddDrawer />
    <LoginModal />
    <ToastHost />
  </div>
</template>
