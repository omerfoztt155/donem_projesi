<template>
  <span class="inline-flex items-center gap-2.5">
    <!-- Altıgen işaret süs olarak kalır; marka adı yanındaki yazıdan okunur. -->
    <img src="/images/logo.webp" alt="" width="153" height="132" class="h-9 w-auto sm:h-11" />
    <!-- Dar ekranda küçülür: menü, logo ve simgeler 375 piksele tek satırda sığar. -->
    <!-- Yazı bir maske: rengi currentColor'dan gelir, menüde mavi, alt bilgide beyaz olur. -->
    <span role="img" aria-label="Koyverse" class="wordmark block h-5 bg-current sm:h-6" />
  </span>
</template>

<style scoped>
.wordmark {
  aspect-ratio: 510 / 96;
  mask: url('/images/wordmark.png') center / contain no-repeat;
}
</style>
