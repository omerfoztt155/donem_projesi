<script setup lang="ts">
const description = '30 gün içinde iade ve ücretsiz beden değişimi koşulları.'
useSeoMeta({
  title: 'İade ve Değişim',
  description,
  ogTitle: 'İade ve Değişim',
  ogDescription: description,
})
</script>

<template>
  <InfoPageShell
    title="İade ve Değişim"
    intro="Olmadıysa sorun değil: 30 gün içinde iade edebilir, bedenini değiştirebilirsin."
    :links="infoNavigation"
  >
    <h2>Hangi ürünler iade edilebilir?</h2>
    <ul>
      <li>Teslim tarihinden itibaren 30 gün içinde bildirilen ürünler</li>
      <li>Giyilmemiş, etiketi ve kutusu bozulmamış ayakkabılar</li>
      <li>Ambalajı açılmamış çoraplar (hijyen nedeniyle açılmış çoraplar iade alınmaz)</li>
    </ul>

    <h2>Nasıl iade ederim?</h2>
    <ol>
      <li>Hesabım sayfasındaki Siparişlerim bölümünden ilgili siparişi aç.</li>
      <li>İade etmek istediğin ürünü ve nedenini bildir.</li>
      <li>Ürünü orijinal kutusunda, faturasıyla birlikte paketle ve kargoya ver.</li>
    </ol>

    <h2>Ücret iadesi</h2>
    <p>
      Ürün depomuza ulaşıp kontrol edildikten sonra ücret 10 iş günü içinde ödemeyi yaptığın karta
      iade edilir. Kusurlu veya yanlış gönderilen ürünlerde iade kargo ücreti bizden.
    </p>

    <h2>Beden değişimi</h2>
    <p>
      Stokta varsa aynı ürünün farklı bir bedeniyle bir kez ücretsiz değişim yapılır. Farklı bir
      ürünle değiştirmek istersen ürünü iade edip yeni sipariş vermen gerekir.
    </p>

    <p class="text-sm text-muted">
      Bu sayfa ders projesi için hazırlanmış örnek bir metindir; gerçek bir satış sözleşmesi
      değildir.
    </p>
  </InfoPageShell>
</template>
