# Yapay Zeka Kullanım Günlüğü

Projede kullanılan yapay zeka araçları, önemli istemler, ajanın hataları ve benim yaptığım değişiklikler burada tutulur.

## Kullanılan araçlar

| Araç                                             | Ne için                                                       |
| ------------------------------------------------ | ------------------------------------------------------------- |
| Claude Code (VS Code eklentisi), Claude Opus 5.5 | Kod, test, belge; tarayıcıda doğrulama; commit mesajı önerisi |
| Google Gemini                                    | 15 ayakkabı ve çorap modelinin görselleri                     |

## Çalışma biçimi

- Planı 8 faza böldüm ve ajana her seferinde tek faz verdim. Ajan önce fazın ne yaptığını kısaca açıkladı, sonra kodu yazdı, lint, tip kontrolü, test ve tarayıcıyla doğruladı.
- Commit ve push'u kendim yaptım. Ajan her push'tan sonra GitHub'daki geçmişi kontrol etti. Tek istisna Faz 4'tür (aşağıda).
- Firebase anahtarlarını ajana vermedim; `.env` dosyasını kendim doldurdum. Ajan Firebase'i yalnızca yerel emülatörde test etti.
- Kurallar `AGENTS.md` dosyasında; ajan her görevde bu dosyaya uydu.

## Kayıtlar

### Faz 0 · Proje iskeleti ve depo

- **Araç:** Claude Code, Claude Opus 5.5
- **İstenen:** Ders belgesini okuyup Nuxt 3 + strict TypeScript iskeletini, ESLint/Prettier ayarlarını, Atomic Design klasörlerini, README iskeletini ve AGENTS.md'yi hazırlaması.
- **Gelen:** Çalışan iskelet ve kurallar. Ajan ayrıca kendiliğinden yerel bir git deposu açtı.
- **Değiştirdiğim:** Depoyu kendim oluşturup commit'leri kendim atmak istediğimi söyledim; ajanın açtığı yerel depo silindi. GitHub deposunu açıp ilk commit'leri CMD ile ben attım. Ajandan Conventional Commits öneklerini açıklamasını istedim, commit mesajlarını Türkçe yazmaya karar verdim.
- **Kontrol:** Ajan push'larımı GitHub'dan kontrol etti; `npm run lint` ve `npm run typecheck` temiz.
- **Commit:** 96c3abd … 4766c77

### Faz 0 · Lint hatası ve npm audit

- **Araç:** Claude Code, Claude Opus 5.5
- **İstenen:** Kurulumdan sonra lint ve güvenlik uyarılarının temizlenmesi.
- **Gelen:** İlk lint çalışması `.nuxt/eslint.config.mjs` bulunamadığı için hata verdi; temiz kurulumda tekrar etmedi. Ajan `npm audit fix` denedi, uyarı sayısı 15'ten 17'ye çıktı.
- **Değiştirdiğim:** Değişiklik yapmadım. Ajan `audit fix` değişikliğini geri aldı ve kilit dosyasını yeniden üretti.
- **Kontrol:** Temiz kopyada `npm ci`, lint ve typecheck.
- **Commit:** 06a6a31, 4a9fc52

> **Faz 0 değerlendirmesi:** İskelet hızlı kuruldu. Ajanın sormadan git deposu açması, kuralları baştan yazmanın önemini gösterdi; "commit ve push'u proje sahibi yapar" kuralı AGENTS.md'ye bu yüzden girdi.

### Faz 1 · Express API

- **Araç:** Claude Code, Claude Opus 5.5
- **İstenen:** Yerel JSON dosyalarından beslenen, filtre/sıralama/sayfalama destekli, tipli bir Express API; `json-server` kullanmadan.
- **Gelen:** 12 uç, sorgu doğrulaması, tutarlı hata gövdesi, 44 test. İlk test çalışmasında `express`, `cors` ve `tsx` paketleri `api/package.json` dosyasında eksik olduğu için testler başlamadı; ajan ekledi.
- **Değiştirdiğim:** Değişiklik yapmadım. Ajandan bu fazın ana sayfada neden görünür bir şey değiştirmediğini açıklamasını istedim.
- **Kontrol:** `npm test` (44 test), tarayıcıda `/api/products?category=...` istekleri.
- **Commit:** 140def9 … 03b3433

### Faz 1 · Örnek veri ve yer tutucu görseller

