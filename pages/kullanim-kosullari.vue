<script setup lang="ts">
const description = 'Koyverse sitesini kullanırken geçerli olan koşullar.'
useSeoMeta({
  title: 'Kullanım Koşulları',
  description,
  ogTitle: 'Kullanım Koşulları',
  ogDescription: description,
})
</script>

<template>
  <InfoPageShell
    title="Kullanım Koşulları"
    intro="Siteyi kullanarak aşağıdaki koşulları kabul etmiş olursun."
    :links="infoNavigation"
  >
    <h2>Sitenin amacı</h2>
    <p>
      Koyverse, Web Programlama dersi için hazırlanmış bir eğitim projesidir. Sitedeki ürünler,
      fiyatlar, stoklar ve kampanyalar örnek veridir. Verilen siparişler gerçek bir satış
      oluşturmaz, ücret alınmaz ve kargo gönderilmez.
    </p>

    <h2>Hesabın</h2>
    <ul>
      <li>Kayıt olurken doğru bir e-posta adresi kullanmalısın.</li>
      <li>Şifreni kimseyle paylaşmamalısın; hesabındaki işlemlerden sen sorumlusun.</li>
      <li>Kurallara aykırı kullanımda hesap kapatılabilir.</li>
    </ul>

    <h2>Yorumlar</h2>
    <p>
      Ürün yorumları adınla birlikte herkese görünür. Hakaret, kişisel bilgi, reklam veya ürünle
      ilgisi olmayan içerik içeren yorumlar silinebilir. Yorumlarını hesap sayfandan kendin de
      silebilirsin.
    </p>

    <h2>İçerik</h2>
    <p>
      Koyverse adı, logosu, ürün adları ve metinleri bu proje için hazırlanmıştır. Ürün görselleri
      yapay zekâ ile üretilmiştir ve yalnızca bu projede kullanılır.
    </p>

    <h2>Değişiklikler</h2>
    <p>Bu koşullar gerektiğinde güncellenebilir; güncel metin her zaman bu sayfadadır.</p>

    <p class="text-sm text-muted">
      Bu sayfa ders projesi için hazırlanmış örnek bir metindir; hukuki metin yerine geçmez.
    </p>
  </InfoPageShell>
</template>
