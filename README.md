# Koyverse

Web Programlama dersi dönem projesi: Nuxt 3 ile geliştirilen bir ayakkabı ve çorap mağazası ön yüzü.

> Proje yalnızca eğitim amaçlıdır. Gerçek satış, ödeme veya kargo işlemi yapılmaz.

## Hedef site ve seçim gerekçesi

Referans site: Converse Türkiye. Sayfa yapısı ve alışveriş akışları referans alınır; marka adı, logo, renkler, görseller ve metinler özgündür.

## Teknolojiler

Şu an kurulu: Nuxt 3, Vue 3, TypeScript (strict), Tailwind CSS 4, Pinia, Express 5, Vitest, ESLint, Prettier.

Eklenecek: Firebase.

## Kurulum ve çalıştırma

Gereksinim: Node.js 20.19+ veya 22.12+

```bash
npm install
```

Ardından iki ayrı terminalde:

```bash
npm run api
npm run dev
```

API http://localhost:3001/api, uygulama http://localhost:3000 adresinde açılır. Bileşen kütüphanesi `/dev/components`, API ve store denemesi `/dev/stores` adresindedir. Giriş ve kayıt için Firebase ayarı gerekir (aşağıya bak). Ayar yoksa site misafir olarak çalışır; giriş formu "Firebase ayarları eksik" der.

## Firebase kurulumu

Anahtarlar repoya konmaz. Her geliştirici kendi `.env` dosyasını oluşturur:

