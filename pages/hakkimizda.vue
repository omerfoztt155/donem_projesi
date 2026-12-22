<script setup lang="ts">
const description =
  'Koyverse, gündelik ayakkabı ve çorap üzerine kurulmuş bir ders projesi mağazasıdır.'
useSeoMeta({ title: 'Hakkımızda', description, ogTitle: 'Hakkımızda', ogDescription: description })
</script>

<template>
  <InfoPageShell
    title="Hakkımızda"
    intro="Rahat adımlar, sert çizgiler. Gerisini koyver gitsin."
    :links="infoNavigation"
  >
    <h2>Koyverse nedir?</h2>
    <p>
      Koyverse, her gün giyilecek ayakkabılar ve onlara eşlik eden çoraplar için kurulmuş bir
      mağazadır. Yüksek ve alçak bilekli sneaker'lardan botlara, terliklerden patik çoraplara kadar
      bütün ürünleri tek bir sade çatı altında topluyoruz.
    </p>
    <p>
      Koyverse markasının kendi koleksiyonunun yanında Summer Steps, Yalın Adım, Minik Tempo,
      Snowball, Cloud Nap, Paper Kite ve Offbeat Alley gibi markaların ürünlerini de bulabilirsin.
    </p>

    <h2>Neye önem veriyoruz?</h2>
    <ul>
      <li>
        <strong>Sadelik:</strong> Az ama iyi seçilmiş modeller ve her model için geniş bir renk
        yelpazesi.
      </li>
      <li>
        <strong>Rahatlık:</strong> Yüksek bilekli modellerin geniş kalıp seçenekleri, yumuşak iç
        tabanlar ve kaymayı azaltan taban desenleri.
      </li>
      <li>
        <strong>Açıklık:</strong> Fiyat, kargo ve iade koşulları sepete gelmeden önce açıkça
        yazılır.
      </li>
    </ul>

    <h2>Bu site hakkında</h2>
    <p>
      Koyverse, Web Programlama dersi için hazırlanmış bir dönem projesidir. Ürünler, markalar,
      fiyatlar ve kampanyalar örnek veridir; ürün görselleri yapay zekâ ile üretilmiştir. Sitede
      gerçek satış, ödeme veya kargo işlemi yapılmaz.
    </p>
    <p>
      Sorun ya da önerin varsa
      <NuxtLink to="/iletisim">iletişim sayfasından</NuxtLink> yazabilirsin.
    </p>
  </InfoPageShell>
</template>
