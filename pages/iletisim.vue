<script setup lang="ts">
const description = 'Koyverse ile iletişime geç: sipariş, iade, ürün ve hesap soruların için.'
useSeoMeta({ title: 'İletişim', description, ogTitle: 'İletişim', ogDescription: description })
</script>

<template>
  <InfoPageShell
    title="İletişim"
    intro="Sorunu yaz, en kısa sürede dönelim. Önce sık sorulan sorulara göz atmak isteyebilirsin."
    :links="infoNavigation"
  >
    <h2>Bize yaz</h2>
    <ContactForm class="mb-10" />

    <h2>Diğer bilgiler</h2>
    <ul>
      <li>Çalışma saatleri: Hafta içi 09.00–18.00</li>
      <li>Ortalama yanıt süresi: 1 iş günü</li>
      <li>Sık sorulan sorular: <NuxtLink to="/yardim">Yardım sayfası</NuxtLink></li>
    </ul>
    <p class="text-sm text-muted">
      Koyverse bir ders projesidir; adres, telefon ve e-posta bilgisi verilmemiştir.
    </p>
  </InfoPageShell>
</template>
