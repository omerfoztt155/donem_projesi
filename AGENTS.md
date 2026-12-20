# AGENTS.md

Bu dosya, projede çalışan yapay zeka ajanlarının uyması gereken kuralları tanımlar.

## Proje

Koyverse, Converse Türkiye'nin sayfa yapısını ve alışveriş akışlarını referans alan bir eğitim projesidir. Arayüz dili Türkçedir.

## Teknoloji yığını

- Nuxt 3 ve Vue 3 (Nuxt 4'e yükseltilmez)
- TypeScript, strict mod
- Pinia: global durum
- Express ve yerel JSON dosyaları: katalog verisi (`api/`)
- Firebase Auth ve Firestore: kullanıcıya özel veri
- Tailwind CSS 4: tasarım token'ları `assets/css/main.css` içindeki `@theme` bölümünde
- ESLint ve Prettier

## Atomic Design

| Katman   | Konum                                | Kural                                             |
| -------- | ------------------------------------ | ------------------------------------------------- |
| Atom     | `components/atoms`                   | Başka bileşen, store veya API kullanmaz           |
| Molecule | `components/molecules`               | Atomları birleştirir; yalnızca prop/emit kullanır |
| Organism | `components/organisms`               | Gerekirse store ve composable kullanabilir        |
| Template | `layouts/` ve `components/templates` | Yalnızca yerleşim ve slot sağlar; veri içermez    |
| Page     | `pages/`                             | Veriyi çeker ve organism'leri bir araya getirir   |

Üst katman alt katmanı kullanır; tersi yasaktır. Bir atom molecule'ü, bir molecule organism'i içe aktaramaz.

## İsimlendirme

- Kod ve dosya adları İngilizce, arayüz metinleri Türkçe yazılır.
- Bileşenler: PascalCase ve en az iki kelime. Atomlar `Base` ile başlar (`BaseButton.vue`).
- Klasör adı bileşen adına eklenmez: `<BaseButton>`. Bu yüzden bileşen adları proje genelinde benzersiz olmalıdır.
- Composable: `useCart.ts`. Store: `stores/cart.ts` içinde `useCartStore`.
- Sayfa ve rota dosyaları: kebab-case.

## Tasarım

- Renk, yazı ve kırılım değerleri yalnızca token olarak tanımlanır; bileşene doğrudan renk kodu yazılmaz. Ürün renkleri veriden gelir.
- Başlık ve ürün adları `title` sınıfını (italik serif), diğer bütün metinler ve düğmeler Arial kullanır. Logo yazısı `public/images/wordmark.png` maskesidir; rengi bulunduğu yerin yazı renginden gelir.
- Yazı `ink`, ana buton `primary`, vurgu `accent`. `accent` zeminin üstünde yazı `on-accent` olur. Siyah `accent`, koyu zeminde yazı rengi olarak kullanılmaz; kontrastı yetersizdir.
- Ürün görselinin adresi `colorImage` ile üretilir; seçili renk `{color}` yerine yazılır. Veriye yeni renk eklenirse her model için o rengin görseli de üretilir.
- Kartlar ve kutular köşeli dikdörtgendir. Kategori kutuları ve renk seçenekleri `hex`, buton, rozet ve bedenler `hex-wide` kullanır.
- `hex` sınıfları tıklanan öğeye değil içindeki öğeye verilir; yoksa odak çerçevesi kesilir.
- Yeni bileşen `/dev/components` sayfasına bütün durumlarıyla eklenir.

## TypeScript ve Vue

- Bileşenler `<script setup lang="ts">` ile yazılır; Options API kullanılmaz.
- `any` yasaktır. Bilinmeyen veri `unknown` ile alınır ve daraltılır.
- Ortak tipler `types/` klasöründe tutulur; API ve ön yüz aynı tipleri kullanır.
- Prop ve emit tanımları tiplidir.

## Veri ve render

- Express API'ye yalnızca `useApi` üzerinden istek atılır. Yeni uç için buraya tipli bir fonksiyon eklenir.
- Birden çok bileşenin paylaştığı durum store'da, tek bileşenin durumu `ref` olarak bileşende tutulur.
- Store'lar hatayı fırlatmaz; `error` alanına Türkçe mesaj yazar.
- Filtre, sıralama ve sayfa numarasının kaynağı URL'dir: `useListingQuery` okur ve yazar, `useProductListing` yükler. Bu değerler store'da ayrıca değiştirilmez.
- Bulunamayan kayıt `error.vue` üzerinden gerçek 404 durum koduyla gösterilir.
- `localStorage` yalnızca `plugins/persist-stores.client.ts` içinde, hidrasyon bittikten sonra okunur.
- Herkese açık katalog sayfaları SSR, bilgilendirme sayfaları prerender, kullanıcıya özel sayfalar CSR çalışır.
- Render modu `nuxt.config.ts` içindeki `routeRules` ile belirlenir.
- Veri çeken her sayfada yükleme, hata ve boş durum bulunur.

## Yapılmaması gerekenler

- Referans sitenin logosunu, fotoğraflarını, metinlerini veya marka renklerini kopyalamak
- Referans sitenin API'lerine istek atmak veya siteyi taramak
- Gizli anahtarları koda, repoya veya ajan bağlamına koymak
- `json-server` gibi hazır API araçları kullanmak
- Var olduğu doğrulanmamış paket veya API kullanmak
- Tip veya lint hatalarını yorum satırıyla susturmak
- Git commit veya push yapmak; bunları proje sahibi yapar

## İş bitmeden önce

1. `npm run lint`
2. `npm run format:check`
3. `npm run typecheck`
4. `npm test`
5. Değişikliği tarayıcıda kontrol et

## Commit mesajları

Conventional Commits kullanılır: `feat(cart): add quantity stepper`. Her commit tek bir amaca hizmet eder.
