<template>
  <div class="flex min-h-dvh flex-col bg-panel">
    <header class="page-container py-5">
      <NuxtLink to="/" class="inline-block text-primary" aria-label="Koyverse ana sayfa">
        <BaseLogo />
      </NuxtLink>
    </header>
    <main class="grid grow place-items-start px-4 pb-16 sm:place-items-center">
      <div class="w-full max-w-md bg-surface p-6 sm:p-8">
        <slot />
      </div>
    </main>
    <ToastHost />
  </div>
</template>