1. [Firebase konsolunda](https://console.firebase.google.com) bir proje aç.
2. Authentication > Sign-in method bölümünde **E-posta/Şifre** yöntemini aç.
3. Firestore Database oluştur.
4. Proje ayarlarından bir **web uygulaması** ekle ve verilen yapılandırma değerlerini `.env.example` dosyasını `.env` adıyla kopyalayıp `NUXT_PUBLIC_FIREBASE_*` satırlarına yaz.
5. `firestore.rules` dosyasının içeriğini Firestore > Rules sekmesine yapıştırıp yayımla (veya `npx firebase deploy --only firestore:rules`).
6. `npm run dev` sunucusunu yeniden başlat.

Firebase'in web yapılandırması tarayıcıya gönderilir; gizli değildir. Veriyi koruyan şey `firestore.rules` kurallarıdır.

### Emülatörle çalışmak

Gerçek proje olmadan denemek için `.env` içinde `NUXT_PUBLIC_FIREBASE_EMULATOR=true` yazıp ayrı bir terminalde `npm run emulators` çalıştır (Java gerekir). Emülatördeki kullanıcılar ve belgeler kapatınca silinir.

### Veri modeli

| Koleksiyon        | Belge kimliği | İçerik                                     |
| ----------------- | ------------- | ------------------------------------------ |
| `users/{uid}`     | Kullanıcı uid | Ad, e-posta, kayıt tarihi                  |
| `carts/{uid}`     | Kullanıcı uid | Sepet satırları (en fazla 50), güncellenme |
| `favorites/{uid}` | Kullanıcı uid | Favori ürün slug'ları (en fazla 200)       |

Misafirin sepeti ve favorileri `localStorage`'da durur. Girişte bunlar hesaptaki kayıtla birleştirilir (aynı satırın adetleri toplanır), Firestore'a yazılır ve `localStorage`'dan silinir. Oturum açıkken her değişiklik Firestore'a kaydedilir; çıkışta sepet bu cihazdan temizlenir.

### Güvenlik kuralları

- Her belgenin kimliği kullanıcının uid'sidir; kural `request.auth.uid == uid` şartıyla yalnızca sahibine okuma ve yazma izni verir.
- Giriş yapmamış biri hiçbir belgeye erişemez; kurallarda adı geçmeyen her yol kapalıdır.
- Kural istemciye güvenmez: belgede yalnızca izin verilen alanlar olabilir, listelerin boyutu sınırlıdır, tarih sunucu zamanı olmalıdır, profildeki e-posta oturumdaki e-postayla aynı olmalıdır ve profile `role` gibi bir alan eklenemez.
- `npm run test:rules` bu kuralları emülatörde 12 senaryoyla dener.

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
components/
  atoms/        En küçük arayüz parçaları
  molecules/    Atomların birleşimi
  organisms/    Bağımsız arayüz bölümleri
  templates/    Sayfa içi yerleşim iskeletleri
api/
  data/         Katalog ve ana sayfa JSON dosyaları
  src/          Express uygulaması
  tests/        API ve veri testleri
types/          API ve ön yüzün ortak tipleri
public/         Logo, ürün ve banner görselleri
assets/css/     Tasarım token'ları
stores/         Pinia store'ları
composables/    API istemcisi, URL tabanlı listeleme ve satın alma mantığı
error.vue       404 ve genel hata sayfası
plugins/        Firebase, localStorage ve Firestore eşitleme eklentileri
middleware/     Hesap (auth) ve misafir (guest) yönlendirmeleri
tests/          Ön yüz birim testleri ve Firestore kural testleri
utils/          Fiyat biçimleme ve menü tanımları
layouts/        Nuxt layout'ları
pages/          Dosya tabanlı rotalar
```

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

`/products/filters`, sıralama ve sayfalama dışındaki aynı parametreleri kabul eder.

Bilinmeyen slug 404, hatalı veya bilinmeyen parametre 400 döner:

```json
{
  "error": {
    "code": "BAD_REQUEST",
    "message": "Sorgu parametreleri hatalı.",
    "details": [{ "field": "page", "message": "Tam sayı ve en az 1 olmalı." }]
  }
}
```

Port `API_PORT`, izin verilen ön yüz adresi `CORS_ORIGIN` ortam değişkeniyle değiştirilebilir. Ürünler ve markalar bu proje için hazırlanmış örneklerdir. Ürün modelleri yapay zekâ ile üretilmiştir; her modelin renkleri tek bir yeşil görselden betikle boyanır. Adresteki `{color}` yerine rengin slug değeri gelir: `bot-1-{color}.webp`.

## Pinia store'ları

| Store       | Sorumluluğu                                                                   |
| ----------- | ----------------------------------------------------------------------------- |
| `products`  | Ürün listesi, filtre, sıralama, sayfa, seçili ürün, yükleniyor ve hata durumu |
| `cart`      | Sepet satırları, adet, indirim ve toplam                                      |
| `favorites` | Favori ürünlerin slug'ları                                                    |
| `ui`        | Sepet çekmecesi ve mobil menü                                                 |
| `auth`      | Oturum, kayıt, giriş, çıkış, şifre sıfırlama ve eşitleme durumu               |

## Sayfalar ve render modları

| Sayfa               | Rota               | Mod | Gerekçe                                        |
| ------------------- | ------------------ | --- | ---------------------------------------------- |
| Ana sayfa           | `/`                | SSR | SEO; kampanyalar sık değişir                   |
| Kadın, Erkek, Çocuk | `/[audience]`      | SSR | SEO; ürün ve stok sık değişir                  |
| Kategori            | `/kategori/[slug]` | SSR | SEO; filtreler URL'den okunur                  |
| Kampanya            | `/kampanya/[slug]` | SSR | SEO; içerik dönemseldir                        |
| Marka               | `/marka/[slug]`    | SSR | SEO                                            |
| Arama               | `/arama`           | SSR | Sonuç sorguya göre değişir, önceden üretilemez |
| Ürün detay          | `/urun/[slug]`     | SSR | SEO; fiyat ve stok güncel olmalı               |
| Sepet               | `/sepet`           | CSR | Kişiye özel veri, yalnızca tarayıcıda durur    |
| Favoriler           | `/favoriler`       | CSR | Kişiye özel veri, yalnızca tarayıcıda durur    |
| Giriş, kayıt        | `/giris`, `/kayit` | CSR | Oturum yalnızca tarayıcıda bilinir             |
| Şifremi unuttum     | `/sifremi-unuttum` | CSR | Oturum yalnızca tarayıcıda bilinir             |
| Hesabım             | `/hesap`           | CSR | Kişiye özel veri; giriş yapmayan yönlendirilir |
| Hata ve 404         | `error.vue`        | -   | Bulunamayan sayfa gerçek 404 kodu döner        |

## Bilinen eksikler

- Ödeme ve bilgilendirme sayfaları henüz eklenmedi; bağlantıları 404 sayfasını açar.
- Ürün yorumları Firebase ile birlikte eklenecek.
