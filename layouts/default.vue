<template>
  <div class="flex min-h-dvh flex-col">
    <AppHeader :navigation="mainNavigation" />
    <main class="grow">
      <slot />
    </main>
    <AppFooter :groups="footerNavigation" />
    <CartDrawer />
    <QuickAddDrawer />
    <LoginModal />
    <ToastHost />
  </div>
</template>
