import type { ProductSummary } from '~/types/catalog'

type Panel = 'cart' | 'mobile-menu' | 'filters' | 'quick-add' | 'login'

export const useUiStore = defineStore('ui', () => {
  // Tek değer tutulduğu için iki panel aynı anda açık kalamaz.
  const openPanel = ref<Panel | null>(null)
  const quickAdd = ref<{ product: ProductSummary; colorSlug: string } | null>(null)
  /** Giriş penceresinden sonra gidilecek adres */
  const loginRedirect = ref('/hesap')
  /** Sepet ve favoriler localStorage'dan okunduğunda true olur */
  const storageReady = ref(false)
  const auth = useAuthStore()
  /** Sepet ve favoriler gösterilebilir: misafirse localStorage, giriş yapmışsa Firestore okundu */
  const userDataReady = computed(() => storageReady.value && auth.ready && !auth.syncing)

  const cartOpen = computed(() => openPanel.value === 'cart')
  const mobileMenuOpen = computed(() => openPanel.value === 'mobile-menu')
  const filtersOpen = computed(() => openPanel.value === 'filters')
  const quickAddOpen = computed(() => openPanel.value === 'quick-add')
  const loginOpen = computed(() => openPanel.value === 'login')

  function open(panel: Panel) {
    openPanel.value = panel
  }

  function openQuickAdd(product: ProductSummary, colorSlug: string) {
    quickAdd.value = { product, colorSlug }
    open('quick-add')
  }

  /** Giriş gerektiren bir işlemde sayfadan ayrılmadan giriş penceresini açar. */
  function openLogin(redirect: string) {
    loginRedirect.value = redirect
    open('login')
  }

  function close() {
    openPanel.value = null
  }

  return {
    openPanel,
    quickAdd,
    loginRedirect,
    storageReady,
    userDataReady,
    cartOpen,
    mobileMenuOpen,
    filtersOpen,
    quickAddOpen,
    loginOpen,
    open,
    openQuickAdd,
    openLogin,
    close,
  }
})
