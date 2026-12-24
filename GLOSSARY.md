# Sözlük

Kod, test ve belgede aynı ad kullanılır. Yeni terim buraya eklenir.

| Terim                    | Anlam                                                                                         |
| ------------------------ | --------------------------------------------------------------------------------------------- |
| Site yapılandırması      | `site.config.json`: alan adı, ana dil, diller, yasal bilgiler, iletişim alanları ve ürün listesi tek yerde.    |
| Ana dil (`anaDil`)       | Sözlerin yazıldığı ilk dil; dili belli olmayan istek (`Accept-Language` yok, bilinmeyen adres) buna düşer. |
| Yol tablosu              | `src/lib/adres.ts`: sayfanın kimliği (Türkçe yolu) → her dildeki adresi (ADR 0017). |
| Ürün dilleri (`cizelgeDilleri`) | Ürün sayfalarının yayımlandığı diller; ürün açıkken geçer. |
| Arayüz adları görüntüsü | `tests/veri/arayuz-adlari.json`: ürün sayfalarının tırnak içinde andığı adların uygulamadaki İngilizcesi ve Almancası (ADR 0018). |
| Örnek hafta              | Sahnenin haftası: Türkçede salı–pazar (`cekirdek/veri.ts`), İngilizce ve Almancada pazartesi–cuma (`cekirdek/okul.ts`). |
| Yer tutucu               | `‹...›` ile işaretli, doldurulması gereken değer; doluncaya kadar `mimari_denetim` kırmızıdır.  |
| Künye                    | Sağlayıcı ve sorumlu sayfası (`/tr/kunye/`; `/en/legal-notice/`, `/de/impressum/`); `noindex`, sitemap dışı.                          |
| Gizlilik                 | Gizlilik bildirimi sayfası (`/tr/gizlilik/`); `noindex`, sitemap dışı.                         |
| Ürün                     | `urunler` listesindeki bir satır; ana sayfada kendi vurgu rengiyle bir kart.                   |
| ASDers Çizelge           | Ders programı ürününün adı; cümle içinde, karışmayacağı yerde "Çizelge" (`urunler[].ad`, `kisaAd`). "ders programı" sözünün olduğu cümlede tam ad yazılır. |
| Ara dönem (`cizelgeAcik`) | ASDers Çizelge yayımlanana kadar süren hâl: ürün sayfaları derlenmez, kartta düğme yerine durum cümlesi durur (ADR 0011). |
| Açık derleme             | Bayrak zorla açık derleme (`build/dist-acik`); yalnız yerel deneme ve testler içindir.         |
| Prova derlemesi          | Açık ve sürüm bilgisi dolu derleme (`build/dist-prova`, deneme verisi `tests/prova/surum.json`): açılış gününün hâli. |
| Aygıt ikilisi            | ASDers ana sayfasının ilk ekranındaki ekran ve telefon çerçeveleri (gerçek görüntüler); kodda `uclu` adı eskiden kalır. |
| Ürün sayfaları           | `/tr/cizelge/…` ve `/tr/rehber/…`; kaynakları `src/urun/sayfalar/`, yol tablosu `src/urun/yollar.ts`. |
| Üst satır                | Üst bilginin her sayfadaki tek satırı: "ASDers" ve üç bağlantı (ADR 0015). |
| Konu (bilgi sayfası)     | Yardım, İndir, Lisans ve Yenilikler'de sağdaki listenin kapalı bir satırı (`ic/Konu.astro`). |
| Ayrıntılar               | Özellikler'de her başlığın altındaki kapalı kutu; görünen yalnız iki cümledir. |
| Önizleme                 | `onizleme.asders.net`: ürün sayfaları açık hâlin arama motorlarına kapalı kopyası (ADR 0013). |
| Rehber                   | Yazı bölümü (`/tr/rehber/`); içerik koleksiyonunun adı `blog`.                                |
| Lisans isteği            | Formun `lisans` türü: kurum adı, ad, e-posta, isteğe bağlı telefon; öğretmen, şube, bilgisayar sayısı; mesaj. |
| Konu                     | Ürün açıkken iletişim formunda seçilen başlık: lisans, uyar (kurumuma uyar mı), takıldım, cizelge, başka. `takildim` iki ek soru açar (nerede, ekran). Üründen gelen bağlantı `?konu=cizelge` taşır. |
| Canlı örnek (uygulama önizlemesi) | ASDers ana sayfasında öndeki cihazın içi: uygulamanın Program ekranının çalışan, yeniden yazılmış bir bölümü (`src/demo`, ADR 0009). |
| Sahne                    | ASDers ana sayfasındaki üç cihaz (öndeki denenir) ve altındaki söz (ADR 0014).                    |
| Şerit                    | Ana sayfada ürünlerin yana kaydığı bölüm; bir ürün bir karttır (ADR 0016). Kenarındaki oklar `Oklar.astro`. Sahnenin içindeki düğme satırı da kodda `cz-serit`tir. |
| Soluk satırlar           | Sahnede ızgaranın altında süren, basılmayan sınıf satırları; kodda `devam`.                       |
| Göz, kart                | Izgarada bir dersin konabildiği yer ve oradaki ders; örnekte her ders iki saatlik tek karttır. |
| Durum yeri               | Önizlemenin şeridinde programın durumunu, uygun saatleri ya da neden konamadığını yazan yer; bildirim de orada çıkar. |
| Dizilmeyen dersler       | Haftaya henüz konmamış dersler; ızgaranın altında durur, hafta dizilince kalkar.                           |
| Dar ekran açılırı        | Telefonda uzun bir parçayı kapalı getiren oklu satır (paketin `Acilir` parçası); açıkken adı "gizle"; geniş ekranda yoktur. |
| Durağan hâl              | Canlı örneğin betiği inmediyse ya da hata verdiyse sahnenin betiksiz hâli (`[data-duragan]`, `src/demo/bekci.js`). |
| Koyu görünüm             | "Koyu renk" seçimi (`<html data-tema="koyu">`): site açık açılır, seçim tarayıcıda `asders-tema` anahtarında; uygulama ekranlarının koyu görüntüsü görünür (`src/assets/ekran/koyu`), kâğıt ve PDF açık kalır. |
| Tarz                     | `@asders/tarz` ortak tasarım dili ve onu gösteren `/tr/tarz/` sayfası.                         |
| Worker                   | Cloudflare Worker (`worker/`): statik varlıkları ve form ucunu sunar, güvenlik başlıklarını ekler. |
| Core                     | `worker/core/`: saf kurallar; framework, ağ ve dosya sistemi bilmez.                          |
| Varlık (asset)           | Derlenen statik dosya (`dist/`); Worker `ASSETS` bağlamasıyla sunar.                          |
| Kapı                     | CI'da derlemeyi kıran otomatik denetim (biome, astro check, depcruise, knip, vitest, SEO).    |
| lastmod                  | Sitemap'te sayfanın son değişiklik tarihi; git geçmişinden hesaplanır.                        |
| Seviye                   | `prototip` ya da `urun`; pahalı kapıları (knip, kapsama, mutasyon, e2e, Lighthouse, lychee) açar. |
| Honeypot                 | İnsanın görmediği, botun doldurduğu gizli form alanı; doluysa gönderim reddedilir.            |
| Turnstile                | Cloudflare'in çerezsiz bot doğrulaması; sunucu tarafı doğrulama Worker'dadır.                 |
