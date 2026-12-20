# Koyverse

Web Programlama dersi dönem projesi: Nuxt 3 ile geliştirilen bir ayakkabı ve giyim mağazası ön yüzü.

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

API http://localhost:3001/api, uygulama http://localhost:3000 adresinde açılır. Bileşen kütüphanesi `/dev/components`, API ve store denemesi `/dev/stores` adresindedir. `.env.example` dosyası ileride gerekecek ortam değişkenlerini listeler; şu an `.env` gerekmez.

## Komutlar

| Komut                  | Açıklama                          |
| ---------------------- | --------------------------------- |
| `npm run dev`          | Geliştirme sunucusu               |
| `npm run api`          | Express API sunucusu              |
| `npm test`             | API ve veri testleri              |
| `npm run build`        | Üretim derlemesi                  |
| `npm run generate`     | Statik HTML üretimi               |
| `npm run typecheck`    | TypeScript tip kontrolü           |
| `npm run lint`         | ESLint kontrolü                   |
| `npm run format`       | Dosyaları Prettier ile biçimlemek |
| `npm run format:check` | Biçim kontrolü                    |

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
public/         Yer tutucu görseller
assets/css/     Tasarım token'ları
stores/         Pinia store'ları
composables/    useApi: API istemcisi
plugins/        Sepet ve favorileri localStorage'a kaydeden eklenti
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

Port `API_PORT`, izin verilen ön yüz adresi `CORS_ORIGIN` ortam değişkeniyle değiştirilebilir. Ürünler, markalar ve görseller bu proje için hazırlanmış örneklerdir.

## Pinia store'ları

| Store       | Sorumluluğu                                                                   |
| ----------- | ----------------------------------------------------------------------------- |
| `products`  | Ürün listesi, filtre, sıralama, sayfa, seçili ürün, yükleniyor ve hata durumu |
| `cart`      | Sepet satırları, adet, indirim ve toplam                                      |
| `favorites` | Favori ürünlerin slug'ları                                                    |
| `ui`        | Sepet çekmecesi ve mobil menü                                                 |
| `auth`      | Kullanıcı; şimdilik iskelet, Firebase ile doldurulacak                        |

## Sayfalar ve render modları

_Sayfalar eklendikçe doldurulacak._

| Sayfa | Rota | Mod | Gerekçe |
| ----- | ---- | --- | ------- |

## Bilinen eksikler

- Proje kurulum aşamasındadır; mağaza sayfaları henüz eklenmedi. Menü bağlantıları bu yüzden 404 verir.
