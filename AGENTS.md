# AGENTS.md

Bu dosya, projede çalışan yapay zeka ajanlarının her görevden önce okuduğu brifingdir. Kural kod ile çelişirse kod yanlış kabul edilir ve düzeltilir; kural eskimişse bu dosya güncellenir.

## Proje

Koyverse, Web Programlama dersi için yapılan bir e-ticaret ön yüzüdür. Converse Türkiye'nin sayfa yapısını ve alışveriş akışlarını referans alır; marka adı, logo, renkler, metinler ve görseller özgündür. Ayakkabı ve çorap satılır. Arayüz dili Türkçedir.

Kapsam: katalog (ana sayfa, kadın/erkek/çocuk, kategori, kampanya, marka, arama, ürün detay), sepet, favoriler, ödeme (canlandırılır, giriş zorunlu), sipariş onayı, giriş, kayıt, şifre sıfırlama, hesap alanı (profil, siparişler, adresler, yorumlar), ürün yorumları, bilgilendirme sayfaları ve 404. Gerçek ödeme, kargo ve stok entegrasyonu yoktur; kart bilgisi hiçbir yere kaydedilmez.

## Teknolojiler ve sürümler

- Nuxt 3.21 ve Vue 3.5, Composition API. Nuxt 4'e yükseltilmez.
- TypeScript, strict mod
- Pinia 3, `@pinia/nuxt` 0.11.2 (Nuxt 3 ile uyumlu son sürüm)
- Tailwind CSS 4: tasarım token'ları `assets/css/main.css` içindeki `@theme` bölümünde
- Express 5 ve yerel JSON dosyaları: katalog verisi (`api/`, port 3001)
- Firebase 13: Authentication (e-posta/şifre) ve Firestore, kullanıcıya özel veri
- Vitest, `@firebase/rules-unit-testing`, `firebase-tools` (emülatör)
- ESLint 9 ve Prettier

## Komutlar

