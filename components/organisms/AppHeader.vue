<script setup lang="ts">
import type { NavItem } from '~/types/ui'

const { navigation } = defineProps<{ navigation: NavItem[] }>()

const ui = useUiStore()
const cart = useCartStore()

const route = useRoute()
const search = ref('')
const openMenu = ref<string | null>(null)

watch(
  () => route.fullPath,
  () => {
    openMenu.value = null
    // Filtre paneli her seçimde adresi değiştirir; kullanıcı kapatana kadar açık kalmalı.
    if (!ui.filtersOpen) ui.close()
  },
)
watch(
  () => route.path,
  () => ui.close(),
)

// Arama kutusu, arama sayfasındaki terimi gösterir.
watch(
  () => (route.path === '/arama' ? parseListingQuery(route.query).search : ''),
  (term) => (search.value = term),
  { immediate: true },
)

function goToSearch(term: string) {
  return navigateTo({ path: '/arama', query: { search: term } })
}

/** Klavyeyle menünün dışına çıkılınca paneli kapatır. */
function onFocusOut(event: FocusEvent) {
  const item = event.currentTarget as HTMLElement
  if (!item.contains(event.relatedTarget as Node | null)) openMenu.value = null
}
</script>

<template>
  <header class="relative z-30 border-b-2 border-primary bg-surface">
    <div
      class="page-container flex flex-wrap items-center gap-x-2 gap-y-3 py-3 lg:flex-nowrap lg:gap-x-6 lg:py-0"
    >
      <button
        type="button"
        class="-ml-2 p-2 lg:hidden"
        aria-label="Menüyü aç"
        @click="ui.open('mobile-menu')"
      >
        <BaseIcon name="menu" />
      </button>

      <NuxtLink to="/" aria-label="Koyverse ana sayfa" class="mr-auto text-primary lg:mr-0">
        <BaseLogo />
      </NuxtLink>

      <nav aria-label="Ana menü" class="hidden lg:block" @keydown.esc="openMenu = null">
        <ul class="flex">
          <li
            v-for="item in navigation"
            :key="item.label"
            @mouseenter="openMenu = item.label"
            @mouseleave="openMenu = null"
            @focusin="openMenu = item.label"
            @focusout="onFocusOut"
          >
            <NuxtLink
              :to="item.to"
              class="block border-b-4 px-3 py-5 font-bold whitespace-nowrap"
              :class="openMenu === item.label ? 'border-accent' : 'border-transparent'"
            >
              {{ item.label }}
            </NuxtLink>

            <div
              v-if="item.groups.length"
              v-show="openMenu === item.label"
              class="absolute inset-x-0 top-full border-y-2 border-primary bg-panel"
            >
              <div class="page-container grid grid-cols-4 gap-8 py-8">
                <section v-for="group in item.groups" :key="group.title">
                  <h2 class="mb-3 text-lg text-primary">{{ group.title }}</h2>
                  <ul class="space-y-2">
                    <li v-for="link in group.links" :key="link.to">
                      <NuxtLink :to="link.to" class="hover:underline">{{ link.label }}</NuxtLink>
                    </li>
                  </ul>
                </section>
              </div>
            </div>
          </li>
        </ul>
      </nav>

      <SearchBar
        v-model="search"
        class="order-last w-full lg:order-none lg:ml-auto lg:max-w-64"
        placeholder="Ürün ara"
        @search="goToSearch"
      />

      <div class="-mr-2 flex">
        <NuxtLink to="/giris" class="p-2" aria-label="Giriş yap">
          <BaseIcon name="user" />
        </NuxtLink>
        <NuxtLink to="/favoriler" class="p-2" aria-label="Favorilerim">
          <BaseIcon name="heart" />
        </NuxtLink>
        <button
          type="button"
          class="relative p-2"
          :aria-label="`Sepeti aç, ${cart.count} ürün`"
          @click="ui.open('cart')"
        >
          <BaseIcon name="bag" />
          <span
            v-if="cart.count > 0"
            class="hex absolute top-0 right-0 grid h-5 min-w-5.5 place-items-center bg-accent px-1 text-xs font-bold text-on-accent"
            aria-hidden="true"
          >
            {{ cart.count > 99 ? '99+' : cart.count }}
          </span>
        </button>
      </div>
    </div>

    <DrawerPanel :open="ui.mobileMenuOpen" title="Menü" side="left" @close="ui.close()">
      <nav aria-label="Mobil menü">
        <template v-for="item in navigation" :key="item.label">
          <details v-if="item.groups.length" class="group border-b-2 border-mist">
            <summary class="flex list-none items-center justify-between py-4 text-lg font-bold">
              {{ item.label }}
              <BaseIcon name="chevron-down" class="transition-transform group-open:rotate-180" />
            </summary>
            <div class="space-y-4 pb-4">
              <NuxtLink :to="item.to" class="block font-semibold underline">
                Tüm {{ item.label }} ürünleri
              </NuxtLink>
              <section v-for="group in item.groups" :key="group.title">
                <h3 class="text-primary">{{ group.title }}</h3>
                <NuxtLink
                  v-for="link in group.links"
                  :key="link.to"
                  :to="link.to"
                  class="block py-2 pl-3"
                >
                  {{ link.label }}
                </NuxtLink>
              </section>
            </div>
          </details>
          <NuxtLink
            v-else
            :to="item.to"
            class="block border-b-2 border-mist py-4 text-lg font-bold"
          >
            {{ item.label }}
          </NuxtLink>
        </template>
      </nav>
    </DrawerPanel>
  </header>
</template>
