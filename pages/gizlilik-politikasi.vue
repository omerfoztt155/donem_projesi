<script setup lang="ts">
const description = 'Koyverse hangi verileri, nerede ve ne için saklar?'
useSeoMeta({
  title: 'Gizlilik Politikası',
  description,
  ogTitle: 'Gizlilik Politikası',
  ogDescription: description,
})
</script>

<template>
  <InfoPageShell
    title="Gizlilik Politikası"
    intro="Hangi bilgini neden sakladığımızı sade bir dille anlatıyoruz."
    :links="infoNavigation"
  >
    <h2>Giriş yapmadan</h2>
    <p>
      Giriş yapmadan sepete ve favorilere eklediğin ürünler yalnızca bu tarayıcının yerel
      depolamasında (localStorage) tutulur; bize gönderilmez. Tarayıcı verilerini sildiğinde bunlar
      da silinir.
    </p>

    <h2>Hesap açtığında</h2>
    <p>Hesap bilgilerin Google Firebase üzerinde saklanır:</p>
    <ul>
      <li>
        <strong>Kimlik:</strong> Ad, e-posta adresi ve şifre (şifre Firebase tarafından şifrelenir,
        biz göremeyiz).
      </li>
      <li><strong>Alışveriş:</strong> Sepetin, favorilerin, siparişlerin ve kayıtlı adreslerin.</li>
      <li>
        <strong>Yorumlar:</strong> Ürünlere yazdığın yorumlar ve puanlar; yorumlar adınla birlikte
        herkese görünür.
      </li>
    </ul>
    <p>
      Güvenlik kuralları sayesinde sepetini, siparişlerini ve adreslerini yalnızca sen görebilirsin.
      Oturumunun açık kalması için Firebase tarayıcında bir oturum kaydı tutar.
    </p>

    <h2>Kullanmadıklarımız</h2>
    <ul>
      <li>Reklam veya izleme çerezi kullanmıyoruz.</li>
      <li>Ziyaret istatistiği toplamıyoruz.</li>
      <li>Bilgilerini üçüncü kişilerle paylaşmıyor, satmıyoruz.</li>
      <li>Kart bilgini kaydetmiyoruz; ödeme bu projede yalnızca canlandırılır.</li>
    </ul>

    <h2>Haklarım neler?</h2>
    <p>
      Adını hesap sayfandan değiştirebilir, adreslerini ve yorumlarını silebilirsin. Hesabının
      tamamen silinmesini istersen <NuxtLink to="/iletisim">iletişim formundan</NuxtLink> yaz.
    </p>

    <p class="text-sm text-muted">
      Bu sayfa ders projesi için hazırlanmış örnek bir metindir; hukuki metin yerine geçmez.
    </p>
  </InfoPageShell>
</template>
