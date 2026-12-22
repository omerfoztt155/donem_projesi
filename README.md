# Koyverse

Web Programlama dersi dönem projesi: Nuxt 3 ile geliştirilen, ayakkabı ve çorap satan bir mağaza ön yüzü. Katalog verisi öğrencinin yazdığı Express API'den, kullanıcıya özel veri (hesap, sepet, favoriler, siparişler, adresler, yorumlar) Firebase'den gelir.

> Proje yalnızca eğitim amaçlıdır. Gerçek satış, ödeme veya kargo işlemi yapılmaz; ödeme adımı canlandırılır ve kart bilgisi hiçbir yere kaydedilmez.

![Ana sayfa](docs/screenshots/ana-sayfa.jpg)

## Hedef site ve seçim gerekçesi

Referans site **Converse Türkiye**'dir. Seçim gerekçesi:

- Ana sayfa, kadın/erkek/çocuk listeleri, kategori, kampanya, arama, ürün detay, sepet ve hesap sayfalarıyla dersin istediği sayfa çeşitliliğini karşılar.
- Ürün detayında renk ve beden varyantları, listelerde çok boyutlu filtreler bulunur; bu, URL tabanlı filtreleme ve varyant seçimi için iyi bir alıştırmadır.

Referans alınan yalnızca **sayfa yapısı ve alışveriş akışlarıdır**. Marka adı (Koyverse), logo, renk paleti, ürün adları, metinler ve görseller bu proje için üretilmiştir. Referans sitenin API'lerine istek atılmaz, site taranmaz.

## Ekran görüntüleri

| Ürün listesi                                   | Ürün detayı                                      |
| ---------------------------------------------- | ------------------------------------------------ |
| ![Liste](docs/screenshots/liste.jpg)           | ![Ürün detayı](docs/screenshots/urun-detay.jpg)  |
| **Mini sepet**                                 | **Sepet**                                        |
| ![Mini sepet](docs/screenshots/mini-sepet.jpg) | ![Sepet](docs/screenshots/sepet.jpg)             |
| **Giriş**                                      | **Hesabım**                                      |
| ![Giriş](docs/screenshots/giris.jpg)           | ![Hesabım](docs/screenshots/hesap.jpg)           |
| **Ödeme**                                      | **Siparişlerim**                                 |
| ![Ödeme](docs/screenshots/odeme.jpg)           | ![Siparişlerim](docs/screenshots/siparisler.jpg) |

<p>
  <img src="docs/screenshots/mobil-ana-sayfa.jpg" alt="Mobil ana sayfa" width="260" />
  <img src="docs/screenshots/mobil-urun.jpg" alt="Mobil ürün detayı" width="260" />
</p>

## Teknolojiler