| Komut                                   | Ne yapar                                         |
| --------------------------------------- | ------------------------------------------------ |
| `npm run api`                           | Express API (http://localhost:3001/api)          |
| `npm run dev`                           | Nuxt geliştirme sunucusu (http://localhost:3000) |
| `npm run emulators`                     | Firebase Auth ve Firestore emülatörü             |
| `npm test`                              | API, veri ve `tests/unit` testleri               |
| `npm run test:rules`                    | Firestore kural testleri, emülatörde             |
| `npm run typecheck`                     | Nuxt ve API tip kontrolü                         |
| `npm run lint` / `npm run format:check` | ESLint ve Prettier kontrolü                      |
| `npm run build` / `npm run generate`    | Üretim derlemesi ve statik çıktı                 |

## Klasör haritası

| Yer                    | İçerik                                                                                                                                                                       |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `api/data/*.json`      | Ürün, kategori, marka, kampanya ve ana sayfa verisi                                                                                                                          |
| `api/src/`             | Express uçları, sorgu doğrulama, hata yanıtları                                                                                                                              |
| `api/tests/`           | API ve veri testleri (ders minimumları dahil)                                                                                                                                |
| `components/atoms`     | `Base` ile başlayan tek parça öğeler                                                                                                                                         |
| `components/molecules` | Atomlardan oluşan, yalnızca prop/emit kullanan parçalar                                                                                                                      |
| `components/organisms` | Store veya composable kullanabilen bölümler                                                                                                                                  |
| `layouts/`             | Template katmanı: `default`, `auth`, `checkout`, `account`                                                                                                                   |
| `components/templates` | Layout dışındaki sayfa iskeletleri: `InfoPageShell`                                                                                                                          |
| `pages/`               | Rotalar; veriyi çeker, organism'leri birleştirir                                                                                                                             |
| `composables/`         | API ve liste: `useApi`, `useListingQuery`, `useProductListing`; Firestore: `useOrders`, `useAddresses`, `useReviews`; diğer: `useCheckout`, `useProductPurchase`, `useToast` |
| `stores/`              | Pinia setup store'ları: `products`, `cart`, `favorites`, `ui`, `auth`                                                                                                        |
| `plugins/`             | `firebase.client.ts`, `persist-stores.client.ts`, `user-data.client.ts`                                                                                                      |
| `middleware/`          | `auth` (hesap ve ödeme), `guest` (giriş sayfaları), `cart-not-empty`                                                                                                         |
| `types/`               | API ve ön yüzün ortak tipleri                                                                                                                                                |
| `utils/`               | Saf yardımcılar; `tests/unit` bunları test eder                                                                                                                              |
| `firestore.rules`      | Firestore güvenlik kuralları; `tests/rules` test eder                                                                                                                        |
| `pages/dev/`           | Bileşen ve store deneme sayfaları                                                                                                                                            |

## Atomic Design

| Katman   | Konum                              | Kural                                             | Örnek                                  |
| -------- | ---------------------------------- | ------------------------------------------------- | -------------------------------------- |
| Atom     | `components/atoms`                 | Başka bileşen, store veya API kullanmaz           | `BaseButton`, `BasePrice`, `BaseInput` |
| Molecule | `components/molecules`             | Atomları birleştirir; yalnızca prop/emit kullanır | `ProductCard`, `FormField`, `CartLine` |
| Organism | `components/organisms`             | Gerekirse store ve composable kullanabilir        | `CartDrawer`, `LoginForm`, `AppHeader` |
| Template | `layouts/`, `components/templates` | Yalnızca yerleşim ve slot sağlar; veri içermez    | `account`, `InfoPageShell`             |
| Page     | `pages/`                           | Veriyi çeker ve organism'leri bir araya getirir   | `urun/[slug].vue`                      |

Üst katman alt katmanı kullanır; tersi yasaktır. Bir atom molecule'ü, bir molecule organism'i içe aktaramaz. Bir parça store'a ihtiyaç duyuyorsa organism'dir.

## İsimlendirme

- Kod ve dosya adları İngilizce, arayüz metinleri Türkçe yazılır.
- Bileşenler: PascalCase ve en az iki kelime. Atomlar `Base` ile başlar (`BaseButton.vue`).
- Klasör adı bileşen adına eklenmez (`pathPrefix: false`): `<BaseButton>`. Bu yüzden bileşen adları proje genelinde benzersiz olmalıdır.
- Composable: `useCart.ts`. Store: `stores/cart.ts` içinde `useCartStore`.
- Sayfa ve rota dosyaları: Türkçe kebab-case (`sifremi-unuttum.vue`).

## Kod kuralları

- Bileşenler yalnızca `<script setup lang="ts">` ile yazılır; Options API kullanılmaz.
- `any` yasaktır. Bilinmeyen veri `unknown` ile alınır ve daraltılır (`isCartItem`, `readCartItems` gibi).
- Prop ve emit tanımları tiplidir (`defineProps<{...}>()`, `defineEmits<{...}>()`).
- Store'lar setup store olarak yazılır: `defineStore('ad', () => { ... })`.
- Ortak tipler `types/` klasöründe tutulur; API ve ön yüz aynı tipleri kullanır.
- Bileşenler `$fetch`'i veya Firebase'i doğrudan çağırmaz:
  - Express API'ye yalnızca `useApi` üzerinden istek atılır. Yeni uç için buraya tipli bir fonksiyon eklenir.
  - Firebase yalnızca `plugins/*.client.ts`, `stores/auth.ts` ve Firestore composable'larında (`useOrders`, `useAddresses`, `useReviews`) kullanılır. Bu composable'lar hata fırlatmaz, `Result<T>` (`{ data, error }`) döner.

## Veri ve render

- Birden çok bileşenin paylaştığı durum store'da, tek bileşenin durumu `ref` olarak bileşende tutulur.
- Store'lar hatayı fırlatmaz; `error` alanına Türkçe mesaj yazar. Firebase hataları `authErrorMessage` ile Türkçeye çevrilir.
- Filtre, sıralama ve sayfa numarasının kaynağı URL'dir: `useListingQuery` okur ve yazar, `useProductListing` yükler. Bu değerler store'da ayrıca değiştirilmez.
- Bulunamayan kayıt `error.vue` üzerinden gerçek 404 durum koduyla gösterilir.
- `localStorage` yalnızca `plugins/persist-stores.client.ts` içinde, hidrasyon bittikten sonra okunur.
- Giriş yapmış kullanıcının sepeti ve favorileri Firestore'dadır (`carts/{uid}`, `favorites/{uid}`); eşitleme `plugins/user-data.client.ts` içindedir. Girişte misafir sepeti birleştirilir, çıkışta cihazdan temizlenir.
- Firestore sorgusu tek bir `where` ile yazılır ve sıralama tarayıcıda yapılır (`newestFirst`); böylece bileşik dizin gerekmez.
- Kart numarası, son kullanma ve güvenlik kodu `PaymentForm` dışına çıkmaz; siparişe yalnızca `payment: { method: 'card' }` yazılır.
- Firestore'a yeni koleksiyon veya alan eklenirse `firestore.rules` ve `tests/rules` aynı değişiklikte güncellenir. Kurallarda adı geçmeyen yol kapalıdır.
- Herkese açık katalog sayfaları SSR, bilgilendirme sayfaları prerender, kullanıcıya özel sayfalar CSR çalışır. Render modu `nuxt.config.ts` içindeki `routeRules` ile belirlenir.
- Veri çeken her sayfada yükleme, hata ve boş durum bulunur.
- Her sayfada `useSeoMeta` ile başlık ve açıklama bulunur; kişiye özel sayfalar `robots: 'noindex'` alır.

## Tasarım

- Renk, yazı ve kırılım değerleri yalnızca token olarak tanımlanır; bileşene doğrudan renk kodu yazılmaz. Ürün renkleri veriden gelir.
- Başlık ve ürün adları `title` sınıfını (italik serif), diğer bütün metinler ve düğmeler Arial kullanır. Logo yazısı `public/images/wordmark.png` maskesidir; rengi bulunduğu yerin yazı renginden gelir.
- Yazı `ink` (siyah), ana buton ve kart çerçevesi `primary` (mavi), vurgu `accent`. Header, ikonlar ve form kutularının kenarı `ink`; logo `primary` renktedir. `accent` zeminin üstünde yazı `on-accent` olur. Siyah `accent`, koyu zeminde yazı rengi olarak kullanılmaz; kontrastı yetersizdir.
- Ürün görselinin adresi `colorImage` ile üretilir; seçili renk `{color}` yerine yazılır. Veriye yeni renk eklenirse her model için o rengin görseli de üretilir.
- Kartlar ve kutular köşeli dikdörtgendir. Kategori kutuları ve renk seçenekleri `hex`, buton, rozet ve bedenler `hex-wide` kullanır.
- `hex` sınıfları tıklanan öğeye değil içindeki öğeye verilir; yoksa odak çerçevesi kesilir.
- Görseller `loading="lazy"` yüklenir; sayfanın ilk ekranındaki ana görsel (ürün galerisi, ilk banner) ertelenmez.
- Yeni bileşen `/dev/components` sayfasına bütün durumlarıyla eklenir.

## Yapılmaması gerekenler

- Sormadan yeni paket kurmak. Kurulan paketin varlığı ve sürümü önce doğrulanır, sürüm sabitlenir (`--save-exact`).
- `.env` dosyasını okumak, değiştirmek veya içeriğini istemek. Gizli anahtarları koda, repoya veya ajan bağlamına koymak.
- `api/data/*.json` yapısını `types/` güncellenmeden değiştirmek. Veri değişince `npm test` (ders minimumları dahil) çalıştırılır.
- Görevle ilgisi olmayan dosyaları değiştirmek veya biçimlendirmek. Değişiklikler küçük ve göreve odaklı tutulur.
- Referans sitenin logosunu, fotoğraflarını, metinlerini veya marka renklerini kopyalamak
- Referans sitenin API'lerine istek atmak veya siteyi taramak
- `json-server` gibi hazır API araçları kullanmak
- Var olduğu doğrulanmamış paket veya API kullanmak
- Tip veya lint hatalarını yorum satırıyla susturmak
- Git commit veya push yapmak; bunları proje sahibi yapar. Ajan commit mesajı önerir.

## Bitti tanımı

1. `npm run lint` ve `npm run format:check` temiz
2. `npm run typecheck` sıfır hatayla geçiyor
3. `npm test` geçiyor; Firestore kuralları değiştiyse `npm run test:rules` da geçiyor
4. Değişiklik tarayıcıda denendi: telefon ve masaüstü genişliği, konsolda hidrasyon uyarısı yok
5. Görevle ilgisiz dosya değişmedi

## Commit formatı

Conventional Commits kullanılır, mesajlar Türkçe ve Türkçe karakter olmadan yazılır: `feat(cart): adet seciciyi ekle`. Türler: `feat`, `fix`, `perf`, `test`, `docs`, `chore`. Her commit tek bir amaca hizmet eder. Bu dosyadaki değişiklikler `docs(agents): ...` ile commit'lenir.

## Öğrenilen dersler

Ajan bir hatayı tekrarladığında buraya bir satır eklenir.

- Sunucuda bilinmeyen bir durum (oturum, `localStorage`, Firebase ayarı) hidrasyondan önce ekranda gösterilmez; yoksa hidrasyon uyuşmazlığı olur. Bu tür bilgi kullanıcı bir işlem yapınca veya hidrasyondan sonra gösterilir.
- `tsx watch` JSON dosyalarını izlemez; veri değişince API yeniden başlatılır.
- `@pinia/nuxt` sürümü yükseltilmez; yeni sürümler Nuxt 4 ister.
- Firestore'a yazılan nesne `toPlain` ile düz nesneye çevrilir; Vue proxy'si ve `undefined` alan yazılamaz.
- Görsel üretiminde referans markanın modeline benzeyen sonuç kullanılmaz.
- Bir eklentinin `provide` değeri iki farklı biçimde dönüyorsa dönüş tipi açıkça yazılır; yoksa tip `never` olur.
- `String.replace` ile dosya düzenlerken yeni metinde `$` varsa (`$'`, `$&`) metin bozulur; `split/join` veya `slice` kullanılır.
- Oturuma göre değişen bölüm (yorumlar, adresler) SSR sayfada `<ClientOnly>` içinde ve yükleme iskeletiyle çizilir.
