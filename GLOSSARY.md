# Sözlük

Kod, test ve belgede aynı ad kullanılır. Yeni terim buraya eklenir.

| Terim                    | Anlam                                                                                         |
| ------------------------ | --------------------------------------------------------------------------------------------- |
| Site yapılandırması      | `site.config.json`: alan adı, ana dil, diller, yasal bilgiler, iletişim alanları ve ürün listesi tek yerde.    |
| Ana dil (`anaDil`)       | Sözlerin yazıldığı ilk dil; dili belli olmayan istek (`Accept-Language` yok, bilinmeyen adres) buna düşer. |
| Yol tablosu              | `src/lib/adres.ts`: sayfanın kimliği (Türkçe yolu) → her dildeki adresi (ADR 0017). |
| Ürün dilleri (`cizelgeDilleri`) | Ürün sayfalarının yayımlandığı diller; ürün açıkken geçer. |
| Arayüz adları görüntüsü | `tests/veri/arayuz-adlari.json`: ürün sayfalarının tırnak içinde andığı adların uygulamadaki İngilizcesi ve Almancası (ADR 0018). |
| Örnek hafta              | Çizimlerdeki uydurma okulun adları, renkleri ve haftası (`src/i18n/ornek.ts`). |
| Yer tutucu               | `‹...›` ile işaretli, doldurulması gereken değer; doluncaya kadar `mimari_denetim` kırmızıdır.  |
| Künye                    | Sağlayıcı ve sorumlu sayfası (`/tr/kunye/`; `/en/legal-notice/`, `/de/impressum/`); `noindex`, sitemap dışı.                          |
| Gizlilik                 | Gizlilik bildirimi sayfası (`/tr/gizlilik/`); `noindex`, sitemap dışı.                         |
| KVKK                     | 6698 sayılı Kanun’un aydınlatma metni (`/tr/kvkk/`); yalnız Türkçe, `noindex`, sitemap dışı.   |
| Ürün                     | `urunler` listesindeki bir satır; ana sayfada kendi vurgu rengiyle bir kart.                   |
| ASDers Çizelge           | Ders programı ürününün adı; cümle içinde, karışmayacağı yerde "Çizelge" (`urunler[].ad`, `kisaAd`). "ders programı" sözünün olduğu cümlede tam ad yazılır. |
| Ara dönem (`cizelgeAcik`) | ASDers Çizelge yayımlanana kadar süren hâl: üründen yalnız tanıtım sayfası derlenir, "Henüz yayında değil" yazar (ADR 0011, 0020). |
| Açık derleme             | Bayrak zorla açık derleme (`build/dist-acik`); yalnız yerel deneme ve testler içindir.         |
| Prova derlemesi          | Açık ve sürüm bilgisi dolu derleme (`build/dist-prova`, deneme verisi `tests/prova/surum.json`): açılış gününün hâli. |
| Ürün sayfaları           | `/tr/cizelge/…` ve `/tr/rehber/…`; kaynakları `src/urun/sayfalar/`, yol tablosu `src/urun/yollar.ts`. |
| Üst satır                | Üst bilginin her sayfadaki tek satırı: "ASDers" ve üç bağlantı (ADR 0015). |
| Konu (bilgi sayfası)     | Yardım, İndir, Lisans ve Yenilikler'de sağdaki listenin kapalı bir satırı (`ic/Konu.astro`). |
| Ayrıntılar               | Özellikler'de her başlığın altındaki kapalı kutu; görünen yalnız iki cümledir. |
| Önizleme                 | `onizleme.asders.net`: ürün sayfaları açık hâlin arama motorlarına kapalı kopyası (ADR 0013). |
| Rehber                   | Yazı bölümü (`/tr/rehber/`); içerik koleksiyonunun adı `blog`.                                |
| Lisans isteği            | Formun `lisans` türü: kurum adı, ad, e-posta, isteğe bağlı telefon; öğretmen, şube, bilgisayar sayısı; mesaj. |
| Konu                     | Ürün açıkken iletişim formunda seçilen başlık: lisans, uyar (kurumuma uyar mı), takıldım, cizelge, başka. `takildim` iki ek soru açar (nerede, ekran). Üründen gelen bağlantı `?konu=cizelge` taşır. |
| Gösterim                 | `gosterim.asders.net`: uygulamanın yalnız Program, Bugün ve kâğıt sayfaları açık, örnek okullu, kayıt tutmayan hâli; cihazların içinde çerçeveyle açılır (ADR 0020, 0022). Kâğıdın PDF'ini ve odağın yerini siteye iletiyle bildirir (ADR 0024). |
| Sahne                    | Üç cihaz (bilgisayar, tablet, telefon), içlerinde uygulamanın görüntüsü ve dokununca gösterim (`components/cihaz/Cihazlar.astro`). |
| Perde                    | Cihazın camını kaplayan düğme ("Canlı deneyin"); uygulama açılınca kalkar, sahne ekrandan çıkınca geri gelir. |
| Şerit                    | Ana sayfada ürünlerin kendiliğinden kaydığı bölüm; bir ürün bir slayttır (ADR 0020). |
| Tanıtım sayfası          | `/<dil>/cizelge/`: ürün yayımlanmadan da açık olan Çizelge sayfası (ADR 0020). |
| Dar ekran açılırı        | Telefonda uzun bir parçayı kapalı getiren oklu satır (paketin `Acilir` parçası); açıkken adı "gizle"; geniş ekranda yoktur. |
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