| Alan         | Kullanılan                                                                |
| ------------ | ------------------------------------------------------------------------- |
| Ön yüz       | Nuxt 3.21, Vue 3.5 (Composition API, `<script setup>`), TypeScript strict |
| Durum        | Pinia 3 (setup store'ları)                                                |
| Stil         | Tailwind CSS 4; renk ve yazı token'ları `assets/css/main.css` içinde      |
| Katalog API  | Express 5, yerel JSON dosyaları                                           |
| Kullanıcı    | Firebase Authentication (e-posta/şifre), Cloud Firestore                  |
| Test         | Vitest, `@firebase/rules-unit-testing`, Firebase emülatörü                |
| Kod kalitesi | ESLint 9 (`@nuxt/eslint`), Prettier                                       |

## Mimari

```mermaid
flowchart LR
  subgraph API["Express API (api/, port 3001)"]
    JSON[("api/data/*.json<br/>ürün, kategori, marka,<br/>kampanya, ana sayfa")] --> EX["Express uçları<br/>filtre, sıralama, sayfalama"]
  end

  subgraph NUXT["Nuxt uygulaması (port 3000)"]
    EX -- HTTP GET --> USEAPI["useApi<br/>(composables)"]
    USEAPI --> STORES["Pinia store'ları<br/>products · cart · favorites · ui · auth"]
    URL["Adres çubuğu<br/>?category=&sort=&page="] <--> LQ["useListingQuery<br/>useProductListing"]
    LQ --> STORES
    STORES --> COMP["Bileşenler<br/>pages → organisms → molecules → atoms"]
    LS[("localStorage<br/>misafir sepeti")] <--> PERSIST["persist-stores.client.ts"]
    PERSIST <--> STORES
  end

  subgraph FB["Firebase"]
    AUTH["Authentication"]
    FS[("Firestore<br/>users · carts · favorites<br/>orders · addresses · reviews")]
  end

  AUTH -- oturum olayı --> FBPLUGIN["firebase.client.ts"] --> STORES
  FS <-- "user-data.client.ts<br/>girişte birleştir, değişince yaz" --> STORES
  FS <-- "useOrders · useAddresses<br/>useReviews" --> COMP
```

- **Katalog** herkese açıktır: JSON dosyaları Express'te filtrelenir, `useApi` ile çekilir ve store'a yazılır. Bileşenler `$fetch` veya Firebase'i doğrudan çağırmaz.
- **Filtre, sıralama ve sayfa** adres çubuğunda tutulur. `useListingQuery` okuyup yazar, `useProductListing` yükler. Paylaşılan bağlantı aynı listeyi açar.
- **Kullanıcı verisi**: misafirin sepeti `localStorage`'dadır. Giriş yapınca hesaptaki sepetle birleştirilir ve Firestore'a geçer; çıkışta cihazdan temizlenir.
- **Sipariş, adres ve yorumlar** yalnızca ilgili sayfada gerektiği için store'a değil, Firestore'u doğrudan okuyan composable'lara (`useOrders`, `useAddresses`, `useReviews`) konuldu. Bu composable'lar hata fırlatmaz, `{ data, error }` döner.
- **Ödeme** için giriş zorunludur. Misafir "Ödemeye geç" deyince giriş penceresi açılır; girişten sonra ödeme sayfasına dönülür.

## Kurulum ve çalıştırma

Gereksinim: Node.js 20.19+ veya 22.12+. Firebase emülatörü için ayrıca Java 11+.

```bash
git clone https://github.com/omerfoztt155/donem_projesi.git
cd donem_projesi
npm install
```

İki ayrı terminalde:

```bash
npm run api   # Express API: http://localhost:3001/api
npm run dev   # Uygulama:    http://localhost:3000
```

Bileşen kütüphanesi `/dev/components`, API ve store denemesi `/dev/stores` adresindedir.

Firebase ayarı yoksa site misafir olarak çalışır: katalog, sepet ve favoriler kullanılabilir, giriş formu "Firebase ayarları eksik" der.

## Ortam değişkenleri

`.env.example` dosyasını `.env` adıyla kopyalayıp doldur. `.env` repoya girmez.

| Değişken                                   | Varsayılan                  | Açıklama                                                         |
| ------------------------------------------ | --------------------------- | ---------------------------------------------------------------- |
| `NUXT_PUBLIC_API_BASE`                     | `http://localhost:3001/api` | Express API adresi                                               |
| `NUXT_PUBLIC_FIREBASE_API_KEY`             | boş                         | Firebase web uygulaması yapılandırması                           |
| `NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN`         | boş                         | 〃                                                               |
| `NUXT_PUBLIC_FIREBASE_PROJECT_ID`          | boş                         | 〃                                                               |
| `NUXT_PUBLIC_FIREBASE_STORAGE_BUCKET`      | boş                         | 〃                                                               |
| `NUXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | boş                         | 〃                                                               |
| `NUXT_PUBLIC_FIREBASE_APP_ID`              | boş                         | 〃                                                               |
| `NUXT_PUBLIC_FIREBASE_EMULATOR`            | `false`                     | `true`: gerçek proje yerine yerel emülatöre bağlanır             |
| `API_PORT`                                 | `3001`                      | Express'in dinlediği port; API başlatılırken terminalden verilir |
| `CORS_ORIGIN`                              | `http://localhost:3000`     | İzin verilen ön yüz adresleri, virgülle ayrılır; API tarafı      |

## Firebase kurulumu

1. [Firebase konsolunda](https://console.firebase.google.com) bir proje aç.
2. Authentication > Sign-in method bölümünde **E-posta/Şifre** yöntemini aç.
3. Firestore Database oluştur.
4. Proje ayarlarından bir **web uygulaması** ekle; verilen değerleri `.env` içindeki `NUXT_PUBLIC_FIREBASE_*` satırlarına yaz.
5. `firestore.rules` içeriğini Firestore > Rules sekmesine yapıştırıp yayımla (veya `npx firebase deploy --only firestore:rules`).
6. `npm run dev` sunucusunu yeniden başlat.

Firebase'in web yapılandırması tarayıcıya gönderilir; gizli değildir. Veriyi koruyan şey `firestore.rules` kurallarıdır.

### Emülatörle çalışmak

Gerçek proje olmadan denemek için `.env` içinde `NUXT_PUBLIC_FIREBASE_EMULATOR=true` yazıp ayrı bir terminalde `npm run emulators` çalıştır. Emülatördeki kullanıcılar ve belgeler kapatınca silinir.

### Veri modeli

| Koleksiyon                    | Belge kimliği     | İçerik                                                           |
| ----------------------------- | ----------------- | ---------------------------------------------------------------- |
| `users/{uid}`                 | Kullanıcı uid     | Ad, e-posta, kayıt tarihi                                        |
| `users/{uid}/addresses/{id}`  | Rastgele          | Kayıtlı teslimat adresi (en fazla 10)                            |
| `carts/{uid}`                 | Kullanıcı uid     | Sepet satırları (en fazla 50), güncellenme                       |
| `favorites/{uid}`             | Kullanıcı uid     | Favori ürün slug'ları (en fazla 200)                             |
| `orders/{id}`                 | Rastgele          | Sahibi (`userId`), ürünler, adres, kargo, tutarlar, durum, tarih |
| `reviews/{productSlug}_{uid}` | Ürün ve kullanıcı | Puan (1-5), yorum metni, görünen ad, ürün adı, tarih             |

### Güvenlik kuralları

- Profil, sepet, favori ve adreslerde yol kullanıcının uid'sini içerir; kural `request.auth.uid == uid` şartıyla yalnızca sahibine okuma ve yazma izni verir.
- Siparişte sahibi `userId` alanındadır. Sipariş yalnızca sahibi tarafından okunur, liste sorgusu da `where('userId', '==', uid)` olmadan çalışmaz. Verilen sipariş değiştirilemez ve silinemez; ödeme alanında yalnızca `{ method: 'card' }` bulunabilir, yani kart bilgisi yazılamaz. Toplamın ürünler, indirim ve kargoyla tutarlı olması da kuralda denetlenir.
- Yorumları herkes okur; yalnızca sahibi yazar, düzenler ve siler. Belge kimliği `ürün_uid` olmak zorunda olduğu için bir kullanıcı bir ürüne tek yorum yazar. Puan 1-5 arası tam sayı, metin 10-500 karakterdir.
- Yorumlar dışında giriş yapmamış biri hiçbir belgeye erişemez; kurallarda adı geçmeyen her yol kapalıdır.
- Kural istemciye güvenmez: belgede yalnızca izin verilen alanlar olabilir, listelerin boyutu sınırlıdır, tarih sunucu zamanı olmalıdır, profildeki e-posta oturumdaki e-postayla aynı olmalıdır ve profile `role` gibi bir alan eklenemez.
- `npm run test:rules` bu kuralları emülatörde 24 senaryoyla dener.

## Komutlar

| Komut                  | Açıklama                                 |
| ---------------------- | ---------------------------------------- |
| `npm run dev`          | Geliştirme sunucusu                      |
| `npm run api`          | Express API sunucusu                     |
| `npm test`             | API, veri ve yardımcı fonksiyon testleri |
| `npm run test:rules`   | Firestore kural testleri (emülatörde)    |
| `npm run emulators`    | Firebase Auth ve Firestore emülatörü     |
| `npm run build`        | Üretim derlemesi                         |
| `npm run generate`     | Statik HTML üretimi                      |
| `npm run typecheck`    | TypeScript tip kontrolü                  |
| `npm run lint`         | ESLint kontrolü                          |
| `npm run format`       | Dosyaları Prettier ile biçimlemek        |
| `npm run format:check` | Biçim kontrolü                           |

## Klasör yapısı

```text
api/
  data/           Katalog ve ana sayfa JSON dosyaları (104 ürün, 10 kategori, 8 marka)
  src/            Express uygulaması: uçlar, sorgu doğrulama, hata yanıtları
  tests/          API ve veri testleri
assets/css/       Tailwind token'ları (@theme) ve ortak sınıflar
components/
  atoms/          Tek parça arayüz öğeleri: BaseButton, BaseInput, BasePrice ...
  molecules/      Atomların birleşimi: ProductCard, FormField, CartLine ...
  organisms/      Bağımsız bölümler: AppHeader, CartDrawer, LoginForm ...
  templates/      Sayfa iskeletleri: InfoPageShell (bilgilendirme sayfaları)
composables/      useApi, useListingQuery, useProductListing, useProductPurchase,
                  useCheckout, useOrders, useAddresses, useReviews, useToast
docs/screenshots/ README ekran görüntüleri
layouts/          default (header + footer), auth (sade giriş düzeni),
                  checkout (sade ödeme düzeni), account (hesap menülü düzen)
middleware/       auth (hesap ve ödeme), guest (giriş yapmışı yönlendirir),
                  cart-not-empty (boş sepetle ödemeye girilmez)
pages/            Dosya tabanlı rotalar
plugins/          Firebase, localStorage ve Firestore eşitleme eklentileri (*.client.ts)
public/images/    Logo, yazı maskesi, ürün ve banner görselleri
stores/           Pinia store'ları
tests/            Ön yüz birim testleri ve Firestore kural testleri
types/            API ve ön yüzün ortak tipleri
utils/            Saf yardımcılar: fiyat, görsel adresi, form doğrulama, sepet birleştirme
error.vue         404 ve genel hata sayfası
firestore.rules   Firestore güvenlik kuralları
```

## Atomic Design

| Katman   | Konum                              | Kural                                                | Örnek                      |
| -------- | ---------------------------------- | ---------------------------------------------------- | -------------------------- |
| Atom     | `components/atoms`                 | Başka bileşen, store veya API kullanmaz              | `BaseButton`, `BasePrice`  |
| Molecule | `components/molecules`             | Atomları birleştirir; yalnızca prop ve emit kullanır | `ProductCard`, `FormField` |
| Organism | `components/organisms`             | Gerekirse store ve composable kullanır               | `CartDrawer`, `LoginForm`  |
| Template | `layouts/`, `components/templates` | Yalnızca yerleşim ve slot sağlar                     | `account`, `InfoPageShell` |
| Page     | `pages/`                           | Veriyi çeker, organism'leri bir araya getirir        | `urun/[slug].vue`          |

Bütün bileşenler ve durumları `/dev/components` sayfasında görülebilir.

## Express API

Temel adres: `http://localhost:3001/api`. Bütün uçlar GET ile çalışır.

| Uç                                 | Açıklama                                        |
| ---------------------------------- | ----------------------------------------------- |
| `/products`                        | Filtreli, sıralı ve sayfalı ürün listesi        |
| `/products/filters`                | Filtre seçenekleri ve ürün sayıları             |
| `/products/:slug`                  | Ürün detayı                                     |
| `/products/:slug/related`          | Benzer ürünler                                  |
| `/categories`, `/categories/:slug` | Kategori listesi ve detayı                      |
| `/brands`, `/brands/:slug`         | Marka listesi ve detayı                         |
| `/campaigns`, `/campaigns/:slug`   | Kampanya listesi ve detayı                      |
| `/search/suggestions?q=bot`        | Arama önerileri                                 |
| `/home`                            | Duyurular, bannerlar ve öne çıkan koleksiyonlar |

`/products` parametreleri:

| Parametre                                | Değer                                                                                |
| ---------------------------------------- | ------------------------------------------------------------------------------------ |
| `category`, `brand`, `campaign`, `color` | Slug; virgülle birden çok seçilebilir                                                |
| `gender`                                 | `women`, `men`, `unisex`, `kids`; kadın ve erkek listeleri unisex ürünleri de içerir |
| `size`                                   | Beden; yalnızca stokta olanlar eşleşir                                               |
| `minPrice`, `maxPrice`                   | TL aralığı; indirim varsa indirimli fiyata bakılır                                   |
| `onSale`                                 | `true` veya `false`                                                                  |
| `slug`                                   | Virgülle ayrılmış ürün slug'ları; bilinmeyen atlanır                                 |
| `search`                                 | Ürün, kategori, marka ve renk adlarında arama                                        |
| `sort`                                   | `recommended`, `price-asc`, `price-desc`, `newest`, `best-selling`                   |
| `page`, `pageSize`                       | Varsayılan 1 ve 24; `pageSize` en fazla 60                                           |

`/products/filters`, sıralama ve sayfalama dışındaki aynı parametreleri kabul eder. Bilinmeyen slug 404, hatalı veya bilinmeyen parametre 400 döner:

```json
{
  "error": {
    "code": "BAD_REQUEST",
    "message": "Sorgu parametreleri hatalı.",
    "details": [{ "field": "page", "message": "Tam sayı ve en az 1 olmalı." }]
  }
}
```

### Ürün verisi ve görseller

Ürünler, markalar ve kategoriler bu proje için hazırlanmış örneklerdir. 15 ayakkabı ve çorap modeli Google Gemini ile yeşil renkte, markasız olarak üretildi. Her modelin 12 rengi, proje dışında tutulan bir `sharp` betiğiyle bu tek görselden boyandı. Ürün görselinin adresi bir şablondur; `{color}` yerine seçili rengin slug değeri gelir: `/images/products/bot-1-{color}.webp`.

## Pinia store'ları

| Store       | Sorumluluğu                                                                 |
| ----------- | --------------------------------------------------------------------------- |
| `products`  | Ürün listesi, filtre seçenekleri, seçili ürün, yükleniyor ve hata durumu    |
| `cart`      | Sepet satırları, adet, indirim, kargo ve ödenecek tutar                     |
| `favorites` | Favori ürünlerin slug'ları                                                  |
| `ui`        | Çekmeceler, mobil menü, filtre paneli, giriş penceresi ve veri hazır durumu |
| `auth`      | Oturum, kayıt, giriş, çıkış, şifre sıfırlama ve Firestore eşitleme durumu   |

Store'lar hata fırlatmaz; `error` alanına Türkçe mesaj yazar ve sayfa bunu gösterir.

## Sayfalar ve render modları

Render modu `nuxt.config.ts` içindeki `routeRules` ile belirlenir.

| Sayfa                     | Rota                                                             | Mod | Gerekçe                                        |
| ------------------------- | ---------------------------------------------------------------- | --- | ---------------------------------------------- |
| Ana sayfa                 | `/`                                                              | SSR | SEO; kampanyalar sık değişir                   |
| Kadın, Erkek, Çocuk       | `/kadin`, `/erkek`, `/cocuk`                                     | SSR | SEO; ürün ve stok sık değişir                  |
| Kategori                  | `/kategori/[slug]`                                               | SSR | SEO; filtreler URL'den okunur                  |
| Kampanya                  | `/kampanya/[slug]`                                               | SSR | SEO; içerik dönemseldir                        |
| Marka                     | `/marka/[slug]`                                                  | SSR | SEO                                            |
| Arama                     | `/arama`                                                         | SSR | Sonuç sorguya göre değişir, önceden üretilemez |
| Ürün detay                | `/urun/[slug]`                                                   | SSR | SEO; fiyat ve stok güncel olmalı               |
| Sepet                     | `/sepet`                                                         | CSR | Kişiye özel veri                               |
| Favoriler                 | `/favoriler`                                                     | CSR | Kişiye özel veri                               |
| Giriş, kayıt              | `/giris`, `/kayit`                                               | CSR | Oturum yalnızca tarayıcıda bilinir             |
| Şifremi unuttum           | `/sifremi-unuttum`                                               | CSR | Oturum yalnızca tarayıcıda bilinir             |
| Hesabım, profil           | `/hesap`                                                         | CSR | Kişiye özel veri; giriş yapmayan yönlendirilir |
| Siparişlerim              | `/hesap/siparisler`, `/[id]`                                     | CSR | Kişiye özel veri                               |
| Adreslerim, Yorumlarım    | `/hesap/adresler`, `/yorumlar`                                   | CSR | Kişiye özel veri                               |
| Ödeme                     | `/odeme`                                                         | CSR | Giriş zorunlu; boş sepetle açılmaz             |
| Sipariş onayı             | `/siparis/[id]`                                                  | CSR | Yalnızca siparişin sahibi görür                |
| Hakkımızda, SSS, İletişim | `/hakkimizda`, `/yardim`, `/iletisim`                            | SSG | İçerik değişmez; derlemede HTML üretilir       |
| İade, Gizlilik, Koşullar  | `/iade-kosullari`, `/gizlilik-politikasi`, `/kullanim-kosullari` | SSG | 〃                                             |
| Bileşen ve store denemesi | `/dev/components`, `/dev/stores`                                 | SSR | Geliştirme sayfaları, arama motoruna kapalı    |
| Hata ve 404               | `error.vue`                                                      | -   | Bulunamayan kayıt gerçek 404 kodu döner        |

Çekmece ve pencereler: mini sepet, mobil menü, mobil filtre paneli, hızlı ekleme (renk ve beden seçimi), giriş penceresi, adres ve silme onayı pencereleri, bildirimler (toast).

Ürün detayındaki yorumlar Firestore'dan geldiği ve oturuma göre değiştiği için `<ClientOnly>` içinde çizilir; sayfanın kendisi SSR kalır.

Herkese açık sayfalarda `useSeoMeta` ile başlık, açıklama ve Open Graph etiketleri; kişiye özel sayfalarda başlık, açıklama ve `noindex` tanımlıdır. Veri çeken her sayfada yükleme iskeleti, boş durum ve hata durumu bulunur.

## Test ve doğrulama

| Ne                    | Nasıl                                                                                                                              |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| API ve veri           | `npm test`: 46 test (uçlar, hata kodları, ders minimumları 100/10/8)                                                               |
| Yardımcı fonksiyonlar | `npm test`: 30 test (form, adres, kart ve yorum doğrulama, kargo ve tutar, sepet birleştirme, yönlendirme)                         |
| Firestore kuralları   | `npm run test:rules`: 24 senaryo, emülatörde                                                                                       |
| Tip ve biçim          | `npm run typecheck`, `npm run lint`, `npm run format:check`                                                                        |
| Tarayıcı              | Telefon (375), tablet (768) ve masaüstü (1280) genişliğinde elle ve otomatik kontrol; erişilebilirlik taraması (axe-core) ihlalsiz |

## Ders gereksinimleri

| Gereksinim                 | Asgari              | Projede                                                                          |
| -------------------------- | ------------------- | -------------------------------------------------------------------------------- |
| Örnek veri                 | 100 / 10 / 8        | 104 ürün, 10 kategori, 8 marka                                                   |
| Sayfa (`pages/`)           | 15                  | 27 (25 mağaza sayfası + 2 geliştirme sayfası)                                    |
| Layout                     | 4                   | 4 (`default`, `auth`, `checkout`, `account`)                                     |
| Atom / Molecule / Organism | 15 / 12 / 8         | 16 / 21 / 26, ayrıca 1 template bileşeni                                         |
| Pinia store                | 5                   | 5                                                                                |
| Composable                 | 6                   | 9                                                                                |
| Route middleware           | 3                   | 3 (`auth`, `guest`, `cart-not-empty`)                                            |
| Dinamik rota               | 4                   | 7 (`[audience]`, kategori, kampanya, marka, ürün, sipariş onayı, sipariş detayı) |
| Express ucu                | 12                  | 12; `/products` filtre, sıralama ve sayfalama destekler                          |
| Firebase koleksiyonu       | 4                   | 6 (`users`, `users/{uid}/addresses`, `carts`, `favorites`, `orders`, `reviews`)  |
| Render dağılımı            | SSR 6, SSG 4, CSR 2 | SSR 9, SSG 6, CSR 12                                                             |
| Tip / arayüz               | 12                  | 63                                                                               |
| Doğrulanan form            | 4                   | 8 (giriş, kayıt, şifre sıfırlama, iletişim, adres, ödeme, profil, yorum)         |
| Commit                     | 50                  | 58 ve üzeri                                                                      |

## Bilinen sınırlar

- Ödeme canlandırılır: kart doğrulaması yalnızca tarayıcıda yapılır (Luhn, son kullanma, güvenlik kodu), ücret alınmaz ve kart bilgisi Firestore'a yazılmaz.
- Sunucu tarafı kod olmadığı için sipariş tutarı ürün fiyatlarıyla sunucuda karşılaştırılmaz. Kural yalnızca tutarların kendi içinde tutarlı olduğunu denetler. Gerçek bir mağazada fiyat Cloud Functions gibi bir sunucu tarafında hesaplanmalıdır.
- Stok düşülmez, sipariş durumu "Alındı" olarak kalır; kargo takibi ve iptal yoktur.
- İletişim formu mesajı göndermez; gönderim canlandırılır.
- Yorumlar satın alma şartı aranmadan, giriş yapan herkes tarafından yazılabilir.
- Windows'ta `npm run build` sırasında Nuxt'ın kendi prerender önbelleğiyle ilgili bir `WARN ... cache-driver.js` satırı görünür; derlemeyi etkilemez.
