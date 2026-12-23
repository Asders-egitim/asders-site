# Sözlük

Kod, test ve belgede aynı ad kullanılır. Yeni terim buraya eklenir.

| Terim                    | Anlam                                                                                         |
| ------------------------ | --------------------------------------------------------------------------------------------- |
| Site yapılandırması      | `site.config.json`: alan adı, ana dil, diller, yasal bilgiler, iletişim alanları ve ürün listesi tek yerde.    |
| Ana dil (`anaDil`)       | Kök yolun yayınlandığı dil; sayfalar `/tr/` altındadır.                    |
| Yer tutucu               | `‹...›` ile işaretli, doldurulması gereken değer; doluncaya kadar `mimari_denetim` kırmızıdır.  |
| Künye                    | Sağlayıcı ve sorumlu sayfası (`/tr/kunye/`); `noindex`, sitemap dışı.                          |
| Gizlilik                 | Gizlilik bildirimi sayfası (`/tr/gizlilik/`); `noindex`, sitemap dışı.                         |
| Ürün                     | `urunler` listesindeki bir satır; ana sayfada kendi vurgu rengiyle bir kart.                   |
| ASDers Çizelge           | Ders programı ürününün adı; cümle içinde, karışmayacağı yerde "Çizelge" (`urunler[].ad`, `kisaAd`). "ders programı" sözünün olduğu cümlede tam ad yazılır. |
| Ara dönem (`cizelgeAcik`) | ASDers Çizelge yayımlanana kadar kartta düğme yerine durum cümlesi duran hâl.              |
| Tarz                     | `@asders/tarz` ortak tasarım dili ve onu gösteren `/tr/tarz/` sayfası.                         |
| Worker                   | Cloudflare Worker (`worker/`): statik varlıkları ve form ucunu sunar, güvenlik başlıklarını ekler. |
| Core                     | `worker/core/`: saf kurallar; framework, ağ ve dosya sistemi bilmez.                          |
| Varlık (asset)           | Derlenen statik dosya (`dist/`); Worker `ASSETS` bağlamasıyla sunar.                          |
| Kapı                     | CI'da derlemeyi kıran otomatik denetim (biome, astro check, depcruise, knip, vitest, SEO).    |
| lastmod                  | Sitemap'te sayfanın son değişiklik tarihi; git geçmişinden hesaplanır.                        |
| Seviye                   | `prototip` ya da `urun`; pahalı kapıları (knip, kapsama, mutasyon, e2e, Lighthouse, lychee) açar. |
| Honeypot                 | İnsanın görmediği, botun doldurduğu gizli form alanı; doluysa gönderim reddedilir.            |
| Turnstile                | Cloudflare'in çerezsiz bot doğrulaması; sunucu tarafı doğrulama Worker'dadır.                 |
