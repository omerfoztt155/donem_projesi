# Koyverse

Web Programlama dersi dönem projesi: Nuxt 3 ile geliştirilen bir ayakkabı ve giyim mağazası ön yüzü.

> Proje yalnızca eğitim amaçlıdır. Gerçek satış, ödeme veya kargo işlemi yapılmaz.

## Hedef site ve seçim gerekçesi

Referans site: Converse Türkiye. Sayfa yapısı ve alışveriş akışları referans alınır; marka adı, logo, renkler, görseller ve metinler özgündür.

## Teknolojiler

Şu an kurulu: Nuxt 3, Vue 3, TypeScript (strict), ESLint, Prettier.

Eklenecek: Pinia, Express, Firebase.

## Kurulum ve çalıştırma

Gereksinim: Node.js 20.19+ veya 22.12+

```bash
npm install
npm run dev
```

Uygulama http://localhost:3000 adresinde açılır. `.env.example` dosyası ileride gerekecek ortam değişkenlerini listeler; şu an `.env` gerekmez.

## Komutlar

| Komut                  | Açıklama                          |
| ---------------------- | --------------------------------- |
| `npm run dev`          | Geliştirme sunucusu               |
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
layouts/        Nuxt layout'ları
pages/          Dosya tabanlı rotalar
```

## Sayfalar ve render modları

_Sayfalar eklendikçe doldurulacak._

| Sayfa | Rota | Mod | Gerekçe |
| ----- | ---- | --- | ------- |

## Bilinen eksikler

- Proje kurulum aşamasındadır; mağaza sayfaları henüz eklenmedi.
