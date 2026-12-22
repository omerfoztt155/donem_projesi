<script setup lang="ts">
import type { FaqGroup } from '~/types/content'

const description = 'Sipariş, kargo, iade, beden ve hesap hakkında sık sorulan sorular.'
useSeoMeta({
  title: 'Sık Sorulan Sorular',
  description,
  ogTitle: 'Sık Sorulan Sorular',
  ogDescription: description,
})

const groups: FaqGroup[] = [
  {
    title: 'Sipariş ve ödeme',
    entries: [
      {
        question: 'Nasıl sipariş verebilirim?',
        answer:
          'Ürünün rengini ve bedenini seçip sepete ekle, ardından sepetten ödeme adımlarına geç. Sipariş verebilmek için giriş yapman gerekir.',
      },
      {
        question: 'Hangi ödeme yöntemleri var?',
        answer:
          'Kart ile ödeme yapılabilir. Bu site bir ders projesi olduğu için ödeme yalnızca canlandırılır; kart bilgin hiçbir yere kaydedilmez ve ücret alınmaz.',
      },
      {
        question: 'Siparişimi nereden takip ederim?',
        answer: 'Hesabım sayfasındaki Siparişlerim bölümünde bütün siparişlerini görebilirsin.',
      },
    ],
  },
  {
    title: 'Kargo',
    entries: [
      {
        question: 'Kargo ücreti ne kadar?',
        answer: `${formatPrice(FREE_SHIPPING_LIMIT)} ve üzeri siparişlerde kargo ücretsizdir. Altındaki siparişlerde kargo ücreti ${formatPrice(SHIPPING_FEE)} olarak sepette gösterilir.`,
      },
      {
        question: 'Siparişim ne zaman gelir?',
        answer:
          'Siparişler 1 iş günü içinde hazırlanır ve genellikle 2-4 iş gününde teslim edilir.',
      },
    ],
  },
  {
    title: 'İade ve değişim',
    entries: [
      {
        question: 'Ürünü iade edebilir miyim?',
        answer:
          'Teslimattan sonraki 30 gün içinde, giyilmemiş ve kutusu bozulmamış ürünleri iade edebilirsin. Ayrıntılar İade ve Değişim sayfasında.',
      },
      {
        question: 'Bedeni olmadı, değiştirebilir miyim?',
        answer: 'Evet. Stokta varsa aynı ürünün başka bedeniyle bir kez ücretsiz değişim yapılır.',
      },
    ],
  },
  {
    title: 'Ürün ve beden',
    entries: [
      {
        question: 'Hangi bedeni seçmeliyim?',
        answer:
          'Ürünlerimiz standart kalıptır; her zaman giydiğin numarayı seçebilirsin. Ayağın genişse "Geniş Kalıp" etiketli modellere bak.',
      },
      {
        question: 'Bedenin üstü çizili, ne demek?',
        answer: 'Çizili beden o renkte tükenmiş demektir. Başka bir renkte stokta olabilir.',
      },
    ],
  },
  {
    title: 'Hesap',
    entries: [
      {
        question: 'Giriş yapmadan alışveriş yapabilir miyim?',
        answer:
          'Ürünleri sepete ve favorilere giriş yapmadan ekleyebilirsin; bunlar bu tarayıcıda saklanır. Giriş yaptığında hesabındakilerle birleştirilir. Sipariş vermek için giriş gerekir.',
      },
      {
        question: 'Şifremi unuttum, ne yapmalıyım?',
        answer:
          'Giriş sayfasındaki "Şifremi unuttum" bağlantısından e-posta adresini yaz; şifreni yenilemen için bir bağlantı gönderilir.',
      },
    ],
  },
]
</script>

<template>
  <InfoPageShell
    title="Sık Sorulan Sorular"
    intro="Aradığın cevabı bulamazsan bize yaz."
    :links="infoNavigation"
  >
    <section v-for="group in groups" :key="group.title" class="mb-8">
      <h2>{{ group.title }}</h2>
      <AccordionItem v-for="entry in group.entries" :key="entry.question" :title="entry.question">
        <p class="mb-0!">{{ entry.answer }}</p>
      </AccordionItem>
    </section>
    <p>
      Başka bir sorun mu var? <NuxtLink to="/iletisim">İletişim formundan</NuxtLink> yazabilirsin.
    </p>
  </InfoPageShell>
</template>