- **Araç:** Claude Code, Claude Opus 5.5
- **İstenen:** Ders minimumlarını (100 ürün, 10 kategori, 8 marka) karşılayan özgün örnek veri ve geçici görseller.
- **Gelen:** 112 ürün ve renklenebilen SVG çizimler. Bilinen eksik: ürün görseli seçilen renge göre değişmiyordu.
- **Değiştirdiğim:** Geçici görsellerle başlamayı kabul ettim; gerçek görselleri sonra üretmeye karar verdim.
- **Kontrol:** Veri testleri ders minimumlarını denetliyor.
- **Commit:** 210ab23

> **Faz 1 değerlendirmesi:** API ve testler beklediğimden kapsamlı geldi. Eksik bağımlılık hatası testlerin hemen çalıştırılmasıyla yakalandı.

### Faz 2 · Renk paleti ve tasarım dili

- **Araç:** Claude Code, Claude Opus 5.5
- **İstenen:** Benim seçtiğim dört renk (#F5FBE6, #215E61, #233D4D, #FE7F2D), köşeli ve altıgen bir stil; turuncu yazı.
- **Gelen:** Ajan turuncu yazının beyaz zeminde kontrastını 2.39 olarak ölçtü (WCAG için en az 4.5 gerekir) ve yazıyı koyu lacivert, turuncuyu vurgu rengi yapmayı önerdi. Kartları kesik köşeli tasarladı.
- **Değiştirdiğim:** Kontrast önerisini kabul ettim. Kesik köşeli kartları reddettim; kartların tam dikdörtgen olmasını istedim.
- **Kontrol:** Ekran görüntüleri, kontrast ölçümü.
- **Commit:** 9cea6d3, 51618a2

### Faz 2 · Bileşen kütüphanesi

- **Araç:** Claude Code, Claude Opus 5.5
- **İstenen:** Atom, molecule ve organism bileşenleri, bütün durumlarıyla bir deneme sayfası.
- **Gelen:** Tailwind 4 token'ları, bileşenler ve `/dev/components`. Ajanın aldığı ekran görüntülerinde "Sepete ekle" yazısının mobilde iki satıra kaydığı ve bağlantı biçimindeki butonlarda hover olmadığı görüldü; düzeltildi.
- **Değiştirdiğim:** Değişiklik yapmadım; deneme sayfasını inceleyip tasarımı onayladım.
- **Kontrol:** `/dev/components` üç genişlikte, typecheck ve lint.
- **Commit:** 86542e5 … 48c941a

> **Faz 2 değerlendirmesi:** Tasarım kararları bende kaldı, ajan ölçüyle itiraz etti. Kontrast ölçümü olmasa okunmayan bir renk kullanacaktım.

### Faz 3 · Pinia store'ları ve useApi

- **Araç:** Claude Code, Claude Opus 5.5
- **İstenen:** Ürün, sepet, favoriler, arayüz ve auth store'ları; API'ye tek yerden giden tipli bir istemci.
- **Gelen:** Setup store'ları ve `useApi`. `@pinia/nuxt` paketinin son sürümü Nuxt 4 istediği için ajan 0.11.2 sürümünü sabitledi. Sepet `localStorage`'dan hidrasyon bittikten sonra okunuyor, bozuk veri denetleniyor.
- **Değiştirdiğim:** Değişiklik yapmadım.
- **Kontrol:** Tarayıcıda sayfa yenileme, iki sekme ve API kapalıyken deneme; `npm test`.
- **Commit:** 1458fda … 05e7dd9

> **Faz 3 değerlendirmesi:** Paket sürüm uyumsuzluğunu ajan kurmadan önce fark etti. Hidrasyon konusunu bu fazda öğrendim.

### Faz 4 · Katalog verisini el ile düzenleme

- **Araç:** Claude Code, Claude Opus 5.5 ve kendi düzenlemem
- **İstenen:** Mağazayı yalnızca ayakkabı ve çoraba daraltmak; Terlik, Patik Çorap ve Geniş Kalıp kategorilerini, İngilizce adlı yeni markaları eklemek; Koyverse markasının en çok ürüne sahip olması.
- **Gelen:** Ben `products.json` dosyasında ürünleri, bazı ayakkabı adlarını, kategorileri ve renk seçeneklerini değiştirdikten sonra ürün sayısı 56'ya düştü. Ajanın veri testi ders minimumunun altına düşüldüğünü yakaladı. Ajan yeni kategori, marka ve ürünlerle katalogu 104 ürün, 10 kategori, 8 markaya tamamladı.
- **Değiştirdiğim:** `products.json` içinde ürünler, bazı ayakkabı adları, kategoriler ve renk seçenekleri. Yeni kategorilerin ve markaların fikirlerini ben verdim.
- **Kontrol:** `npm test` (ders minimumları), tarayıcıda listeler.
- **Commit:** d461e7f

### Görseller · Gemini ile ürün görselleri

- **Araç:** Google Gemini (görseller), Claude Code (istemler ve boyama betiği)
- **İstenen:** Çizim yerine üç boyutlu, markasız ürün görselleri ve her ürünün bütün renkleri.
- **Gelen:** İstemleri ajan yazdı, görselleri ben Gemini ile yeşil renkte ürettim. Ajan bir `sharp` betiğiyle gri zemini temizleyip her modeli 12 renge boyadı (180 görsel). İlk denemede bütün görseller sarıya döndü; sebep yanlış alfa ayarıydı, düzeltildi.
- **Değiştirdiğim:** İlk örnek görsel gerçek bir Converse modeline fazla benziyordu; telif kuralı yüzünden reddettim ve farklı modeller ürettim. 15 modeli kendim üretip klasöre koydum.
- **Kontrol:** Her modelin renkleri ekran görüntüsünde tek tek incelendi.
- **Commit:** d461e7f

### Faz 4 · Yeni palet, yazı tipi ve logo

- **Araç:** Claude Code, Claude Opus 5.5
- **İstenen:** Yeni palet (beyaz, #0B5394, #233D4D, siyah); başlık ve ürün adlarında italik bir yazı tipi, diğer metinlerde Arial; kendi hazırladığım altıgen logo; "Koyverse" yazısının verdiğim görseldeki gibi görünmesi; beden seçeneklerinde hover'da siyaha dönmeme; kullanıcı ve kalp simgelerinin yuvarlak olması.
- **Gelen:** STIX Two Text italik başlıklar, logo ve simge düzeltmeleri. Görseldeki Garet yazı tipi fontsource'ta bulunamadı; ajan yazıyı benim görselimden bir maske olarak kullandı, rengi bulunduğu yerin yazı renginden geliyor.
- **Değiştirdiğim:** Paleti, logoyu ve yazı görünümünü ben belirledim.
- **Kontrol:** Tarayıcıda logo, favicon ve beden hover'ı denendi.
- **Commit:** be61304, ea0378a

### Faz 4 · Alışveriş sayfaları

- **Araç:** Claude Code, Claude Opus 5.5
- **İstenen:** Ana sayfa, listeleme, arama, ürün detay, sepet, favoriler ve 404 sayfaları.
- **Gelen:** Filtreler URL'de tutuluyor. Tarayıcı denemesinde üç hata bulundu ve düzeltildi: sayfalama okları ekran okuyucuya "geçerli sayfa" olarak okunuyordu, başlıklarda "| Koyverse" iki kez çıkıyordu, sayfalama 375 px'te taşıyordu. Başarısız olan bir favori testi uygulamadaki değil testteki bir hatadan kaynaklanıyordu.
- **Değiştirdiğim:** Bu fazın 12 commit'ini bir seferlik ajana attırdım ve push ettirdim; diğer bütün fazlarda commit'leri ben attım.
- **Kontrol:** Üretim ve geliştirme modunda tarayıcı denemesi, hidrasyon uyarısı yok; `npm test`.
- **Commit:** 443c863 … e05f009

> **Faz 4 değerlendirmesi:** En uzun faz bu oldu; görseller, palet ve katalogda çok kez fikir değiştirdim. Testler katalog küçüldüğünde ders minimumunun altına düştüğümü hemen gösterdi.

### Faz 5 · Firebase ile giriş ve sepet eşitleme

- **Araç:** Claude Code, Claude Opus 5.5
- **İstenen:** Kayıt, giriş, şifre sıfırlama; oturumu dinleyen auth store; hesap sayfaları için middleware; giriş yapınca sepet ve favorilerin Firestore'a kaydedilmesi ve misafir sepetiyle birleştirilmesi.
- **Gelen:** İstemci eklentisi, auth store, `auth` ve `guest` middleware'leri, formlar ve eşitleme. Ajan gerçek anahtarları görmeden emülatörde 20 adımlık bir tarayıcı akışıyla test etti. İki hata çıktı ve düzeltildi: eklentinin iki farklı dönüş biçimi tip kontrolünde `never` hatası verdi; "Firebase ayarları eksik" uyarısı yalnızca tarayıcıda göründüğü için hidrasyon uyuşmazlığı oluştu.
- **Değiştirdiğim:** Firebase projesini konsolda kendim açtım, e-posta/şifre girişini ve Firestore'u etkinleştirdim, anahtarları `.env` dosyasına kendim yazdım.
- **Kontrol:** Gerçek Firebase projemle kendim denedim: kayıt oldum, sepete ürün ekledim, çıkış yapıp tekrar girdim, sepet duruyordu. Ajan tarafında: emülatörde 20 adımlık akış, typecheck, lint, 12 birim testi.
- **Commit:** 1d72e83 … 4a836ab, 0d4f882

### Faz 5 · Firestore güvenlik kuralları

- **Araç:** Claude Code, Claude Opus 5.5
- **İstenen:** Kullanıcıların yalnızca kendi belgelerini okuyup yazabileceği kurallar.
- **Gelen:** Belge kimliği uid olan `users`, `carts`, `favorites` kuralları; alan, boyut ve sunucu zamanı denetimi; adı geçmeyen her yol kapalı. Emülatörde 12 senaryoluk test: başkasının sepetini okuma, giriş yapmadan yazma, profile `role` ekleme, 50 satırdan büyük sepet reddediliyor.
- **Değiştirdiğim:** Değişiklik yapmadım; kuralları satır satır açıklamasını istedim (savunma hazırlığı).
- **Kontrol:** `npm run test:rules` (12/12).
- **Commit:** 4971932

> **Faz 5 değerlendirmesi:** Anahtarları ajana vermeden emülatörle test etmek hem güvenli hem tekrarlanabilir oldu. Hidrasyon hatası AGENTS.md'ye "öğrenilen ders" olarak eklendi.

### Faz 6 · Cilalama

- **Araç:** Claude Code, Claude Opus 5.5
- **İstenen:** Responsive kontrol, yükleme/boş/hata durumları, her sayfada başlık ve meta, temel erişilebilirlik, lazy-load, ölü kod ve console log temizliği.
- **Gelen:** Ajan 15 sayfayı 3 genişlikte axe-core ile taradı ve API'yi kapatıp hata durumlarını denedi. Bulunanlar: mobil listelerde başlık sırası h1'den h3'e atlıyordu; kişiye özel sayfalarda meta açıklaması yoktu; sunucu hatası sayfasında "Yeniden dene" yoktu; hata durumunda "0 ürün listeleniyor" yazıyordu; ürün sayfasının ana görseli gereksiz yere erteleniyordu; 375 px'te başlıktaki simgeler ayrı satıra düşüyordu. Hepsi düzeltildi. Ölü kod veya unutulmuş `console.log` bulunmadı.
- **Değiştirdiğim:** Değişiklik yapmadım.
- **Kontrol:** axe-core 15 sayfa × 3 genişlikte ihlalsiz; typecheck, lint, testler, build ve generate temiz.
- **Commit:** 8ac9cf7 … f1fb86c

> **Faz 6 değerlendirmesi:** Otomatik tarama, gözle fark etmeyeceğim başlık sırası gibi sorunları buldu. Mobil başlık sorununu ise ekran görüntüsüne bakarak ajan fark etti.

### Faz 7 · Dokümantasyon

- **Araç:** Claude Code, Claude Opus 5.5
- **İstenen:** README (ekran görüntüleri, kurulum, ortam değişkenleri, mimari diyagramı), AGENTS.md'nin koda göre gözden geçirilmesi, bu günlüğün doldurulması.
- **Gelen:** README'ye Mermaid mimari diyagramı, ekran görüntüleri ve ders gereksinimleri tablosu eklendi. Ajan gereksinim belgesini kodla karşılaştırırken bazı asgari sayıların karşılanmadığını açıkça raporladı (layout, atom, composable, middleware, Firebase koleksiyonu, SSG, form sayısı ve bazı zorunlu sayfalar). AGENTS.md'ye komutlar, klasör haritası, katman örnekleri, Firebase kuralları ve "öğrenilen dersler" bölümü eklendi.
- **Değiştirdiğim:** Kayıtlardaki "Değiştirdiğim" satırlarını ve kapanış özetini kendim düzenledim.
- **Kontrol:** Belgelerdeki sayılar koddan sayılarak doğrulandı; lint ve format kontrolü.
- **Commit:** (bu fazın commit'leri)

## Kapanış özeti

Ajanın en çok yardım ettiği kısımlar tekrar eden ve hata yapmaya açık işlerde; Express API'nin filtre ve doğrulama kodu, testler, Firestore güvenlik kuralları ve bunların emülatörde test edilmesi oldu. En değerli kısım doğrulamaydı: ajan her fazdan sonra lint, tip kontrolü, test ve tarayıcı denemesi yaptı. Ders minimumunun altına düştüğümü, hidrasyon hatalarını ve mobildeki taşmaları bu kontroller yakaladı. Kontrast ölçümü gibi tasarım konularında da ölçüyle itiraz etti.
