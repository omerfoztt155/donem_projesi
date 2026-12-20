type Panel = 'cart' | 'mobile-menu'

export const useUiStore = defineStore('ui', () => {
  // Tek değer tutulduğu için iki panel aynı anda açık kalamaz.
  const openPanel = ref<Panel | null>(null)

  const cartOpen = computed(() => openPanel.value === 'cart')
  const mobileMenuOpen = computed(() => openPanel.value === 'mobile-menu')

  function open(panel: Panel) {
    openPanel.value = panel
  }

  function close() {
    openPanel.value = null
  }

  return { openPanel, cartOpen, mobileMenuOpen, open, close }
})
